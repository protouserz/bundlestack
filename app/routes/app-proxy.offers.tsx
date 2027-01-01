import { createHash } from "node:crypto";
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
  STOREFRONT_CACHE_TTL_MS,
  computeProxyEtag,
  etagMatches,
  readProxyCache,
  writeProxyCache,
} from "../models/proxy-cache.server";
import { allowRateLimit, claimUnique } from "../mcp/rate-limit.server";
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

function cachedJson(body: string, request?: Request) {
  const etag = computeProxyEtag(body);
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": PROXY_CACHE_CONTROL,
    ETag: etag,
    Vary: "Cookie",
  };
  if (request && etagMatches(request.headers.get("if-none-match"), etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(body, { headers });
}

function uncachedJson(
  body: string,
  status = 200,
  extraHeaders: Record<string, string> = {},
) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

const ATTRIBUTION_DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BATCH_EVENTS = 25;
const MAX_BODY_BYTES = 64 * 1024;
const VISITOR_ID_PATTERN = /^[A-Za-z0-9._:-]{1,80}$/;
const PROMOTION_ID_PATTERN = /^[a-zA-Z0-9:_-]{1,140}$/;
const OFFER_ID_PATTERN = /^[A-Za-z0-9_-]{1,140}$/;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

function resolveVisitorId(raw: unknown, request: Request): string {
  const value = String(raw ?? "").trim();
  if (VISITOR_ID_PATTERN.test(value)) return value;
  const fingerprint = `${clientIp(request)}|${request.headers.get("user-agent") ?? ""}`;
  return `anon:${createHash("sha1").update(fingerprint).digest("hex").slice(0, 16)}`;
}

function utcDateKey(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

type TrackResult = { ok: boolean; deduped?: boolean };

async function processPromotionEvent(
  shop: string,
  raw: Record<string, unknown>,
  visitorId: string,
): Promise<TrackResult | null> {
  const promotionId = String(raw.promotionId ?? "").trim();
  const promotionType = String(raw.promotionType ?? "storefront").trim();
  const event = normalizePromotionEvent(raw.event);
  if (!promotionId || !event || !PROMOTION_ID_PATTERN.test(promotionId)) {
    return null;
  }
  if (event === "impression") {
    const first = await claimUnique(
      `impression:promo:${shop}:${promotionId}:${utcDateKey()}:${visitorId}`,
      ATTRIBUTION_DAY_MS,
    );
    if (!first) return { ok: true, deduped: true };
  }
  const ok = await recordPromotionEvent(shop, {
    promotionId,
    promotionType,
    event,
    revenue: typeof raw.revenue === "number" ? raw.revenue : null,
  });
  return { ok };
}

async function processOfferEvent(
  shop: string,
  raw: Record<string, unknown>,
  visitorId: string,
): Promise<TrackResult | null> {
  const offerId = String(raw.offerId ?? "").trim();
  const event = normalizeOfferEvent(raw.event);
  if (!offerId || !event || !OFFER_ID_PATTERN.test(offerId)) return null;
  const variant =
    typeof raw.variant === "string" && raw.variant.toUpperCase() === "B"
      ? "B"
      : "A";
  if (event === "view") {
    const first = await claimUnique(
      `impression:offer:${shop}:${offerId}:${variant}:${utcDateKey()}:${visitorId}`,
      ATTRIBUTION_DAY_MS,
    );
    if (!first) return { ok: true, deduped: true };
  }
  const ok = await recordOfferEvent(shop, { offerId, event, variant });
  return { ok };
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
    const cacheKey = `${shop}:storefront`;
    const cached = await readProxyCache(cacheKey);
    if (cached) return cachedJson(cached, request);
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
      const body = JSON.stringify({
        plan: payload.plan,
        storefront: payload.config,
        recommendations: payload.recommendations,
      });
      await writeProxyCache(cacheKey, body, {
        ttlMs: STOREFRONT_CACHE_TTL_MS,
      });
      return cachedJson(body, request);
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
      const cached = await readProxyCache(`${shop}:product:${productId}`);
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
    const cached = await readProxyCache(cacheKey);
    if (cached) return cachedJson(cached, request);

    try {
      const admin = await resolveAdmin(shop, proxyAdmin);
      const badges = admin ? await getActiveOfferBadges(shop, admin) : [];
      const catalog = badges.find((badge) => badge.catalog) ?? null;
      const body = JSON.stringify({ badges, catalog });
      await writeProxyCache(cacheKey, body);
      return cachedJson(body, request);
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
    const cached = await readProxyCache(cacheKey);
    if (cached) return cachedJson(cached, request);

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
      await writeProxyCache(cacheKey, body);
      return cachedJson(body, request);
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
  const cached = await readProxyCache(cacheKey);
  if (cached) return cachedJson(cached, request);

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
  await writeProxyCache(cacheKey, body);
  return cachedJson(body, request);
};

/**
 * Storefront analytics beacon: POST /apps/bundlestack/offers
 * Single: { intent: "track", offerId, event, variant?, visitorId? }
 * Batch:  { intent: "track_batch", events: [...], visitorId? }
 * Promo:  { intent: "track_promo" | "track_promo_batch", ... }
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

  const ip = clientIp(request);
  const [ipAllowed, shopAllowed] = await Promise.all([
    allowRateLimit(`attribution:ip:${shop}:${ip}`, 120, 60_000),
    allowRateLimit(`attribution:shop:${shop}`, 1_200, 60_000),
  ]);
  if (!ipAllowed || !shopAllowed) {
    return uncachedJson(
      JSON.stringify({ ok: false, error: "rate_limited" }),
      429,
      { "Retry-After": "60" },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return uncachedJson(
      JSON.stringify({ ok: false, error: "payload_too_large" }),
      413,
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("invalid body");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return uncachedJson(JSON.stringify({ ok: false, error: "invalid_json" }), 400);
  }

  const visitorId = resolveVisitorId(body.visitorId, request);

  if (body.intent === "track_promo_batch" || body.intent === "track_batch") {
    const isPromo = body.intent === "track_promo_batch";
    const events = Array.isArray(body.events)
      ? body.events.slice(0, MAX_BATCH_EVENTS)
      : [];
    let processed = 0;
    let failed = 0;
    for (const rawEvent of events) {
      if (!rawEvent || typeof rawEvent !== "object") continue;
      const event = rawEvent as Record<string, unknown>;
      try {
        const result = isPromo
          ? await processPromotionEvent(shop, event, visitorId)
          : await processOfferEvent(shop, event, visitorId);
        if (!result) continue;
        if (result.ok) processed += 1;
        else failed += 1;
      } catch {
        failed += 1;
      }
    }
    return uncachedJson(
      JSON.stringify({ ok: failed === 0, processed, failed }),
    );
  }

  if (body.intent === "track_promo") {
    try {
      const result = await processPromotionEvent(shop, body, visitorId);
      if (!result) {
        return uncachedJson(
          JSON.stringify({ ok: false, error: "invalid_event" }),
          400,
        );
      }
      return uncachedJson(
        JSON.stringify(
          result.deduped
            ? { ok: result.ok, deduped: true }
            : { ok: result.ok },
        ),
      );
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

  try {
    const result = await processOfferEvent(shop, body, visitorId);
    if (!result) {
      return uncachedJson(
        JSON.stringify({ ok: false, error: "invalid_event" }),
        400,
      );
    }
    return uncachedJson(
      JSON.stringify(
        result.deduped ? { ok: result.ok, deduped: true } : { ok: result.ok },
      ),
    );
  } catch {
    return uncachedJson(
      JSON.stringify({ ok: false, error: "tracking_failed" }),
      500,
    );
  }
};
