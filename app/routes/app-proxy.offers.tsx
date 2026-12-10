import type { LoaderFunctionArgs } from "react-router";
import { authenticate, unauthenticated } from "../shopify.server";
import {
  getActiveOfferBadges,
  getActiveOffersForProduct,
  getShopBillingPlan,
} from "../models/bundle.server";
import {
  attachMixMatchPieces,
  getActivePromotionsForProduct,
} from "../models/promotion.server";
import { planIncludesPromotionType } from "../models/promotion-access.server";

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

  if (url.searchParams.get("badges") === "1") {
    try {
      const admin = await resolveAdmin(shop, proxyAdmin);
      const badges = admin ? await getActiveOfferBadges(shop, admin) : [];
      const catalog = badges.find((badge) => badge.catalog) ?? null;
      return new Response(JSON.stringify({ badges, catalog }), {
        headers: {
          "Content-Type": "application/json",
          // Shop-scoped config — avoid shared public caches that key poorly.
          "Cache-Control": "private, no-store",
          Vary: "Cookie",
        },
      });
    } catch {
      return new Response(JSON.stringify({ badges: [], error: "badge_lookup_failed" }), {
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

  const [offers, promotions] = await Promise.all([
    getActiveOffersForProduct(shop, productId),
    getShopBillingPlan(shop).then(async (shopPlan) => {
      const active = await getActivePromotionsForProduct(shop, productId);
      const allowed = active.filter((promotion) =>
        planIncludesPromotionType(shopPlan, promotion.promotionType),
      );
      const needsPieces = allowed.some(
        (promotion) => promotion.promotionType === "mix_match",
      );
      if (!needsPieces) return allowed;
      const admin = await resolveAdmin(shop, proxyAdmin);
      return admin ? attachMixMatchPieces(admin, allowed) : allowed;
    }),
  ]);

  return new Response(JSON.stringify({ offers, promotions }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "private, no-store",
      Vary: "Cookie",
    },
  });
};
