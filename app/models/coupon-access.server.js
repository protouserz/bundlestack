import { resolveShopAccessPlan } from "./plan-access.server";

/** Discount codes are included on Free and Pro. */
export async function assertCouponsPlanAccess(shop, billing) {
  const plan = await resolveShopAccessPlan(shop, billing);

  return {
    allowed: true,
    plan,
  };
}
