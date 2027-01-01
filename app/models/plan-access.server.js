import { isPaidPlan } from "../billing.plans";
import { getShopBillingPlan, resolveCurrentBillingPlan } from "./bundle.server";

export async function resolveShopAccessPlan(shop, billing) {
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
export function planAllowsAovFeatures(plan) {
  return isPaidPlan(plan);
}

/** Announcement bar, cart drawer, pop-ups, sticky cart, custom CSS/HTML, rules. */
export function planAllowsStorefrontCustomization(plan) {
  return isPaidPlan(plan);
}

/** Checkout UI extension upsells and thank-you page offers. */
export function planAllowsCheckoutUpsell(plan) {
  return isPaidPlan(plan);
}

/** Funnel performance, recommendation attribution, optimization suggestions. */
export function planAllowsAdvancedAnalytics(plan) {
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
];

export function planAllowsProFeature(plan, feature) {
  return isPaidPlan(plan) && PRO_MARKETING_FEATURES.includes(feature);
}
