export type BillingPlan = "free" | "pro" | "scale";
export type PaidBillingPlan = Exclude<BillingPlan, "free">;
export type BillingPeriod = "monthly" | "annual";

export const PRO_PLAN = "pro" as const satisfies BillingPlan;
export const SCALE_PLAN = "scale" as const satisfies BillingPlan;

/** Entry paid plan. Legacy alias kept for older imports. */
export const SUPPORT_PLAN = PRO_PLAN;

/** Suggested monthly discount redemption counts (unused for gating). */
export const PLAN_THRESHOLDS: Record<BillingPlan, number> = {
  free: 0,
  pro: 0,
  scale: 0,
};

export const PLAN_ORDER: BillingPlan[] = ["free", PRO_PLAN, SCALE_PLAN];

export const PLAN_RANK: Record<BillingPlan, number> = {
  free: 0,
  pro: 1,
  scale: 2,
};

/** Free trial length for new paid subscriptions. */
export const PLAN_TRIAL_DAYS = 14;

export const PLAN_PRICES: Record<BillingPlan, number> = {
  free: 0,
  pro: 4.99,
  scale: 14.99,
};

/** Annual price equals 10x monthly (2 months free). */
export const PLAN_ANNUAL_PRICES: Record<BillingPlan, number> = {
  free: 0,
  pro: 49,
  scale: 149,
};

export const PLAN_LABELS: Record<BillingPlan, string> = {
  free: "Free",
  pro: "Pro",
  scale: "Scale",
};

export type PlanLimits = {
  storefrontViewsPerMonth: number | null;
  mcpCallsPerMonth: number | null;
  analyticsDays: number;
};

export const PLAN_LIMITS: Record<BillingPlan, PlanLimits> = {
  free: {
    storefrontViewsPerMonth: null,
    mcpCallsPerMonth: 0,
    analyticsDays: 30,
  },
  pro: {
    storefrontViewsPerMonth: 100_000,
    mcpCallsPerMonth: 5_000,
    analyticsDays: 90,
  },
  scale: {
    storefrontViewsPerMonth: 500_000,
    mcpCallsPerMonth: 25_000,
    analyticsDays: 365,
  },
};

export const PLAN_REVENUE_CAPS: Record<BillingPlan, string> = {
  free: "Core offers, performance reports, A/B testing, badges, subscriptions, gifts, and layouts",
  pro: "Everything in Free plus advanced storefront customization, checkout upsells, AI recommendations, add-ons, free shipping, advanced analytics, email support, and AI assistants (MCP) — up to 100k storefront views & 5k MCP calls per month",
  scale: "Everything in Pro with higher limits — up to 500k storefront views & 25k MCP calls per month, 365-day analytics, and priority email support",
};

// Pro plan capabilities shown on the billing page and enforced in app routes.
export const PRO_FEATURE_LIST = [
  "Cart drawer upsells, sticky cart, and custom rules",
  "Announcement bar with progress bars and pop-ups",
  "Custom CSS and custom HTML injection",
  "Checkout and thank-you page upsells",
  "Multi-currency and multi-language storefront content",
  "AI product recommendations and product add-ons",
  "Free shipping offers and tiered/volume offer types",
  "Funnel performance, recommendation attribution, and optimization suggestions",
] as const;

export const PLAN_FEATURES: Record<BillingPlan, string[]> = {
  free: [
    "Unlimited quantity-break, BOGO, and free gift offers",
    "Upsells on product pages and in the cart",
    "Mix & match with a product-page piece picker",
    "Bundle builders",
    "Ribbon badges, Subscribe & Save, and progressive free gifts",
    "Row, wrap, and stacked layouts with custom brand colors",
    "Performance reports and A/B testing",
    "Checkout discount codes (coupons)",
    "Product-page theme widget and photo tags",
    "Automatic Shopify discount sync and scheduling",
    "Product picker — no manual IDs",
    "Store health monitor",
  ],
  pro: [
    "Everything in Free",
    "Connect AI assistants (MCP)",
    "Email customer support",
    "Help with offer setup questions",
    ...PRO_FEATURE_LIST,
    "Up to 100k storefront views & 5k MCP calls per month",
  ],
  scale: [
    "Everything in Pro",
    "Up to 500k storefront views & 25k MCP calls per month",
    "365-day analytics history",
    "Priority email support (24h response)",
    "For high-volume and multi-store merchants",
  ],
};

export function isPaidPlan(plan: string): boolean {
  // "starter" is the pre-2027 stored value for Pro — normalize on read.
  return plan === "pro" || plan === "scale" || plan === "starter";
}

/** Normalize stored or legacy plan values to a canonical tier. */
export function normalizeBillingPlan(plan: string): BillingPlan {
  if (plan === "free" || plan === "pro" || plan === "scale") return plan;
  if (plan === "starter") return "pro";
  return "free";
}

export function isBillingPlan(value: string): value is BillingPlan {
  return value === "free" || value === "pro" || value === "scale";
}

export function getPlanPrice(
  plan: BillingPlan,
  period: BillingPeriod = "monthly",
): number {
  return period === "annual"
    ? PLAN_ANNUAL_PRICES[plan]
    : PLAN_PRICES[plan];
}

export function formatPlanPrice(
  plan: BillingPlan,
  period: BillingPeriod = "monthly",
): string {
  const price = getPlanPrice(plan, period);
  if (price === 0) return "$0";
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}
