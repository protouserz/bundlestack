import { isPaidPlan, type BillingPlan } from "../billing.plans";
import { getShopBillingPlan, resolveCurrentBillingPlan } from "./bundle.server";

type BillingCheck = {
  check: () => Promise<{
    appSubscriptions: Array<{ name: string; status: string }>;
  }>;
};

export async function resolveShopAccessPlan(
  shop: string,
  billing?: BillingCheck,
): Promise<BillingPlan> {
  const storedPlan = await getShopBillingPlan(shop);

  if (!billing) {
    return storedPlan;
  }

  try {
    const billingCheck = await billing.check();
    const activeSubscriptionNames = billingCheck.appSubscriptions
      .filter((subscription) => subscription.status === "ACTIVE")
      .map((subscription) => subscription.name);

    return resolveCurrentBillingPlan({
      activeSubscriptionNames,
      storedPlan,
    });
  } catch {
    return storedPlan;
  }
}

/** Advanced AOV offers, recommendations, add-ons, and checkout upsells. */
export function planAllowsAovFeatures(plan: BillingPlan): boolean {
  return isPaidPlan(plan);
}

/** Announcement bar, cart drawer, pop-ups, sticky cart, custom CSS/HTML, rules. */
export function planAllowsStorefrontCustomization(plan: BillingPlan): boolean {
  return isPaidPlan(plan);
}

/** Checkout UI extension upsells and thank-you page offers. */
export function planAllowsCheckoutUpsell(plan: BillingPlan): boolean {
  return isPaidPlan(plan);
}

/** Funnel performance, recommendation attribution, optimization suggestions. */
export function planAllowsAdvancedAnalytics(plan: BillingPlan): boolean {
  return isPaidPlan(plan);
}

export const PRO_MARKETING_FEATURES = [
  "announcement bar",
  "cart drawer",
  "checkout upsell",
  "custom css",
  "custom html",
  "custom rules",
  "multi-currency",
  "multi-language",
  "pop-ups",
  "progress bar",
  "sticky cart",
  "ai recommendations",
  "product add-ons",
  "free shipping offers",
  "funnel performance",
  "recommendation performance",
  "optimization suggestions",
] as const;

export function planAllowsProFeature(
  plan: BillingPlan,
  feature: (typeof PRO_MARKETING_FEATURES)[number],
): boolean {
  return isPaidPlan(plan) && PRO_MARKETING_FEATURES.includes(feature);
}
