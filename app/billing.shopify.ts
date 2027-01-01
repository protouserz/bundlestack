import { BillingInterval } from "@shopify/shopify-app-react-router/server";
import type { BillingConfigSubscriptionLineItemPlan } from "@shopify/shopify-api";
import {
  PLAN_ANNUAL_PRICES,
  PLAN_PRICES,
  type BillingPeriod,
  type BillingPlan,
  type PaidBillingPlan,
} from "./billing.plans";

export type { BillingPlan };

export const SHOPIFY_BILLING_PLANS = {
  PRO: "BundleStack Pro",
  PRO_ANNUAL: "BundleStack Pro Annual",
  SCALE: "BundleStack Scale",
  SCALE_ANNUAL: "BundleStack Scale Annual",
  // Legacy names stay readable so grandfathered subscriptions keep working.
  SUPPORT: "BundleStack Support",
  STARTER: "BundleStack Starter",
  GROWTH: "BundleStack Growth",
} as const;

export type ShopifyBillingPlanName =
  (typeof SHOPIFY_BILLING_PLANS)[keyof typeof SHOPIFY_BILLING_PLANS];

/** Default monthly Shopify plan for each paid tier. */
export const BILLING_PLAN_BY_TIER: Record<
  PaidBillingPlan,
  ShopifyBillingPlanName
> = {
  pro: SHOPIFY_BILLING_PLANS.PRO,
  scale: SHOPIFY_BILLING_PLANS.SCALE,
};

export const ALL_SHOPIFY_BILLING_PLANS: ShopifyBillingPlanName[] = [
  SHOPIFY_BILLING_PLANS.PRO,
  SHOPIFY_BILLING_PLANS.PRO_ANNUAL,
  SHOPIFY_BILLING_PLANS.SCALE,
  SHOPIFY_BILLING_PLANS.SCALE_ANNUAL,
  SHOPIFY_BILLING_PLANS.SUPPORT,
  SHOPIFY_BILLING_PLANS.STARTER,
  SHOPIFY_BILLING_PLANS.GROWTH,
];

export function getShopifyPlanForTier(
  plan: BillingPlan,
  period: BillingPeriod = "monthly",
): ShopifyBillingPlanName | null {
  if (plan === "free") return null;
  if (plan === "scale") {
    return period === "annual"
      ? SHOPIFY_BILLING_PLANS.SCALE_ANNUAL
      : SHOPIFY_BILLING_PLANS.SCALE;
  }
  return period === "annual"
    ? SHOPIFY_BILLING_PLANS.PRO_ANNUAL
    : SHOPIFY_BILLING_PLANS.PRO;
}

function subscriptionPlan(
  amount: number,
  interval: BillingInterval.Every30Days | BillingInterval.Annual,
): BillingConfigSubscriptionLineItemPlan {
  return {
    lineItems: [
      {
        amount,
        currencyCode: "USD" as const,
        interval,
      },
    ],
  };
}

export function shopifyBillingConfig(): Record<
  ShopifyBillingPlanName,
  BillingConfigSubscriptionLineItemPlan
> {
  return {
    [SHOPIFY_BILLING_PLANS.PRO]: subscriptionPlan(
      PLAN_PRICES.pro,
      BillingInterval.Every30Days,
    ),
    [SHOPIFY_BILLING_PLANS.PRO_ANNUAL]: subscriptionPlan(
      PLAN_ANNUAL_PRICES.pro,
      BillingInterval.Annual,
    ),
    [SHOPIFY_BILLING_PLANS.SCALE]: subscriptionPlan(
      PLAN_PRICES.scale,
      BillingInterval.Every30Days,
    ),
    [SHOPIFY_BILLING_PLANS.SCALE_ANNUAL]: subscriptionPlan(
      PLAN_ANNUAL_PRICES.scale,
      BillingInterval.Annual,
    ),
    // Grandfathered $2/mo plan for the merchant who subscribed before the
    // 2027 price change. Existing charges keep their approved amount.
    [SHOPIFY_BILLING_PLANS.SUPPORT]: subscriptionPlan(
      2,
      BillingInterval.Every30Days,
    ),
    // Legacy plan names kept so existing subscriptions can still be read.
    [SHOPIFY_BILLING_PLANS.STARTER]: subscriptionPlan(
      7.99,
      BillingInterval.Every30Days,
    ),
    [SHOPIFY_BILLING_PLANS.GROWTH]: subscriptionPlan(
      14.99,
      BillingInterval.Every30Days,
    ),
  };
}

export function isBillingTestMode(): boolean {
  if (process.env.NODE_ENV !== "production") {
    return process.env.SHOPIFY_BILLING_TEST !== "false";
  }
  return process.env.SHOPIFY_BILLING_TEST === "true";
}

const PLAN_TIER_BY_NAME: Record<string, BillingPlan> = {
  [SHOPIFY_BILLING_PLANS.PRO]: "pro",
  [SHOPIFY_BILLING_PLANS.PRO_ANNUAL]: "pro",
  [SHOPIFY_BILLING_PLANS.SCALE]: "scale",
  [SHOPIFY_BILLING_PLANS.SCALE_ANNUAL]: "scale",
  // Grandfathered $2 plan and legacy names map to the closest current tier.
  [SHOPIFY_BILLING_PLANS.SUPPORT]: "pro",
  [SHOPIFY_BILLING_PLANS.STARTER]: "pro",
  [SHOPIFY_BILLING_PLANS.GROWTH]: "scale",
};

const PLAN_ALIAS_TIERS: Record<string, BillingPlan> = {
  support: "pro",
  starter: "pro",
  pro: "pro",
  scale: "scale",
  growth: "scale",
};

const ANNUAL_PLAN_NAMES = new Set<string>([
  SHOPIFY_BILLING_PLANS.PRO_ANNUAL,
  SHOPIFY_BILLING_PLANS.SCALE_ANNUAL,
]);

const MONTHLY_PLAN_NAMES = new Set<string>([
  SHOPIFY_BILLING_PLANS.PRO,
  SHOPIFY_BILLING_PLANS.SCALE,
  SHOPIFY_BILLING_PLANS.SUPPORT,
  SHOPIFY_BILLING_PLANS.STARTER,
  SHOPIFY_BILLING_PLANS.GROWTH,
]);

export function getTierForShopifyPlan(planName: string): BillingPlan | null {
  const exact = PLAN_TIER_BY_NAME[planName];
  if (exact) return exact;

  // Exact aliases only — never substring match (e.g. "Promo" must not map).
  const normalized = planName.toLowerCase().trim();
  return PLAN_ALIAS_TIERS[normalized] ?? null;
}

export function getBillingPeriodForShopifyPlan(
  planName: string,
): BillingPeriod | null {
  if (ANNUAL_PLAN_NAMES.has(planName)) return "annual";
  if (MONTHLY_PLAN_NAMES.has(planName)) return "monthly";
  return null;
}

/** Prefer the highest active tier when more than one subscription exists. */
export function resolveTierForActiveSubscriptions(
  activeSubscriptionNames: string[],
): BillingPlan {
  let best: BillingPlan = "free";
  for (const name of activeSubscriptionNames) {
    const tier = getTierForShopifyPlan(name);
    if (!tier || tier === "free") continue;
    if (tier === "scale") return "scale";
    best = "pro";
  }
  return best;
}

/** Map Shopify App Pricing plan_handle values to app billing tiers. */
export function getTierForPlanHandle(planHandle: string): BillingPlan | null {
  const normalized = planHandle.toLowerCase().trim();
  if (normalized === "free") return "free";
  return getTierForShopifyPlan(planHandle);
}
