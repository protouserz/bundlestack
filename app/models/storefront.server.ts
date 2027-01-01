import type { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import prisma from "../db.server";
import { isPaidPlan, type BillingPlan } from "../billing.plans";
import { getShopBillingPlan } from "./bundle.server";
import { invalidateShopProxyCache } from "./proxy-cache.server";
import {
  gateStorefrontConfigForPlan,
  parseStorefrontConfig,
  sanitizeStorefrontConfig,
  type StorefrontConfig,
} from "./storefront-config";
import type {
  AddOnConfig,
  AiRecommendationConfig,
  FreeShippingConfig,
} from "./promotion.types";

export const STOREFRONT_METAFIELD_NAMESPACE = "$app:bundlestack-storefront";
export const STOREFRONT_METAFIELD_KEY = "storefront";

export async function getStorefrontConfig(shop: string): Promise<StorefrontConfig> {
  const settings = await prisma.shopSettings.findUnique({
    where: { shop },
    select: { storefrontConfig: true },
  });
  return parseStorefrontConfig(settings?.storefrontConfig ?? "{}");
}

export async function saveStorefrontConfig(
  shop: string,
  raw: unknown,
): Promise<StorefrontConfig> {
  const config = sanitizeStorefrontConfig(raw);
  await prisma.shopSettings.upsert({
    where: { shop },
    create: { shop, storefrontConfig: JSON.stringify(config) },
    update: { storefrontConfig: JSON.stringify(config) },
  });
  await invalidateShopProxyCache(shop);
  return config;
}

type StorefrontPromotionRow = {
  id: string;
  title: string;
  promotionType: string;
  config: string;
  productIds: string;
};

type CheckoutAddOnPayload = {
  id: string;
  title: string;
  description: string;
  productId: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  badge: string;
};

type RecommendationPayload = {
  id: string;
  title: string;
  headline: string;
  placement: string;
  mode: string;
  anchorProductIds: string[];
  recommendedProductIds: string[];
  discountType: "percentage" | "fixed";
  discountValue: number;
  badge: string;
};

function parseJsonArray<T>(raw: string): T[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/** Build the storefront payload used by the proxy and checkout UI extensions. */
export function buildStorefrontMetafieldPayload(
  config: StorefrontConfig,
  plan: BillingPlan,
  promotions: StorefrontPromotionRow[],
) {
  const gated = gateStorefrontConfigForPlan(config, plan);
  const addOns: CheckoutAddOnPayload[] = [];
  const recommendations: RecommendationPayload[] = [];

  if (isPaidPlan(plan)) {
    for (const row of promotions) {
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(row.config) as Record<string, unknown>;
      } catch {
        parsed = {};
      }
      if (row.promotionType === "add_on" && addOns.length < 12) {
        const cfg = parsed as unknown as AddOnConfig;
        const productIds = parseJsonArray<string>(row.productIds).filter(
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
        const cfg = parsed as unknown as AiRecommendationConfig;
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
      recommendations: recommendations.filter((rec) => rec.placement === "checkout").slice(0, 12),
    },
    recommendations,
  };
}

export async function syncStorefrontMetafields(
  admin: AdminApiContext,
  shop: string,
  config: StorefrontConfig,
  plan?: BillingPlan,
) {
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
  const payload = buildStorefrontMetafieldPayload(config, resolvedPlan, promotions);

  const productIds = new Set<string>();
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

  const productDetails: Record<
    string,
    {
      id: string;
      title: string;
      imageUrl: string;
      variantId: string;
      price: number;
      currency: string;
      available: boolean;
    }
  > = {};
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
      const productJson = (await productResponse.json()) as {
        data?: {
          shop?: { currencyCode?: string };
          nodes?: Array<{
            id?: string;
            title?: string;
            featuredMedia?: { image?: { url?: string } };
            variants?: {
              nodes?: Array<{
                id?: string;
                availableForSale?: boolean;
                price?: string | number;
              }>;
            };
          } | null>;
        };
      };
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
  const shopJson = (await shopResponse.json()) as {
    data?: { shop?: { id?: string } };
  };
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
  const json = (await response.json()) as {
    data?: { metafieldsSet?: { userErrors?: Array<{ message: string }> } };
  };
  const errors = json.data?.metafieldsSet?.userErrors ?? [];
  if (errors.length > 0) {
    throw new Error(errors.map((error) => error.message).join(", "));
  }
  await invalidateShopProxyCache(shop);
}


/** Refresh the shop storefront metafield so checkout upsells and layout stay in sync. */
export async function syncStorefrontMetafieldsForShop(
  admin: AdminApiContext,
  shop: string,
) {
  const [config, plan] = await Promise.all([
    getStorefrontConfig(shop),
    getShopBillingPlan(shop),
  ]);
  await syncStorefrontMetafields(admin, shop, config, plan);
}

export type { FreeShippingConfig };
