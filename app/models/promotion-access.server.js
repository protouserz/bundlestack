import { PROMOTION_TYPES } from "./promotion.types";
import {
  planAllowsAovFeatures,
  resolveShopAccessPlan,
} from "./plan-access.server";

/** Core offer types stay included on Free. */
export const FREE_PROMOTION_TYPES = [
  "bogo",
  "free_gift",
  "progressive_gifts",
  "fbt",
  "mix_match",
  "bundle_builder",
];
/** Advanced recommendation, add-on, and free shipping offers are Pro-only. */
export const PRO_PROMOTION_TYPES = [
  "ai_recommendation",
  "add_on",
  "free_shipping",
];

export function isProPromotionType(type) {
  return PRO_PROMOTION_TYPES.includes(type);
}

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
