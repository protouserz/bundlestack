import type { BillingPlan } from "../billing.plans";
import { resolveShopAccessPlan } from "./plan-access.server";

type BillingCheck = {
  check: () => Promise<{
    appSubscriptions: Array<{ name: string; status: string }>;
  }>;
};

/** Discount codes are included on Free and Pro. */
export async function assertCouponsPlanAccess(
  shop: string,
  billing?: BillingCheck,
): Promise<{ allowed: boolean; plan: BillingPlan }> {
  const plan = await resolveShopAccessPlan(shop, billing);
  return {
    allowed: true,
    plan,
  };
}
