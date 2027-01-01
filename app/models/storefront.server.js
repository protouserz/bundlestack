import prisma from "../db.server";
import { isPaidPlan } from "../billing.plans";
import { getShopBillingPlan } from "./bundle.server";
import {
  gateStorefrontConfigForPlan,
  parseStorefrontConfig,
  sanitizeStorefrontConfig,
} from "./storefront-config";

export const STOREFRONT_METAFIELD_NAMESPACE = "$app:bundlestack-storefront";
export const STOREFRONT_METAFIELD_KEY = "storefront";

export async function getStorefrontConfig(shop) {
  const settings = await prisma.shopSettings.findUnique({
    where: { shop },
    select: { storefrontConfig: true },
  });

  return parseStorefrontConfig(settings?.storefrontConfig ?? "{}");
}

export async function saveStorefrontConfig(shop, raw) {
  const config = sanitizeStorefrontConfig(raw);

  await prisma.shopSettings.upsert({
    where: { shop },
    create: { shop, storefrontConfig: JSON.stringify(config) },
    update: { storefrontConfig: JSON.stringify(config) },
  });

  return config;
}

function parseJsonArray(raw) {
  try {
    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Build the storefront payload used by the proxy and checkout UI extensions. */
export function buildStorefrontMetafieldPayload(config, plan, promotions) {
  const gated = gateStorefrontConfigForPlan(config, plan);
  const addOns = [];
  const recommendations = [];

  if (isPaidPlan(plan)) {
    for (const row of promotions) {
      let parsed = {};

      try {
        parsed = JSON.parse(row.config);
      } catch {
        parsed = {};
      }

      if (row.promotionType === "add_on" && addOns.length < 12) {
        const cfg = parsed;
        const productIds = parseJsonArray(row.productIds).filter(
          (id) => typeof id === "string" && id.length > 0,
        );

        for (const productId of productIds) {
          addOns.push({
            id: row.id,
            title: cfg.headline || row.title,
            description: cfg.description || "",
            productId,
            discountType: cfg.discountType === "fixed" ? "fixed" : "percentage",
            discountValue: Number(cfg.discountValue) || 0,
            badge: cfg.badge ?? "",
          });
          if (addOns.length >= 12) break;
        }
      }

      if (row.promotionType === "ai_recommendation") {
        const cfg = parsed;
        const recommendedProductIds = Array.isArray(cfg.recommendedProductIds)
          ? cfg.recommendedProductIds.slice(0, 12)
          : [];

        recommendations.push({
          id: row.id,
          title: row.title,
          headline: cfg.headline || row.title,
          placement: cfg.placement || "product",
          mode: cfg.mode || "complementary",
          anchorProductIds: Array.isArray(cfg.anchorProductIds)
            ? cfg.anchorProductIds
            : [],
          recommendedProductIds,
          discountType: cfg.discountType === "fixed" ? "fixed" : "percentage",
          discountValue: Number(cfg.discountValue) || 0,
          badge: cfg.badge ?? "",
        });
      }
    }
  }

  return {
    plan: isPaidPlan(plan) ? "pro" : "free",
    config: gated,
    checkout: {
      enabled: gated.checkoutUpsell.enabled,
      addOns: addOns.slice(0, 12),
      recommendations: recommendations
        .filter((rec) => rec.placement === "checkout")
        .slice(0, 12),
    },
    recommendations,
  };
}

export async function syncStorefrontMetafields(admin, shop, config, plan) {
  const resolvedPlan = plan ?? (await getShopBillingPlan(shop));
  const promotions = await prisma.promotion.findMany({
    where: { shop, status: "active" },
    select: {
      id: true,
      title: true,
      promotionType: true,
      config: true,
      productIds: true,
    },
  });
  const payload = buildStorefrontMetafieldPayload(
    config,
    resolvedPlan,
    promotions,
  );
  const productIds = new Set();

  for (const id of payload.config.checkoutUpsell.productIds) {
    productIds.add(id);
  }

  for (const id of payload.config.checkoutUpsell.thankYouProductIds) {
    productIds.add(id);
  }

  for (const addOn of payload.checkout.addOns) {
    if (addOn.productId) productIds.add(addOn.productId);
  }

  for (const rec of payload.checkout.recommendations) {
    for (const id of rec.recommendedProductIds) productIds.add(id);
  }

  const productDetails = {};
  const ids = [...productIds].slice(0, 200);

  for (let offset = 0; offset < ids.length; offset += 50) {
    const batch = ids.slice(offset, offset + 50);

    try {
      const productResponse = await admin.graphql(
        `#graphql
          query storefrontProducts($ids: [ID!]!) {
            shop {
              currencyCode
            }
            nodes(ids: $ids) {
              ... on Product {
                id
                title
                featuredMedia {
                  ... on MediaImage {
                    image {
                      url
                    }
                  }
                }
                variants(first: 1) {
                  nodes {
                    id
                    availableForSale
                    price
                  }
                }
              }
            }
          }
        `,
        { variables: { ids: batch } },
      );
      const productJson = await productResponse.json();
      const currency = productJson.data?.shop?.currencyCode ?? "USD";

      for (const node of productJson.data?.nodes ?? []) {
        if (!node?.id) continue;
        const variant = node.variants?.nodes?.[0];

        if (!variant?.id) continue;
        productDetails[node.id] = {
          id: node.id,
          title: node.title ?? node.id,
          imageUrl: node.featuredMedia?.image?.url ?? "",
          variantId: variant.id,
          price: Number(variant.price) || 0,
          currency,
          available: variant.availableForSale !== false,
        };
      }
    } catch {
      // Product details are best-effort; the checkout extension hides unavailable items.
    }
  }

  // Only send checkout-related data to the shop metafield. Custom CSS/HTML can be
  // large and is served to the storefront through the app proxy instead.
  const enrichedPayload = {
    plan: payload.plan,
    config: { checkoutUpsell: payload.config.checkoutUpsell },
    checkout: payload.checkout,
    products: productDetails,
  };
  const shopResponse = await admin.graphql(`#graphql
    query storefrontShopId {
      shop {
        id
      }
    }
  `);
  const shopJson = await shopResponse.json();
  const shopId = shopJson.data?.shop?.id;

  if (!shopId) return;
  const response = await admin.graphql(
    `#graphql
      mutation setStorefrontMetafield($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            key
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: {
        metafields: [
          {
            ownerId: shopId,
            namespace: STOREFRONT_METAFIELD_NAMESPACE,
            key: STOREFRONT_METAFIELD_KEY,
            type: "json",
            value: JSON.stringify(enrichedPayload),
          },
        ],
      },
    },
  );
  const json = await response.json();
  const errors = json.data?.metafieldsSet?.userErrors ?? [];

  if (errors.length > 0) {
    throw new Error(errors.map((error) => error.message).join(", "));
  }
}

/** Refresh the shop storefront metafield so checkout upsells and layout stay in sync. */
export async function syncStorefrontMetafieldsForShop(admin, shop) {
  const [config, plan] = await Promise.all([
    getStorefrontConfig(shop),
    getShopBillingPlan(shop),
  ]);

  await syncStorefrontMetafields(admin, shop, config, plan);
}
