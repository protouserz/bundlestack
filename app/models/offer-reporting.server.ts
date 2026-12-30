import prisma from "../db.server";
import { DEFAULT_VARIANT_B_LABEL, clampExperimentSplit } from "./offer";

export type OfferEventName = "view" | "click" | "add_to_cart";

export type OfferReportVariant = {
  variant: "A" | "B";
  label: string;
  views: number;
  clicks: number;
  addToCarts: number;
  clickRate: number;
  addToCartRate: number;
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
  clickRate: number;
  addToCartRate: number;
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
      _sum: { views: true, clicks: true, addToCarts: true },
    }),
    prisma.offerStat.groupBy({
      by: ["date"],
      where: { shop, offerId, date: { gte: sinceDate } },
      _sum: { views: true, clicks: true, addToCarts: true },
    }),
  ]);

  const variantTotals = new Map<
    string,
    { views: number; clicks: number; addToCarts: number }
  >();
  for (const group of variantGroups) {
    variantTotals.set(group.variant, {
      views: group._sum.views ?? 0,
      clicks: group._sum.clicks ?? 0,
      addToCarts: group._sum.addToCarts ?? 0,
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
    };
    return {
      variant,
      label: variant === "B" ? variantBLabel : "Variant A",
      ...totals,
      clickRate: rate(totals.clicks, totals.views),
      addToCartRate: rate(totals.addToCarts, totals.views),
    };
  });

  const totals = variants.reduce(
    (sum, variant) => ({
      views: sum.views + variant.views,
      clicks: sum.clicks + variant.clicks,
      addToCarts: sum.addToCarts + variant.addToCarts,
    }),
    { views: 0, clicks: 0, addToCarts: 0 },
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
    redemptions: offer.discountUses ?? 0,
    variants,
    days,
    winner: decision.winner,
    winnerMetric: decision.metric,
  };
}
