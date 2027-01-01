import type { PromotionType } from "./promotion.types";
import { PROMOTION_TYPE_META } from "./promotion.types";

const SLUG_TO_TYPE: Record<string, PromotionType> = {
  bogo: "bogo",
  "free-gifts": "free_gift",
  "progressive-gifts": "progressive_gifts",
  "mix-match": "mix_match",
  builders: "bundle_builder",
  fbt: "fbt",
  "ai-recommendations": "ai_recommendation",
  "add-ons": "add_on",
  "free-shipping": "free_shipping",
};

const TYPE_TO_SLUG: Record<PromotionType, string> = {
  bogo: "bogo",
  free_gift: "free-gifts",
  progressive_gifts: "progressive-gifts",
  mix_match: "mix-match",
  bundle_builder: "builders",
  fbt: "fbt",
  ai_recommendation: "ai-recommendations",
  add_on: "add-ons",
  free_shipping: "free-shipping",
};

export function promotionTypeFromSlug(slug: string | undefined): PromotionType | null {
  if (!slug) return null;
  return SLUG_TO_TYPE[slug] ?? null;
}

export function promotionSlugFromType(type: PromotionType): string {
  return TYPE_TO_SLUG[type];
}

export function promotionListPath(type: PromotionType): string {
  return PROMOTION_TYPE_META[type].href;
}

export function promotionNewPath(type: PromotionType): string {
  return `${PROMOTION_TYPE_META[type].href}/new`;
}

export function promotionEditPath(type: PromotionType, id: string): string {
  return `${PROMOTION_TYPE_META[type].href}/${id}`;
}
