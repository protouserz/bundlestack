export type BillingPlan = "free" | "starter" | "scale" | "pro";

/** The paid plan merchants can subscribe to. Legacy scale/pro map here. */
export const SUPPORT_PLAN = "starter" as const satisfies BillingPlan;

/** Suggested monthly discount redemption counts (unused for gating). */
export const PLAN_THRESHOLDS: Record<BillingPlan, number> = {
  free: 0,
  starter: 0,
  scale: 0,
  pro: 0,
};

export const PLAN_PRICES: Record<BillingPlan, number> = {
  free: 0,
  starter: 2,
  scale: 2,
  pro: 2,
};

export const PLAN_LABELS: Record<BillingPlan, string> = {
  free: "Free",
  starter: "Pro",
  scale: "Pro",
  pro: "Pro",
};

export const PLAN_REVENUE_CAPS: Record<BillingPlan, string> = {
  free: "Core offers, performance reports, A/B testing, badges, subscriptions, gifts, and layouts",
  starter: "Email support and AI assistants (MCP)",
  scale: "Email support and AI assistants (MCP)",
  pro: "Email support and AI assistants (MCP)",
};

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
  starter: [
    "Everything in Free",
    "Connect AI assistants (MCP)",
    "Email customer support",
    "Help with offer setup questions",
  ],
  scale: [
    "Everything in Free",
    "Connect AI assistants (MCP)",
    "Email customer support",
    "Help with offer setup questions",
  ],
  pro: [
    "Everything in Free",
    "Connect AI assistants (MCP)",
    "Email customer support",
    "Help with offer setup questions",
  ],
};

/** Plans shown on the Billing page. */
export const PLAN_ORDER: BillingPlan[] = ["free", "starter"];

export function isPaidPlan(plan: string): boolean {
  return plan === "starter" || plan === "scale" || plan === "pro";
}

export function normalizeBillingPlan(plan: BillingPlan): BillingPlan {
  return isPaidPlan(plan) ? SUPPORT_PLAN : "free";
}

export function formatPlanPrice(plan: BillingPlan): string {
  const price = PLAN_PRICES[plan];
  return price === 0 ? "$0" : `$${price.toFixed(2)}`;
}
