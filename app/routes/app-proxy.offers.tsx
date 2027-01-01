import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import prisma from "../db.server";
import { authenticate, unauthenticated } from "../shopify.server";
import {
  attachCollectionOfferPieces,
  fetchProductCollectionIds,
  getActiveOfferBadges,
  getActiveOffersForProduct,
  getShopBillingPlan,
} from "../models/bundle.server";
import { isBogoOffer } from "../models/offer";
import {
  attachFbtRecommendations,
  attachFreeGiftVariants,
  attachMixMatchPieces,
  getActiveFbtPromotionsForCart,
  getActivePromotionsForProduct,
  parseCartProductIds,
} from "../models/promotion.server";
import { planIncludesPromotionType } from "../models/promotion-access.server";
import {
  PROXY_CACHE_CONTROL,
  readProxyCache,
  writeProxyCache,
} from "../models/proxy-cache.server";
import { ensureShopDiscountFunctionMetafields } from "../models/discount.server";
import {
  normalizeOfferEvent,
  normalizePromotionEvent,
  recordOfferEvent,
  recordPromotionEvent,
} from "../models/offer-reporting.server";
import {
  buildStorefrontMetafieldPayload,
  getStorefrontConfig,
} from "../models/storefront.server";

type AdminClient = {
  graphql: (
    query: string,
    options?: { variables?: Record<string, unknown> },
  ) => Promise<Response>;
};

async function resolveAdmin(shop: string, proxyAdmin?: AdminClient | null) {
  if (proxyAdmin) return proxyAdmin;
  try {
    const { admin } = await unauthenticated.admin(shop);
    return admin as AdminClient;
  } catch {
    return null;
  }
}

function cachedJson(body: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": PROXY_CACHE_CONTROL,
      Vary: "Cookie",
    },
  });
}

function uncachedJson(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

const COLLECTION_GID = /^gid:\/\/shopify\/Collection\/\d+$/;

function parseCollectionIdsHint(raw: string | null): string[] | null {
  if (raw === null) return null;
  const ids: string[] = [];
  for (const part of raw.split(",")) {
    const value = part.trim();
    if (!value) continue;
    const gid = value.startsWith("gid://")
      ? value
      : `gid://shopify/Collection/${value}`;
    if (!COLLECTION_GID.test(gid) || ids.includes(gid)) continue;
    ids.push(gid);
    if (ids.length >= 100) break;
  }
  return ids;
}

function payloadHasDiscounts(data: {
  offers?: unknown;
  promotions?: unknown;
}): boolean {
  const offers = Array.isArray(data.offers) ? data.offers : [];
  const promotions = Array.isArray(data.promotions) ? data.promotions : [];
  const firstOffer = offers[0] as { tiers?: unknown } | undefined;
  const hasTiers =
    Array.isArray(firstOffer?.tiers) && firstOffer.tiers.length > 0;
  return hasTiers || promotions.length > 0;
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  let shop: string | null = null;
  let proxyAdmin: AdminClient | null = null;

  try {
    const proxy = await authenticate.public.appProxy(request);
    shop = proxy.session?.shop ?? url.searchParams.get("shop");
    proxyAdmin = (proxy as { admin?: AdminClient }).admin ?? null;
  } catch {
    if (process.env.NODE_ENV === "production") {
      return new Response(JSON.stringify({ offers: [], error: "unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  // Never trust ?shop= in production — only signed app-proxy sessions are valid.
  if (!shop && process.env.NODE_ENV !== "production") {
    shop = url.searchParams.get("shop");
  }

  if (!shop) {
    return new Response(JSON.stringify({ offers: [], error: "unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (url.searchParams.get("storefront") === "1") {
    try {
      const [shopPlan, config, promotionRows] = await Promise.all([
        getShopBillingPlan(shop),
        getStorefrontConfig(shop),
        prisma.promotion.findMany({
          where: { shop, status: "active" },
          select: {
            id: true,
            title: true,
            promotionType: true,
            config: true,
            productIds: true,
          },
        }),
      ]);
      const payload = buildStorefrontMetafieldPayload(
        config,
        shopPlan,
        promotionRows,
      );
      return uncachedJson(
        JSON.stringify({
          plan: payload.plan,
          storefront: payload.config,
          recommendations: payload.recommendations,
        }),
      );
    } catch {
      return uncachedJson(
        JSON.stringify({ error: "storefront_unavailable" }),
        500,
      );
    }
  }

  // Lightweight eligibility lookup so the storefront widget can keep its
  // loading state hidden when a product has no active offers or promotions.
  if (url.searchParams.get("probe") === "1") {
    const productId = url.searchParams.get("product_id");
    if (!productId) {
      return uncachedJson(
        JSON.stringify({ error: "product_id required" }),
        400,
      );
    }

    try {
      const cached = readProxyCache(`${shop}:product:${productId}`);
      if (cached) {
        try {
          return uncachedJson(
            JSON.stringify({
              hasDiscounts: payloadHasDiscounts(JSON.parse(cached)),
            }),
          );
        } catch {
          // Ignore a corrupt cache entry and recompute below.
        }
      }

      let collectionIds = parseCollectionIdsHint(
        url.searchParams.get("collection_ids"),
      );
      if (collectionIds === null) {
        collectionIds = [];
        const admin = await resolveAdmin(shop, proxyAdmin);
        if (admin) {
          try {
            collectionIds = await fetchProductCollectionIds(
              admin,
              productId.startsWith("gid://")
                ? productId
                : `gid://shopify/Product/${productId}`,
            );
          } catch {
            collectionIds = [];
          }
        }
      }

      const [offers, activePromotions, shopPlan] = await Promise.all([
        getActiveOffersForProduct(shop, productId, collectionIds),
        getActivePromotionsForProduct(shop, productId, collectionIds),
        getShopBillingPlan(shop),
      ]);
      const promotions = activePromotions.filter((promotion) =>
        planIncludesPromotionType(shopPlan, promotion.promotionType),
      );
      return uncachedJson(
        JSON.stringify({
          hasDiscounts: payloadHasDiscounts({ offers, promotions }),
        }),
      );
    } catch {
      return uncachedJson(JSON.stringify({ error: "probe_failed" }), 500);
    }
  }

  try {
    const admin = await resolveAdmin(shop, proxyAdmin);
    if (admin) {
      await ensureShopDiscountFunctionMetafields(admin, shop);
    }
  } catch {
    // Keep serving the widget if discount metafield repair fails.
  }

  if (url.searchParams.get("badges") === "1") {
    const cacheKey = `${shop}:badges`;
    const cached = readProxyCache(cacheKey);
    if (cached) return cachedJson(cached);

    try {
      const admin = await resolveAdmin(shop, proxyAdmin);
      const badges = admin ? await getActiveOfferBadges(shop, admin) : [];
      const catalog = badges.find((badge) => badge.catalog) ?? null;
      const body = JSON.stringify({ badges, catalog });
      writeProxyCache(cacheKey, body);
      return cachedJson(body);
    } catch {
      return new Response(JSON.stringify({ badges: [], error: "badge_lookup_failed" }), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      });
    }
  }

  if (url.searchParams.get("cart") === "1") {
    const productIds = parseCartProductIds(url.searchParams.get("product_ids"));
    const cacheKey = `${shop}:cart:${productIds.join(",")}`;
    const cached = readProxyCache(cacheKey);
    if (cached) return cachedJson(cached);

    try {
      const shopPlan = await getShopBillingPlan(shop);
      const active = (await getActiveFbtPromotionsForCart(shop, productIds)).filter(
        (promotion) =>
          planIncludesPromotionType(shopPlan, promotion.promotionType),
      );
      const admin = await resolveAdmin(shop, proxyAdmin);
      const promotions = admin
        ? await attachFbtRecommendations(admin, active)
        : active;
      const body = JSON.stringify({ promotions });
      writeProxyCache(cacheKey, body);
      return cachedJson(body);
    } catch {
      return new Response(JSON.stringify({ promotions: [] }), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      });
    }
  }

  const productId = url.searchParams.get("product_id");

  if (!productId) {
    return new Response(JSON.stringify({ error: "product_id required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const cacheKey = `${shop}:product:${productId}`;
  const cached = readProxyCache(cacheKey);
  if (cached) return cachedJson(cached);

  const adminForCollections = await resolveAdmin(shop, proxyAdmin);
  let productCollectionIds: string[] = [];
  if (adminForCollections) {
    try {
      productCollectionIds = await fetchProductCollectionIds(
        adminForCollections,
        productId.startsWith("gid://")
          ? productId
          : `gid://shopify/Product/${productId}`,
      );
    } catch {
      productCollectionIds = [];
    }
  }

  const [offers, promotions] = await Promise.all([
    (async () => {
      const offers = await getActiveOffersForProduct(
        shop,
        productId,
        productCollectionIds,
      );
      const needsPieces = offers.some(
        (offer) =>
          (offer.collectionIds?.length ?? 0) > 0 &&
          !isBogoOffer(offer.offerType),
      );
      if (!needsPieces) return offers;
      const admin = await resolveAdmin(shop, proxyAdmin);
      return admin
        ? attachCollectionOfferPieces(admin, offers, productId)
        : offers;
    })(),
    getShopBillingPlan(shop).then(async (shopPlan) => {
      const active = await getActivePromotionsForProduct(
        shop,
        productId,
        productCollectionIds,
      );
      const allowed = active.filter((promotion) =>
        planIncludesPromotionType(shopPlan, promotion.promotionType),
      );
      const needsPieces = allowed.some(
        (promotion) => promotion.promotionType === "mix_match",
      );
      const needsGifts = allowed.some(
        (promotion) =>
          promotion.promotionType === "free_gift" ||
          promotion.promotionType === "progressive_gifts",
      );
      if (!needsPieces && !needsGifts) return allowed;
      const admin = await resolveAdmin(shop, proxyAdmin);
      if (!admin) return allowed;
      const withPieces = needsPieces
        ? await attachMixMatchPieces(admin, allowed, productCollectionIds)
        : allowed;
      return needsGifts
        ? attachFreeGiftVariants(admin, withPieces)
        : withPieces;
    }),
  ]);

  const body = JSON.stringify({ offers, promotions });
  writeProxyCache(cacheKey, body);
  return cachedJson(body);
};

/**
 * Storefront analytics beacon: POST /apps/bundlestack/offers
 * Body: { intent: "track", offerId, event: "view" | "click" | "add_to_cart", variant?: "A" | "B" }
 */
export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method !== "POST") {
    return uncachedJson(JSON.stringify({ ok: false, error: "method_not_allowed" }), 405);
  }

  const url = new URL(request.url);
  let shop: string | null = null;
  try {
    const proxy = await authenticate.public.appProxy(request);
    shop = proxy.session?.shop ?? url.searchParams.get("shop");
  } catch {
    if (process.env.NODE_ENV === "production") {
      return uncachedJson(JSON.stringify({ ok: false, error: "unauthorized" }), 401);
    }
  }
  if (!shop && process.env.NODE_ENV !== "production") {
    shop = url.searchParams.get("shop");
  }
  if (!shop) {
    return uncachedJson(JSON.stringify({ ok: false, error: "unauthorized" }), 401);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return uncachedJson(JSON.stringify({ ok: false, error: "invalid_json" }), 400);
  }

  if (body.intent === "track_promo") {
    const promotionId = String(body.promotionId ?? "").trim();
    const promotionType = String(body.promotionType ?? "storefront").trim();
    const event = normalizePromotionEvent(body.event);
    if (!promotionId || !event) {
      return uncachedJson(
        JSON.stringify({ ok: false, error: "invalid_event" }),
        400,
      );
    }
    try {
      const ok = await recordPromotionEvent(shop, {
        promotionId,
        promotionType,
        event,
        revenue: typeof body.revenue === "number" ? body.revenue : null,
      });
      return uncachedJson(JSON.stringify({ ok }));
    } catch {
      return uncachedJson(
        JSON.stringify({ ok: false, error: "tracking_failed" }),
        500,
      );
    }
  }

  if (body.intent !== "track") {
    return uncachedJson(JSON.stringify({ ok: false, error: "unknown_intent" }), 400);
  }

  const offerId = String(body.offerId ?? "").trim();
  const event = normalizeOfferEvent(body.event);
  if (!offerId || !event) {
    return uncachedJson(JSON.stringify({ ok: false, error: "invalid_event" }), 400);
  }

  try {
    const ok = await recordOfferEvent(shop, {
      offerId,
      event,
      variant: typeof body.variant === "string" ? body.variant : "A",
    });
    return uncachedJson(JSON.stringify({ ok }));
  } catch {
    return uncachedJson(JSON.stringify({ ok: false, error: "tracking_failed" }), 500);
  }
};
