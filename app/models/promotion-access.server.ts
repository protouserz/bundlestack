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

/** All promotion types, including bundle builders, stay on Free. */
export const FREE_PROMOTION_TYPES: readonly PromotionType[] = [
  "bogo",
  "free_gift",
  "progressive_gifts",
  "fbt",
  "mix_match",
  "bundle_builder",
];

/** Every promotion type is included on Free; Pro adds email support. */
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
