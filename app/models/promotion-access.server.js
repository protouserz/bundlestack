import { PROMOTION_TYPES } from "./promotion.types";
import {
  planAllowsAovFeatures,
  resolveShopAccessPlan,
} from "./plan-access.server";

/** All promotion types, including bundle builders, stay on Free. */
export const FREE_PROMOTION_TYPES = [
  "bogo",
  "free_gift",
  "progressive_gifts",
  "fbt",
  "mix_match",
  "bundle_builder",
];

/** Every promotion type is included on Free; Pro adds email support. */
export function planIncludesPromotionType(plan, type) {
  if (FREE_PROMOTION_TYPES.includes(type)) {
    return true;
  }

  return planAllowsAovFeatures(plan);
}

export async function assertPromotionPlanAccess(shop, type, billing) {
  const plan = await resolveShopAccessPlan(shop, billing);

  return {
    allowed: planIncludesPromotionType(plan, type),
    plan,
  };
}

export async function assertAnyPromotionPlanAccess(shop, billing) {
  const plan = await resolveShopAccessPlan(shop, billing);
  const allowed = PROMOTION_TYPES.some((type) =>
    planIncludesPromotionType(plan, type),
  );
  const advancedAllowed = planAllowsAovFeatures(plan);

  return {
    allowed,
    plan,
    coreAllowed: allowed,
    advancedAllowed,
  };
}
