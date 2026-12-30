import { BillingInterval } from "@shopify/shopify-app-react-router/server";
import { PLAN_PRICES, SUPPORT_PLAN } from "./billing.plans";

export const SHOPIFY_BILLING_PLANS = {
  SUPPORT: "BundleStack Support",
  STARTER: "BundleStack Starter",
  SCALE: "BundleStack Growth",
  PRO: "BundleStack Pro",
};
export const BILLING_PLAN_BY_TIER = {
  starter: SHOPIFY_BILLING_PLANS.SUPPORT,
  scale: SHOPIFY_BILLING_PLANS.SUPPORT,
  pro: SHOPIFY_BILLING_PLANS.SUPPORT,
};
export const ALL_SHOPIFY_BILLING_PLANS = [
  SHOPIFY_BILLING_PLANS.SUPPORT,
  SHOPIFY_BILLING_PLANS.STARTER,
  SHOPIFY_BILLING_PLANS.SCALE,
  SHOPIFY_BILLING_PLANS.PRO,
];
const LEGACY_PLAN_AMOUNTS = {
  STARTER: 7.99,
  SCALE: 14.99,
  PRO: 29.99,
};

export function getShopifyPlanForTier(plan) {
  if (plan === "free") return null;

  return BILLING_PLAN_BY_TIER[plan];
}

function monthlyPlan(amount) {
  return {
    lineItems: [
      {
        amount,
        currencyCode: "USD",
        interval: BillingInterval.Every30Days,
      },
    ],
  };
}

export function shopifyBillingConfig() {
  return {
    [SHOPIFY_BILLING_PLANS.SUPPORT]: monthlyPlan(PLAN_PRICES[SUPPORT_PLAN]),
    // Keep legacy names so existing subscriptions can still be read/cancelled.
    [SHOPIFY_BILLING_PLANS.STARTER]: monthlyPlan(LEGACY_PLAN_AMOUNTS.STARTER),
    [SHOPIFY_BILLING_PLANS.SCALE]: monthlyPlan(LEGACY_PLAN_AMOUNTS.SCALE),
    [SHOPIFY_BILLING_PLANS.PRO]: monthlyPlan(LEGACY_PLAN_AMOUNTS.PRO),
  };
}

export function isBillingTestMode() {
  if (process.env.NODE_ENV !== "production") {
    return process.env.SHOPIFY_BILLING_TEST !== "false";
  }

  return process.env.SHOPIFY_BILLING_TEST === "true";
}

export function getTierForShopifyPlan(planName) {
  const knownPaid = new Set(Object.values(SHOPIFY_BILLING_PLANS));

  if (knownPaid.has(planName)) {
    return SUPPORT_PLAN;
  }

  // Exact aliases only — never substring match (e.g. "Promo" must not map).
  const normalized = planName.toLowerCase().trim();
  const aliases = new Set(["support", "starter", "growth", "scale", "pro"]);

  return aliases.has(normalized) ? SUPPORT_PLAN : null;
}

/** Map Shopify App Pricing plan_handle values to app billing tiers. */
export function getTierForPlanHandle(planHandle) {
  const normalized = planHandle.toLowerCase().trim();

  if (normalized === "free") return "free";
  const tier = getTierForShopifyPlan(planHandle);

  return tier ?? null;
}
