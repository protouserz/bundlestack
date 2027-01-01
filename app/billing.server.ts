import {
  PLAN_ANNUAL_PRICES,
  PLAN_LABELS,
  PLAN_PRICES,
  getPlanPrice,
  isPaidPlan,
  normalizeBillingPlan,
  SUPPORT_PLAN,
  type BillingPlan,
} from "./billing.plans";

export type { BillingPlan } from "./billing.plans";
export {
  PLAN_ANNUAL_PRICES,
  PLAN_FEATURES,
  PLAN_LABELS,
  PLAN_LIMITS,
  PLAN_ORDER,
  PLAN_PRICES,
  PLAN_RANK,
  PLAN_REVENUE_CAPS,
  PLAN_THRESHOLDS,
  PLAN_TRIAL_DAYS,
  SUPPORT_PLAN,
  formatPlanPrice,
  getPlanPrice,
  isBillingPlan,
  isPaidPlan,
  normalizeBillingPlan,
} from "./billing.plans";

export function getSuggestedPlanForRedemptions(
  _discountRedemptions: number,
): BillingPlan {
  void _discountRedemptions;
  return "free";
}

/** @deprecated Use getSuggestedPlanForRedemptions */
export const getPlanForRevenue = getSuggestedPlanForRedemptions;

export function getNextPlan(current: BillingPlan): BillingPlan | null {
  const normalized = normalizeBillingPlan(current);
  if (normalized === "free") return SUPPORT_PLAN;
  if (normalized === "pro") return "scale";
  return null;
}

export type BillingSummary = {
  plan: BillingPlan;
  planLabel: string;
  monthlyPrice: number;
  annualPrice: number;
  discountRedemptions: number;
  suggestedPlan: BillingPlan;
  suggestedPlanLabel: string;
  nextPlan: BillingPlan | null;
  nextPlanLabel: string | null;
  nextPlanPrice: number | null;
  redemptionsUntilSuggestedTier: number | null;
  progressToSuggestedTier: number;
  alertAtEightyPercent: boolean;
};

export function getBillingSummary(
  plan: BillingPlan,
  discountUses: number,
): BillingSummary {
  const normalized = normalizeBillingPlan(plan);
  const suggestedPlan = getSuggestedPlanForRedemptions(discountUses);
  const nextPlan = getNextPlan(normalized);
  const monthlyPrice = PLAN_PRICES[normalized];

  return {
    plan: normalized,
    planLabel: PLAN_LABELS[normalized],
    monthlyPrice,
    annualPrice: PLAN_ANNUAL_PRICES[normalized],
    discountRedemptions: discountUses,
    suggestedPlan,
    suggestedPlanLabel: PLAN_LABELS[suggestedPlan],
    nextPlan,
    nextPlanLabel: nextPlan ? PLAN_LABELS[nextPlan] : null,
    nextPlanPrice: nextPlan ? getPlanPrice(nextPlan, "monthly") : null,
    redemptionsUntilSuggestedTier: null,
    progressToSuggestedTier: 100,
    alertAtEightyPercent: false,
  };
}
