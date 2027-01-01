import type { BillingPlan } from "../billing.plans";
import { PROMOTION_TYPES, type PromotionType } from "./promotion.types";
import {
  planAllowsAovFeatures,
  resolveShopAccessPlan,
} from "./plan-access.server";

type BillingCheck = {
  check: () => Promise<{
    appSubscriptions: Array<{ name: string; status: string }>;
  }>;
};

/** Core offer types stay included on Free. */
export const FREE_PROMOTION_TYPES: readonly PromotionType[] = [
  "bogo",
  "free_gift",
  "progressive_gifts",
  "fbt",
  "mix_match",
  "bundle_builder",
];

/** Advanced recommendation, add-on, and free shipping offers are Pro-only. */
export const PRO_PROMOTION_TYPES: readonly PromotionType[] = [
  "ai_recommendation",
  "add_on",
  "free_shipping",
];

export function isProPromotionType(type: PromotionType): boolean {
  return PRO_PROMOTION_TYPES.includes(type);
}

export function planIncludesPromotionType(
  plan: BillingPlan,
  type: PromotionType,
): boolean {
  if (FREE_PROMOTION_TYPES.includes(type)) {
    return true;
  }
  return planAllowsAovFeatures(plan);
}

export async function assertPromotionPlanAccess(
  shop: string,
  type: PromotionType,
  billing?: BillingCheck,
): Promise<{ allowed: boolean; plan: BillingPlan }> {
  const plan = await resolveShopAccessPlan(shop, billing);
  return {
    allowed: planIncludesPromotionType(plan, type),
    plan,
  };
}

export async function assertAnyPromotionPlanAccess(
  shop: string,
  billing?: BillingCheck,
): Promise<{
  allowed: boolean;
  plan: BillingPlan;
  coreAllowed: boolean;
  advancedAllowed: boolean;
}> {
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
