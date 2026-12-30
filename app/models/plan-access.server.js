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

export function planAllowsAovFeatures(plan) {
  return isPaidPlan(plan);
}
