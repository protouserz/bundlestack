export const OFFER_TYPE_QUANTITY_BREAK = "quantity_break";
export const OFFER_TYPE_BOGO = "bogo";
export const OFFER_TYPES = [
  OFFER_TYPE_QUANTITY_BREAK,
  OFFER_TYPE_BOGO,
] as const;
export type OfferType = (typeof OFFER_TYPES)[number];

export type DiscountTier = {
  minQty: number;
  discountType: "percentage" | "fixed";
  discountValue: number;
  label?: string;
  /** Optional ribbon shown on the tier button (e.g. "Most popular 🔥"). */
  badge?: string;
  /** BOGO only: number of units that are free (or 100% off). */
  getQty?: number;
};

export type SubscriptionConfig = {
  enabled: boolean;
  discountValue: number;
  intervals: string[];
  badge: string;
};

export const DEFAULT_SUBSCRIPTION: SubscriptionConfig = {
  enabled: false,
  discountValue: 10,
  intervals: ["Every week", "Every 2 weeks", "Every month"],
  badge: "Best Seller",
};

export type WidgetLayout = "stack" | "row" | "wrap";
export type WidgetPlacement = "theme" | "after_price" | "before_atc";
export type MixStyle = "classic" | "detailed";

export type WidgetLook = {
  heading: string;
  matchTheme: boolean;
  accent: string;
  background: string;
  textColor: string;
  selectedBackground: string;
  layout: WidgetLayout;
  placement: WidgetPlacement;
  mixStyle: MixStyle;
  subscription?: SubscriptionConfig;
};

export type BundleOfferInput = {
  title: string;
  offerType?: string;
  status?: string;
  productIds: string[];
  collectionIds?: string[];
  tiers: DiscountTier[];
  widgetLook?: WidgetLook;
  experimentEnabled?: boolean;
  experimentSplit?: number;
  variantBLabel?: string;
  variantBTiers?: DiscountTier[];
  startsAt?: Date | string | null;
  endsAt?: Date | string | null;
};

export const DEFAULT_VARIANT_B_LABEL = "Variant B";
export const MIN_EXPERIMENT_SPLIT = 5;
export const MAX_EXPERIMENT_SPLIT = 95;

/** Only quantity-break offers support tier A/B tests for now. */
export function isExperimentEligible(offerType: string | undefined): boolean {
  return offerType !== OFFER_TYPE_BOGO;
}

export function clampExperimentSplit(value: unknown): number {
  const numeric = Math.round(Number(value));
  if (!Number.isFinite(numeric)) return 50;
  return Math.min(MAX_EXPERIMENT_SPLIT, Math.max(MIN_EXPERIMENT_SPLIT, numeric));
}

function asScheduleDate(value?: Date | string | null): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Active and currently inside the optional start/end window. */
export function isOfferLive(
  offer: {
    status: string;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
  },
  now = new Date(),
): boolean {
  if (offer.status !== "active") return false;
  const startsAt = asScheduleDate(offer.startsAt);
  const endsAt = asScheduleDate(offer.endsAt);
  if (startsAt && startsAt > now) return false;
  if (endsAt && endsAt <= now) return false;
  return true;
}

export function offerScheduleState(
  offer: {
    status: string;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
  },
  now = new Date(),
): "draft" | "paused" | "scheduled" | "expired" | "live" | string {
  if (offer.status !== "active") return offer.status;
  const startsAt = asScheduleDate(offer.startsAt);
  const endsAt = asScheduleDate(offer.endsAt);
  if (startsAt && startsAt > now) return "scheduled";
  if (endsAt && endsAt <= now) return "expired";
  return "live";
}

export type OfferTargeting = "all" | "products" | "collections";

export const DEFAULT_OFFER_TITLE = "Buy more, save more";
export const DEFAULT_BOGO_TITLE = "Buy 1 get 1 free";

export const DEFAULT_QUANTITY_TIERS: DiscountTier[] = [
  { minQty: 2, discountType: "percentage", discountValue: 10, label: "Save 10%" },
  { minQty: 3, discountType: "percentage", discountValue: 15, label: "Save 15%" },
];

export const DEFAULT_BOGO_TIERS: DiscountTier[] = [
  {
    minQty: 1,
    getQty: 1,
    discountType: "percentage",
    discountValue: 100,
    label: "Buy 1 get 1 free",
  },
];

/** Admin/preview fallbacks when the widget inherits the live store theme. */
const THEME_LOOK_FALLBACK = {
  accent: "#121212",
  background: "#ffffff",
  textColor: "#121212",
  selectedBackground: "#f3f3f3",
};

export const CUSTOM_EMERALD_LOOK: WidgetLook = {
  heading: "Buy more, save more",
  matchTheme: false,
  accent: "#059669",
  background: "#ffffff",
  textColor: "#0f172a",
  selectedBackground: "#ecfdf5",
  layout: "stack",
  placement: "theme",
  mixStyle: "classic",
};

export const DEFAULT_WIDGET_LOOK: WidgetLook = {
  heading: "Buy more, save more",
  matchTheme: true,
  ...THEME_LOOK_FALLBACK,
  layout: "stack",
  placement: "theme",
  mixStyle: "classic",
};

export const WIDGET_LOOK_PRESETS: { id: string; label: string; look: WidgetLook }[] = [
  { id: "theme", label: "Match theme", look: DEFAULT_WIDGET_LOOK },
  { id: "emerald", label: "Emerald", look: CUSTOM_EMERALD_LOOK },
  {
    id: "navy",
    label: "Navy and gold",
    look: {
      heading: "Buy more, save more",
      matchTheme: false,
      accent: "#c9a227",
      background: "#f8fafc",
      textColor: "#0b1b3a",
      selectedBackground: "#fff7d6",
      layout: "stack",
      placement: "theme",
      mixStyle: "classic",
    },
  },
  {
    id: "rose",
    label: "Rose and cream",
    look: {
      heading: "Buy more, save more",
      matchTheme: false,
      accent: "#be123c",
      background: "#fff7f4",
      textColor: "#4a1025",
      selectedBackground: "#ffe4e6",
      layout: "stack",
      placement: "theme",
      mixStyle: "classic",
    },
  },
  {
    id: "dark",
    label: "Dark",
    look: {
      heading: "Buy more, save more",
      matchTheme: false,
      accent: "#34d399",
      background: "#111827",
      textColor: "#f8fafc",
      selectedBackground: "#064e3b",
      layout: "stack",
      placement: "theme",
      mixStyle: "classic",
    },
  },
];

const HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function normalizeHex(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!HEX_COLOR.test(trimmed)) return fallback;
  if (trimmed.length === 4) {
    return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`.toLowerCase();
  }
  return trimmed.toLowerCase();
}

function parseMatchTheme(data: Record<string, unknown>) {
  const raw = data.matchTheme;
  if (raw === true || raw === "true" || raw === "1") return true;
  if (raw === false || raw === "false" || raw === "0") return false;
  return true;
}

export function parseLayout(value: unknown): WidgetLayout {
  if (value === "row" || value === "wrap") return value;
  return "stack";
}

export function parseMixStyle(value: unknown): MixStyle {
  return value === "detailed" ? "detailed" : "classic";
}

export function widgetLayoutClass(layout: WidgetLayout | string | undefined) {
  if (layout === "row") return "bundlestack-widget--row";
  if (layout === "wrap") return "bundlestack-widget--wrap";
  return "";
}

export function widgetMixClass(mixStyle: MixStyle | string | undefined) {
  return mixStyle === "detailed" ? "bundlestack-widget--mix-detailed" : "";
}

function parsePlacement(value: unknown): WidgetPlacement {
  if (value === "after_price" || value === "before_atc") return value;
  return "theme";
}

export function isThemeLook(look: WidgetLook | null | undefined) {
  return Boolean(look?.matchTheme);
}

export function parseSubscription(raw: unknown): SubscriptionConfig {
  let data: Record<string, unknown> = {};
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      data = {};
    }
  } else if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    data = raw as Record<string, unknown>;
  }
  const enabled =
    data.enabled === true ||
    data.enabled === "true" ||
    data.enabled === "on" ||
    data.enabled === "1";
  const rawDiscount = Number(data.discountValue);
  const discountValue = Number.isFinite(rawDiscount)
    ? Math.min(50, Math.max(1, Math.round(rawDiscount)))
    : DEFAULT_SUBSCRIPTION.discountValue;
  const rawIntervals = Array.isArray(data.intervals)
    ? data.intervals
    : typeof data.intervals === "string"
      ? data.intervals.split(/[\n,]/)
      : DEFAULT_SUBSCRIPTION.intervals;
  const intervals = rawIntervals
    .map((value) => (typeof value === "string" ? value.trim().slice(0, 40) : ""))
    .filter(Boolean)
    .slice(0, 8);
  const badge = typeof data.badge === "string" ? data.badge.trim().slice(0, 40) : "";
  return {
    enabled,
    discountValue,
    intervals: intervals.length > 0 ? intervals : DEFAULT_SUBSCRIPTION.intervals,
    badge,
  };
}

export function parseWidgetLook(raw: unknown): WidgetLook {
  const data =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};
  const heading =
    typeof data.heading === "string" && data.heading.trim()
      ? data.heading.trim().slice(0, 80)
      : DEFAULT_WIDGET_LOOK.heading;
  const matchTheme = parseMatchTheme(data);
  const layout = parseLayout(data.layout);
  const placement = parsePlacement(data.placement);
  const mixStyle = parseMixStyle(data.mixStyle);
  const subscription = parseSubscription(data.subscription);

  if (matchTheme) {
    return {
      ...DEFAULT_WIDGET_LOOK,
      heading,
      layout,
      placement,
      mixStyle,
      subscription,
    };
  }

  return {
    heading,
    matchTheme: false,
    accent: normalizeHex(data.accent, CUSTOM_EMERALD_LOOK.accent),
    background: normalizeHex(data.background, CUSTOM_EMERALD_LOOK.background),
    textColor: normalizeHex(data.textColor, CUSTOM_EMERALD_LOOK.textColor),
    selectedBackground: normalizeHex(
      data.selectedBackground,
      CUSTOM_EMERALD_LOOK.selectedBackground,
    ),
    layout,
    placement,
    mixStyle,
    subscription,
  };
}

export function isBogoOffer(offerType: string | undefined) {
  return offerType === OFFER_TYPE_BOGO;
}

export function isOfferType(value: string): value is OfferType {
  return (OFFER_TYPES as readonly string[]).includes(value);
}

export function bogoLabel(buyQty: number, getQty: number) {
  return `Buy ${buyQty} get ${getQty} free`;
}

export function offerDiscountSummary(offer: {
  offerType: string;
  tiers: DiscountTier[];
}) {
  if (isBogoOffer(offer.offerType)) {
    const tier = offer.tiers[0];
    return bogoLabel(tier?.minQty ?? 1, tier?.getQty ?? 1);
  }

  const topTier = [...offer.tiers].sort(
    (a, b) => b.discountValue - a.discountValue,
  )[0];
  if (!topTier) return "Quantity break";
  return topTier.discountType === "percentage"
    ? `Up to ${topTier.discountValue}% off`
    : `Up to $${topTier.discountValue} off`;
}

/** Empty product and collection lists means the offer applies to the whole catalog. */
export function isCatalogOffer(
  productIds: string[],
  collectionIds: string[] = [],
) {
  return productIds.length === 0 && collectionIds.length === 0;
}

export function offerTargeting(
  productIds: string[],
  collectionIds: string[] = [],
): OfferTargeting {
  if (collectionIds.length > 0) return "collections";
  if (productIds.length === 0) return "all";
  return "products";
}

export function offerAppliesToProduct(
  offer: { productIds: string[]; collectionIds?: string[] },
  productId: string,
  productCollectionIds: string[] = [],
) {
  const collectionIds = offer.collectionIds ?? [];
  if (collectionIds.length > 0) {
    return collectionIds.some((id) => productCollectionIds.includes(id));
  }
  if (isCatalogOffer(offer.productIds, collectionIds)) return true;
  if (offer.productIds.includes(productId)) return true;
  const numeric = /Product\/(\d+)/.exec(productId)?.[1] ?? productId;
  return offer.productIds.some((id) => id.endsWith(`/${numeric}`));
}

export const PREVIEW_EXAMPLE_AMOUNT = 40;
export const PREVIEW_EXAMPLE_CENTS = 4000;

export type StorefrontPreviewProduct = {
  title: string;
  handle: string;
  imageUrl?: string;
  imageAlt?: string;
  exampleAmount: number;
  currencyCode: string;
  storefrontUrl?: string;
};

export function storefrontBadgeText(offer: {
  offerType: string;
  tiers: DiscountTier[];
}) {
  const starting = [...offer.tiers].sort((a, b) => a.minQty - b.minQty)[0];
  if (!starting?.minQty) return "Buy more, save more";

  if (isBogoOffer(offer.offerType) || Number(starting.getQty) > 0) {
    return bogoLabel(starting.minQty, starting.getQty ?? 1);
  }

  const saving =
    starting.discountType === "percentage"
      ? `${starting.discountValue}%`
      : `$${starting.discountValue}`;
  return `Buy ${starting.minQty}, save ${saving}`;
}

export type StorefrontPreviewRow = {
  key: string;
  label: string;
  badge: string;
  ribbon?: string;
  unitPrice: string;
  unitPriceLabel: string;
  defaultSelected: boolean;
};

function formatPreviewMoney(
  amount: number,
  currencyCode: string,
  locale = "en-US",
) {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currencyCode,
    }).format(amount);
  } catch {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }
}

export type StorefrontPreviewOptions = {
  exampleAmount?: number;
  currencyCode?: string;
  locale?: string;
};

/** Admin mock of the product-page widget, using sample or live product pricing. */
export function storefrontPreviewModel(
  offer?: {
    offerType: string;
    title?: string;
    tiers: DiscountTier[];
  } | null,
  options: StorefrontPreviewOptions = {},
) {
  const exampleAmount =
    options.exampleAmount && options.exampleAmount > 0
      ? options.exampleAmount
      : PREVIEW_EXAMPLE_AMOUNT;
  const currencyCode = options.currencyCode?.trim() || "USD";
  const locale = options.locale?.trim() || "en-US";
  const source =
    offer?.tiers?.length
      ? offer
      : {
          offerType: OFFER_TYPE_QUANTITY_BREAK,
          title: DEFAULT_OFFER_TITLE,
          tiers: DEFAULT_QUANTITY_TIERS,
        };

  const rows: StorefrontPreviewRow[] = source.tiers.map((tier, index) => {
    const minQty = Math.max(1, Math.floor(Number(tier.minQty)) || 1);
    const getQty = Math.max(1, Math.floor(Number(tier.getQty)) || 1);
    const isBogo = isBogoOffer(source.offerType) || Number(tier.getQty) > 0;
    const cartQty = isBogo ? minQty + getQty : minQty;
    const unitAmount = isBogo
      ? exampleAmount * (1 - getQty / cartQty)
      : tier.discountType === "percentage"
        ? exampleAmount * (1 - tier.discountValue / 100)
        : Math.max(0, exampleAmount - tier.discountValue / minQty);
    const customLabel = tier.label?.trim() ?? "";
    const label = isBogo
      ? bogoLabel(minQty, getQty)
      : customLabel && !/^save\s/i.test(customLabel)
        ? customLabel
        : `Buy ${minQty}`;
    const unitPrice = formatPreviewMoney(unitAmount, currencyCode, locale);

    return {
      key: `${minQty}-${getQty}-${index}`,
      label,
      badge: isBogo
        ? "Free"
        : tier.discountType === "percentage"
          ? `Save ${tier.discountValue}%`
          : `Save $${tier.discountValue}`,
      ...(tier.badge?.trim() ? { ribbon: tier.badge.trim().slice(0, 40) } : {}),
      unitPrice,
      unitPriceLabel: `${unitPrice} each`,
      defaultSelected: isBogo && index === 0,
    };
  });

  return {
    title: isBogoOffer(source.offerType)
      ? source.title?.trim() || DEFAULT_BOGO_TITLE
      : DEFAULT_OFFER_TITLE,
    overlay: storefrontBadgeText(source),
    rows,
  };
}
