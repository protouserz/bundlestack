import prisma from "../db.server";
import { DEFAULT_VARIANT_B_LABEL, clampExperimentSplit } from "./offer";

export type OfferEventName = "view" | "click" | "add_to_cart";

export type OfferReportVariant = {
  variant: "A" | "B";
  label: string;
  views: number;
  clicks: number;
  addToCarts: number;
  checkouts: number;
  clickRate: number;
  addToCartRate: number;
  checkoutRate: number;
};

export type OfferReportDay = {
  date: string;
  views: number;
  clicks: number;
  addToCarts: number;
};

export type OfferReport = {
  offerId: string;
  experimentEnabled: boolean;
  experimentSplit: number;
  variantBLabel: string;
  views: number;
  clicks: number;
  addToCarts: number;
  checkouts: number;
  clickRate: number;
  addToCartRate: number;
  checkoutRate: number;
  redemptions: number;
  variants: OfferReportVariant[];
  days: OfferReportDay[];
  winner: "A" | "B" | null;
  winnerMetric: "clicks" | "addToCarts" | null;
};

const REPORT_DAYS = 30;
const MIN_VIEWS_FOR_WINNER = 20;
const MIN_WINNER_LIFT = 0.1;

function rate(numerator: number, denominator: number): number {
  if (!denominator || denominator <= 0) return 0;
  return numerator / denominator;
}

function clampSplit(value: unknown): number {
  const numeric = Math.round(Number(value));
  if (!Number.isFinite(numeric)) return 50;
  return clampExperimentSplit(numeric);
}

export function normalizeOfferEvent(value: unknown): OfferEventName | null {
  const event = String(value ?? "").trim();
  if (event === "view" || event === "click" || event === "add_to_cart") {
    return event;
  }
  return null;
}

export function decideExperimentWinner(
  variants: Array<Pick<OfferReportVariant, "variant" | "views" | "clicks" | "addToCarts">>,
): {
  winner: "A" | "B" | null;
  metric: "clicks" | "addToCarts" | null;
} {
  const a = variants.find((entry) => entry.variant === "A");
  const b = variants.find((entry) => entry.variant === "B");
  if (!a || !b) return { winner: null, metric: null };
  if (a.views < MIN_VIEWS_FOR_WINNER || b.views < MIN_VIEWS_FOR_WINNER) {
    return { winner: null, metric: null };
  }

  const hasAddToCarts = a.addToCarts > 0 || b.addToCarts > 0;
  const metricKind: "clicks" | "addToCarts" = hasAddToCarts
    ? "addToCarts"
    : "clicks";
  const valueA =
    metricKind === "addToCarts" ? a.addToCarts : a.clicks;
  const valueB =
    metricKind === "addToCarts" ? b.addToCarts : b.clicks;
  const rateA = valueA / a.views;
  const rateB = valueB / b.views;
  if (rateA === 0 && rateB === 0) return { winner: null, metric: null };

  if (rateA > rateB && rateA >= rateB * (1 + MIN_WINNER_LIFT)) {
    return { winner: "A", metric: metricKind };
  }
  if (rateB > rateA && rateB >= rateA * (1 + MIN_WINNER_LIFT)) {
    return { winner: "B", metric: metricKind };
  }
  return { winner: null, metric: metricKind };
}

function utcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function reportDateKeys(now = new Date()): string[] {
  const keys: string[] = [];
  for (let offset = REPORT_DAYS - 1; offset >= 0; offset -= 1) {
    const day = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
    day.setUTCDate(day.getUTCDate() - offset);
    keys.push(utcDateKey(day));
  }
  return keys;
}

export async function recordOfferEvent(
  shop: string,
  input: {
    offerId: string;
    event: OfferEventName;
    variant?: string | null;
  },
): Promise<boolean> {
  const offerId = String(input.offerId ?? "").trim();
  if (!offerId) return false;

  const offer = await prisma.bundleOffer.findFirst({
    where: { id: offerId, shop },
    select: { id: true, status: true, experimentEnabled: true },
  });
  if (!offer || offer.status !== "active") return false;

  const variant =
    offer.experimentEnabled && String(input.variant ?? "").toUpperCase() === "B"
      ? "B"
      : "A";
  const date = utcDateKey(new Date());
  const isView = input.event === "view";
  const isClick = input.event === "click";

  const create = {
    shop,
    offerId,
    variant,
    date,
    views: isView ? 1 : 0,
    clicks: isClick ? 1 : 0,
    addToCarts: input.event === "add_to_cart" ? 1 : 0,
  };
  const update = isView
    ? { views: { increment: 1 } }
    : isClick
      ? { clicks: { increment: 1 } }
      : { addToCarts: { increment: 1 } };

  await prisma.offerStat.upsert({
    where: {
      offerId_variant_date: { offerId, variant, date },
    },
    create,
    update,
  });
  return true;
}

export async function getOfferReport(
  shop: string,
  offerId: string,
  now = new Date(),
): Promise<OfferReport | null> {
  const offer = await prisma.bundleOffer.findFirst({
    where: { shop, id: offerId },
    select: {
      id: true,
      discountUses: true,
      experimentEnabled: true,
      experimentSplit: true,
      variantBLabel: true,
    },
  });
  if (!offer) return null;

  const dateKeys = reportDateKeys(now);
  const sinceDate = dateKeys[0] ?? utcDateKey(now);
  const [variantGroups, dayGroups] = await Promise.all([
    prisma.offerStat.groupBy({
      by: ["variant"],
      where: { shop, offerId, date: { gte: sinceDate } },
      _sum: { views: true, clicks: true, addToCarts: true, checkouts: true },
    }),
    prisma.offerStat.groupBy({
      by: ["date"],
      where: { shop, offerId, date: { gte: sinceDate } },
      _sum: { views: true, clicks: true, addToCarts: true, checkouts: true },
    }),
  ]);

  const variantTotals = new Map<
    string,
    { views: number; clicks: number; addToCarts: number; checkouts: number }
  >();
  for (const group of variantGroups) {
    variantTotals.set(group.variant, {
      views: group._sum.views ?? 0,
      clicks: group._sum.clicks ?? 0,
      addToCarts: group._sum.addToCarts ?? 0,
      checkouts: group._sum.checkouts ?? 0,
    });
  }

  const dayTotals = new Map<
    string,
    { views: number; clicks: number; addToCarts: number }
  >();
  for (const group of dayGroups) {
    dayTotals.set(group.date, {
      views: group._sum.views ?? 0,
      clicks: group._sum.clicks ?? 0,
      addToCarts: group._sum.addToCarts ?? 0,
    });
  }

  const experimentEnabled = Boolean(offer.experimentEnabled);
  const variantBLabel = (offer.variantBLabel || "").trim() || DEFAULT_VARIANT_B_LABEL;
  const variantKeys: Array<"A" | "B"> =
    experimentEnabled || variantTotals.has("B") ? ["A", "B"] : ["A"];

  const variants: OfferReportVariant[] = variantKeys.map((variant) => {
    const totals = variantTotals.get(variant) ?? {
      views: 0,
      clicks: 0,
      addToCarts: 0,
      checkouts: 0,
    };
    return {
      variant,
      label: variant === "B" ? variantBLabel : "Variant A",
      ...totals,
      clickRate: rate(totals.clicks, totals.views),
      addToCartRate: rate(totals.addToCarts, totals.views),
      checkoutRate: rate(totals.checkouts, totals.addToCarts),
    };
  });

  const totals = variants.reduce(
    (sum, variant) => ({
      views: sum.views + variant.views,
      clicks: sum.clicks + variant.clicks,
      addToCarts: sum.addToCarts + variant.addToCarts,
      checkouts: sum.checkouts + variant.checkouts,
    }),
    { views: 0, clicks: 0, addToCarts: 0, checkouts: 0 },
  );

  const days: OfferReportDay[] = dateKeys.map((date) => {
    const totalsForDay = dayTotals.get(date) ?? {
      views: 0,
      clicks: 0,
      addToCarts: 0,
    };
    return { date, ...totalsForDay };
  });

  const decision = experimentEnabled
    ? decideExperimentWinner(variants)
    : { winner: null, metric: null };

  return {
    offerId: offer.id,
    experimentEnabled,
    experimentSplit: clampSplit(offer.experimentSplit),
    variantBLabel,
    ...totals,
    clickRate: rate(totals.clicks, totals.views),
    addToCartRate: rate(totals.addToCarts, totals.views),
    checkoutRate: rate(totals.checkouts, totals.addToCarts),
    redemptions: offer.discountUses ?? 0,
    variants,
    days,
    winner: decision.winner,
    winnerMetric: decision.metric,
  };
}


export type PromotionEventName =
  | "impression"
  | "click"
  | "add_to_cart"
  | "checkout"
  | "redemption";

export function normalizePromotionEvent(
  value: unknown,
): PromotionEventName | null {
  const event = String(value ?? "").trim();
  if (
    event === "impression" ||
    event === "click" ||
    event === "add_to_cart" ||
    event === "checkout" ||
    event === "redemption"
  ) {
    return event;
  }
  return null;
}

const PROMOTION_ID_PATTERN = /^[a-zA-Z0-9:_-]{1,140}$/;
const PROMOTION_TYPE_PATTERN = /^[a-z0-9_:-]{1,60}$/;
const WIDGET_EVENT_TYPES: Record<string, string> = {
  "widget:announcement_bar": "announcement_bar",
  "widget:progress_bar": "progress_bar",
  "widget:popup": "popup",
  "widget:sticky_cart": "sticky_cart",
  "widget:cart_drawer": "cart_drawer",
  "widget:cart_drawer_upsells": "cart_drawer",
};

export async function recordPromotionEvent(
  shop: string,
  input: {
    promotionId: string;
    promotionType: string;
    event: PromotionEventName;
    revenue?: number | null;
  },
): Promise<boolean> {
  const promotionId = String(input.promotionId ?? "").trim();
  const promotionType = String(input.promotionType ?? "storefront")
    .trim()
    .toLowerCase();
  if (!PROMOTION_ID_PATTERN.test(promotionId)) return false;
  if (!PROMOTION_TYPE_PATTERN.test(promotionType)) return false;
  if (!Object.prototype.hasOwnProperty.call(PROMOTION_TYPE_LABELS, promotionType)) {
    return false;
  }
  if (promotionId.startsWith("widget:")) {
    if (WIDGET_EVENT_TYPES[promotionId] !== promotionType) return false;
  } else {
    const promotion = await prisma.promotion.findFirst({
      where: { id: promotionId, shop },
      select: { id: true },
    });
    if (!promotion) return false;
  }
  const date = utcDateKey(new Date());
  const revenue = Number(input.revenue);
  const safeRevenue =
    Number.isFinite(revenue) && revenue > 0 ? Math.min(1_000_000, revenue) : 0;
  const event = input.event;

  const create = {
    shop,
    promotionId,
    promotionType,
    date,
    impressions: event === "impression" ? 1 : 0,
    clicks: event === "click" ? 1 : 0,
    addToCarts: event === "add_to_cart" ? 1 : 0,
    checkouts: event === "checkout" ? 1 : 0,
    redemptions: event === "redemption" ? 1 : 0,
    revenue: event === "redemption" ? safeRevenue : 0,
  };
  const update =
    event === "impression"
      ? { impressions: { increment: 1 } }
      : event === "click"
        ? { clicks: { increment: 1 } }
        : event === "add_to_cart"
          ? { addToCarts: { increment: 1 } }
          : event === "checkout"
            ? { checkouts: { increment: 1 } }
            : {
                redemptions: { increment: 1 },
                ...(safeRevenue > 0 ? { revenue: { increment: safeRevenue } } : {}),
              };

  await prisma.promotionStat.upsert({
    where: {
      shop_promotionId_date: { shop, promotionId, date },
    },
    create,
    update,
  });
  return true;
}

export type FunnelMetrics = {
  impressions: number;
  clicks: number;
  addToCarts: number;
  checkouts: number;
  redemptions: number;
  revenue: number;
  ctr: number;
  atcRate: number;
  checkoutRate: number;
  redemptionRate: number;
  conversionRate: number;
};

export type FunnelBreakdownRow = FunnelMetrics & {
  key: string;
  label: string;
  source: "offer" | "promotion" | "storefront";
};

export type FunnelStep = {
  key: "impressions" | "clicks" | "addToCarts" | "checkouts" | "redemptions";
  count: number;
  rate: number;
};

export type FunnelReport = {
  days: number;
  totals: FunnelMetrics;
  steps: FunnelStep[];
  byType: FunnelBreakdownRow[];
};

const OFFER_TYPE_LABELS: Record<string, string> = {
  quantity_break: "Quantity breaks",
  bogo: "BOGO",
  volume: "Volume discounts",
  tiered: "Tiered discounts",
  subscription: "Subscribe & save",
};

const PROMOTION_TYPE_LABELS: Record<string, string> = {
  bogo: "BOGO",
  free_gift: "Free gifts",
  progressive_gifts: "Progressive gifts",
  mix_match: "Mix & match",
  bundle_builder: "Bundle builder",
  fbt: "Frequently bought together",
  ai_recommendation: "AI recommendations",
  add_on: "Product add-ons",
  free_shipping: "Free shipping",
  announcement_bar: "Announcement bar",
  progress_bar: "Progress bar",
  cart_drawer: "Cart drawer",
  popup: "Pop-ups",
  sticky_cart: "Sticky cart",
  checkout_upsell: "Checkout upsell",
  storefront: "Storefront widgets",
};

function withRates(
  metrics: Omit<FunnelMetrics, keyof ReturnType<typeof rateFields>> & {
    impressions: number;
    clicks: number;
    addToCarts: number;
    checkouts: number;
    redemptions: number;
    revenue: number;
  },
): FunnelMetrics {
  return { ...metrics, ...rateFields(metrics) };
}

function rateFields(input: {
  impressions: number;
  clicks: number;
  addToCarts: number;
  checkouts: number;
  redemptions: number;
}) {
  const { impressions, clicks, addToCarts, checkouts, redemptions } = input;
  return {
    ctr: rate(clicks, impressions),
    atcRate: rate(addToCarts, impressions || clicks),
    checkoutRate: rate(checkouts, addToCarts),
    redemptionRate: rate(redemptions, checkouts || addToCarts || clicks),
    conversionRate: rate(redemptions, impressions),
  };
}

function labelForBreakdown(key: string, source: FunnelBreakdownRow["source"]): string {
  if (source === "offer") return OFFER_TYPE_LABELS[key] ?? key;
  return PROMOTION_TYPE_LABELS[key] ?? key;
}

export async function getFunnelReport(
  shop: string,
  now = new Date(),
): Promise<FunnelReport> {
  const dateKeys = reportDateKeys(now);
  const sinceDate = dateKeys[0] ?? utcDateKey(now);

  const [promotionGroups, offerGroups, offers, promotions] = await Promise.all([
    prisma.promotionStat.groupBy({
      by: ["promotionType"],
      where: { shop, date: { gte: sinceDate } },
      _sum: {
        impressions: true,
        clicks: true,
        addToCarts: true,
        checkouts: true,
        redemptions: true,
        revenue: true,
      },
    }),
    prisma.offerStat.groupBy({
      by: ["offerId"],
      where: { shop, date: { gte: sinceDate } },
      _sum: {
        views: true,
        clicks: true,
        addToCarts: true,
        checkouts: true,
      },
    }),
    prisma.bundleOffer.findMany({
      where: { shop },
      select: { id: true, offerType: true, discountUses: true, revenueGenerated: true },
    }),
    prisma.promotion.findMany({
      where: { shop },
      select: { id: true, promotionType: true, discountUses: true, revenueGenerated: true },
    }),
  ]);

  const offerMeta = new Map(offers.map((offer) => [offer.id, offer]));
  const offerTypeTotals = new Map<
    string,
    { impressions: number; clicks: number; addToCarts: number; checkouts: number; revenue: number }
  >();
  let offerRedemptions = 0;
  for (const group of offerGroups) {
    const meta = offerMeta.get(group.offerId);
    const type = meta?.offerType ?? "quantity_break";
    const current = offerTypeTotals.get(type) ?? {
      impressions: 0,
      clicks: 0,
      addToCarts: 0,
      checkouts: 0,
      revenue: 0,
    };
    offerTypeTotals.set(type, {
      impressions: current.impressions + (group._sum.views ?? 0),
      clicks: current.clicks + (group._sum.clicks ?? 0),
      addToCarts: current.addToCarts + (group._sum.addToCarts ?? 0),
      checkouts: current.checkouts + (group._sum.checkouts ?? 0),
      revenue: current.revenue,
    });
  }
  const offerRedemptionsByType = new Map<string, number>();
  for (const offer of offers) {
    const type = offer.offerType ?? "quantity_break";
    offerRedemptions += offer.discountUses ?? 0;
    offerRedemptionsByType.set(
      type,
      (offerRedemptionsByType.get(type) ?? 0) + (offer.discountUses ?? 0),
    );
  }

  const promoRedemptionsByType = new Map<string, number>();
  let promoRedemptions = 0;
  for (const promotion of promotions) {
    const type = promotion.promotionType;
    promoRedemptions += promotion.discountUses ?? 0;
    promoRedemptionsByType.set(
      type,
      (promoRedemptionsByType.get(type) ?? 0) + (promotion.discountUses ?? 0),
    );
  }

  const rows: FunnelBreakdownRow[] = [];
  for (const group of promotionGroups) {
    const sums = group._sum;
    const redemptions = Math.max(
      sums.redemptions ?? 0,
      promoRedemptionsByType.get(group.promotionType) ?? 0,
    );
    const source: FunnelBreakdownRow["source"] = [
      "bogo",
      "free_gift",
      "progressive_gifts",
      "mix_match",
      "bundle_builder",
      "fbt",
      "ai_recommendation",
      "add_on",
      "free_shipping",
    ].includes(group.promotionType)
      ? "promotion"
      : "storefront";
    rows.push({
      key: group.promotionType,
      label: labelForBreakdown(group.promotionType, source),
      source,
      ...withRates({
        impressions: sums.impressions ?? 0,
        clicks: sums.clicks ?? 0,
        addToCarts: sums.addToCarts ?? 0,
        checkouts: sums.checkouts ?? 0,
        redemptions,
        revenue: sums.revenue ?? 0,
      }),
    });
  }
  for (const [type, totals] of offerTypeTotals) {
    rows.push({
      key: type,
      label: labelForBreakdown(type, "offer"),
      source: "offer",
      ...withRates({
        impressions: totals.impressions,
        clicks: totals.clicks,
        addToCarts: totals.addToCarts,
        checkouts: totals.checkouts,
        redemptions: offerRedemptionsByType.get(type) ?? 0,
        revenue: 0,
      }),
    });
  }
  rows.sort(
    (a, b) => b.revenue - a.revenue || b.impressions - a.impressions,
  );

  const totalsRaw = rows.reduce(
    (sum, row) => ({
      impressions: sum.impressions + row.impressions,
      clicks: sum.clicks + row.clicks,
      addToCarts: sum.addToCarts + row.addToCarts,
      checkouts: sum.checkouts + row.checkouts,
      redemptions: sum.redemptions + row.redemptions,
      revenue: sum.revenue + row.revenue,
    }),
    { impressions: 0, clicks: 0, addToCarts: 0, checkouts: 0, redemptions: 0, revenue: 0 },
  );
  // Prefer synced Shopify discount uses for total redemptions (more complete than beacons).
  const syncedRedemptions = offerRedemptions + promoRedemptions;
  totalsRaw.redemptions = Math.max(totalsRaw.redemptions, syncedRedemptions);

  const totals = withRates(totalsRaw);
  const steps: FunnelStep[] = [
    {
      key: "impressions",
      count: totals.impressions,
      rate: totals.impressions > 0 ? 1 : 0,
    },
    {
      key: "clicks",
      count: totals.clicks,
      rate: rate(totals.clicks, totals.impressions),
    },
    {
      key: "addToCarts",
      count: totals.addToCarts,
      rate: rate(totals.addToCarts, totals.clicks || totals.impressions),
    },
    {
      key: "checkouts",
      count: totals.checkouts,
      rate: rate(totals.checkouts, totals.addToCarts),
    },
    {
      key: "redemptions",
      count: totals.redemptions,
      rate: rate(totals.redemptions, totals.checkouts || totals.addToCarts || totals.clicks),
    },
  ];

  return { days: REPORT_DAYS, totals, steps, byType: rows };
}

export async function getRecommendationPerformance(
  shop: string,
  now = new Date(),
): Promise<{ days: number; rows: FunnelBreakdownRow[] }> {
  const report = await getFunnelReport(shop, now);
  const recommendedTypes = new Set([
    "ai_recommendation",
    "fbt",
    "add_on",
    "free_shipping",
    "announcement_bar",
    "cart_drawer",
    "popup",
    "sticky_cart",
    "checkout_upsell",
  ]);
  const rows = report.byType
    .filter((row) => recommendedTypes.has(row.key))
    .sort((a, b) => b.revenue - a.revenue || b.redemptions - a.redemptions);
  return { days: report.days, rows };
}

export type OptimizationSuggestion = {
  id: string;
  severity: "high" | "medium" | "low";
  titleKey: string;
  detailKey: string;
  detailVars?: Record<string, string>;
  actionHref: string;
  actionKey: string;
};

function formatRate(rateValue: number): string {
  const percent = Math.max(0, rateValue * 100);
  return percent < 10 ? `${percent.toFixed(1)}%` : `${Math.round(percent)}%`;
}

export async function getOptimizationSuggestions(
  shop: string,
  now = new Date(),
): Promise<OptimizationSuggestion[]> {
  const [report, promotions] = await Promise.all([
    getFunnelReport(shop, now),
    prisma.promotion.findMany({
      where: { shop },
      select: { promotionType: true, status: true },
    }),
  ]);
  const activeTypes = new Set(
    promotions
      .filter((promotion) => promotion.status === "active")
      .map((promotion) => promotion.promotionType),
  );
  const suggestions: OptimizationSuggestion[] = [];

  for (const row of report.byType.slice(0, 8)) {
    if (row.impressions >= 25 && row.ctr < 0.05) {
      suggestions.push({
        id: `low-ctr-${row.key}`,
        severity: "high",
        titleKey: "analytics.suggestion.lowCtr",
        detailKey: "analytics.suggestion.lowCtrDetail",
        detailVars: { label: row.label, rate: formatRate(row.ctr) },
        actionHref: "/app/promotions",
        actionKey: "analytics.suggestion.actionPromotions",
      });
    }
    if (row.impressions >= 25 && row.atcRate < 0.06) {
      suggestions.push({
        id: `low-atc-${row.key}`,
        severity: "medium",
        titleKey: "analytics.suggestion.lowAtc",
        detailKey: "analytics.suggestion.lowAtcDetail",
        detailVars: { label: row.label, rate: formatRate(row.atcRate) },
        actionHref: row.source === "offer" ? "/app/offers" : "/app/promotions",
        actionKey:
          row.source === "offer"
            ? "analytics.suggestion.actionAddOffer"
            : "analytics.suggestion.actionPromotions",
      });
    }
  }

  if (report.totals.addToCarts >= 5 && report.totals.checkoutRate < 0.5) {
    suggestions.push({
      id: "low-checkout",
      severity: "high",
      titleKey: "analytics.suggestion.lowCheckout",
      detailKey: "analytics.suggestion.lowCheckoutDetail",
      detailVars: { rate: formatRate(report.totals.checkoutRate) },
      actionHref: "/app/storefront",
      actionKey: "analytics.suggestion.actionStorefront",
    });
  }

  if (!activeTypes.has("ai_recommendation")) {
    suggestions.push({
      id: "no-ai-recommendations",
      severity: "medium",
      titleKey: "analytics.suggestion.noAi",
      detailKey: "analytics.suggestion.noAiDetail",
      actionHref: "/app/promotions/ai-recommendations",
      actionKey: "analytics.suggestion.actionAddOffer",
    });
  }

  if (!activeTypes.has("add_on")) {
    suggestions.push({
      id: "no-add-ons",
      severity: "medium",
      titleKey: "analytics.suggestion.noAddOns",
      detailKey: "analytics.suggestion.noAddOnsDetail",
      actionHref: "/app/promotions/add-ons",
      actionKey: "analytics.suggestion.actionAddOffer",
    });
  }

  if (!activeTypes.has("free_shipping")) {
    suggestions.push({
      id: "no-free-shipping",
      severity: "low",
      titleKey: "analytics.suggestion.noFreeShipping",
      detailKey: "analytics.suggestion.noFreeShippingDetail",
      actionHref: "/app/promotions/free-shipping",
      actionKey: "analytics.suggestion.actionAddOffer",
    });
  }

  const best = [...report.byType]
    .filter((row) => row.impressions >= 20 && row.conversionRate > 0)
    .sort((a, b) => b.conversionRate - a.conversionRate)[0];
  if (best) {
    suggestions.unshift({
      id: `best-${best.key}`,
      severity: "low",
      titleKey: "analytics.suggestion.bestType",
      detailKey: "analytics.suggestion.bestTypeDetail",
      detailVars: {
        label: best.label,
        rate: formatRate(best.conversionRate),
      },
      actionHref: best.source === "storefront" ? "/app/storefront" : "/app/promotions",
      actionKey:
        best.source === "storefront"
          ? "analytics.suggestion.actionStorefront"
          : "analytics.suggestion.actionPromotions",
    });
  }

  const seen = new Set<string>();
  return suggestions
    .filter((suggestion) => {
      if (seen.has(suggestion.id)) return false;
      seen.add(suggestion.id);
      return true;
    })
    .slice(0, 6);
}
