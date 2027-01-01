export const PROMOTION_TYPES = [
  "bogo",
  "free_gift",
  "progressive_gifts",
  "mix_match",
  "bundle_builder",
  "fbt",
  "ai_recommendation",
  "add_on",
  "free_shipping",
] as const;

export type PromotionType = (typeof PROMOTION_TYPES)[number];

export type PromotionStatus = "draft" | "active" | "paused";

export type DiscountValueType = "percentage" | "fixed" | "free";

export type BogoConfig = {
  buyQuantity: number;
  getQuantity: number;
  getDiscountType: DiscountValueType;
  getDiscountValue: number;
  sameProduct: boolean;
  getProductIds: string[];
  badge?: string;
};

export type FreeGiftConfig = {
  minSubtotal: number | null;
  minQuantity: number | null;
  giftProductIds: string[];
  giftQuantity: number;
  autoAdd: boolean;
  badge?: string;
};

export type ProgressiveGiftMilestone = {
  id: string;
  threshold: number;
  label?: string;
  giftProductId?: string;
  /** Index into ProgressiveGiftsConfig.giftProductIds (admin pairing). */
  giftIndex?: number;
  giftQuantity: number;
};

export type ProgressiveGiftsConfig = {
  milestones: ProgressiveGiftMilestone[];
  giftProductIds: string[];
  autoAdd: boolean;
  badge?: string;
};

export type MixMatchConfig = {
  minItems: number;
  discountType: Exclude<DiscountValueType, "free">;
  discountValue: number;
  allowCollections: boolean;
  badge?: string;
};

export type BundleBuilderStep = {
  id: string;
  title: string;
  minSelect: number;
  maxSelect: number;
  productIds: string[];
};

export type BundleBuilderConfig = {
  steps: BundleBuilderStep[];
  discountType: Exclude<DiscountValueType, "free">;
  discountValue: number;
  minStepsCompleted: number;
  badge?: string;
};

export type FbtConfig = {
  anchorProductIds: string[];
  recommendedProductIds: string[];
  discountType: Exclude<DiscountValueType, "free">;
  discountValue: number;
  requireAll: boolean;
  headline: string;
  badge?: string;
};

export type AiRecommendationMode = "complementary" | "fbt" | "trending";
export type RecommendationPlacement = "product" | "cart" | "checkout";

export type AiRecommendationConfig = {
  headline: string;
  placement: RecommendationPlacement;
  mode: AiRecommendationMode;
  anchorProductIds: string[];
  recommendedProductIds: string[];
  discountType: Exclude<DiscountValueType, "free">;
  discountValue: number;
  requireAll: boolean;
  maxRecommendations: number;
  badge?: string;
};

export type AddOnType =
  | "gift_wrap"
  | "priority_processing"
  | "shipping_protection"
  | "warranty"
  | "subscription_upgrade";

export type AddOnConfig = {
  addonType: AddOnType;
  headline: string;
  description: string;
  discountType: Exclude<DiscountValueType, "free">;
  discountValue: number;
  badge?: string;
};

export type FreeShippingConfig = {
  minSubtotal: number | null;
  minQuantity: number | null;
  headline: string;
  badge?: string;
};

export type PromotionConfigMap = {
  bogo: BogoConfig;
  free_gift: FreeGiftConfig;
  progressive_gifts: ProgressiveGiftsConfig;
  mix_match: MixMatchConfig;
  bundle_builder: BundleBuilderConfig;
  fbt: FbtConfig;
  ai_recommendation: AiRecommendationConfig;
  add_on: AddOnConfig;
  free_shipping: FreeShippingConfig;
};

export type PromotionRecord = {
  id: string;
  shop: string;
  title: string;
  promotionType: PromotionType;
  status: string;
  config: PromotionConfigMap[PromotionType];
  productIds: string[];
  collectionIds: string[];
  discountIds: string[];
  discountUses: number;
  revenueGenerated: number;
  createdAt: Date | string;
  updatedAt: Date | string;
};

export const PROMOTION_TYPE_META: Record<
  PromotionType,
  { label: string; shortLabel: string; description: string; href: string }
> = {
  bogo: {
    label: "BOGO",
    shortLabel: "BOGO",
    description: "Buy X get Y free or discounted — classic volume upsell.",
    href: "/app/promotions/bogo",
  },
  free_gift: {
    label: "Free gifts",
    shortLabel: "Gifts",
    description: "Reward carts that hit a spend or quantity threshold with a free product.",
    href: "/app/promotions/free-gifts",
  },
  progressive_gifts: {
    label: "Progressive gifts",
    shortLabel: "Gifts+",
    description:
      "Unlock free gifts as cart value climbs through multiple spend milestones.",
    href: "/app/promotions/progressive-gifts",
  },
  mix_match: {
    label: "Mix & match",
    shortLabel: "Mix",
    description: "After Buy 2 or more, shoppers pick each piece from the selected products or collections.",
    href: "/app/promotions/mix-match",
  },
  bundle_builder: {
    label: "Bundle builder",
    shortLabel: "Builder",
    description: "Guided multi-step kits (pick base, add-ons, extras) with a bundle price.",
    href: "/app/promotions/builders",
  },
  fbt: {
    label: "Frequently bought together",
    shortLabel: "FBT",
    description: "Upsells that discount complementary items on the product page and in the cart.",
    href: "/app/promotions/fbt",
  },
  ai_recommendation: {
    label: "AI recommendations",
    shortLabel: "AI recs",
    description:
      "Smart product recommendations that suggest complementary items on product, cart, and checkout surfaces with an optional bundle discount.",
    href: "/app/promotions/ai-recommendations",
  },
  add_on: {
    label: "Product add-ons",
    shortLabel: "Add-ons",
    description:
      "One-click add-ons like gift wrap, priority processing, shipping protection, warranties, and subscription upgrades.",
    href: "/app/promotions/add-ons",
  },
  free_shipping: {
    label: "Free shipping",
    shortLabel: "Shipping",
    description:
      "Unlock free shipping when the cart reaches a spend or quantity threshold.",
    href: "/app/promotions/free-shipping",
  },
};

export function defaultConfigForType(type: PromotionType): PromotionConfigMap[PromotionType] {
  switch (type) {
    case "bogo":
      return {
        buyQuantity: 1,
        getQuantity: 1,
        getDiscountType: "free",
        getDiscountValue: 100,
        sameProduct: true,
        getProductIds: [],
      };
    case "free_gift":
      return {
        minSubtotal: 50,
        minQuantity: null,
        giftProductIds: [],
        giftQuantity: 1,
        autoAdd: false,
      };
    case "progressive_gifts":
      return {
        milestones: [
          {
            id: "milestone-1",
            threshold: 50,
            label: "Free gift unlocked",
            giftIndex: 0,
            giftQuantity: 1,
          },
          {
            id: "milestone-2",
            threshold: 100,
            label: "Free gift unlocked",
            giftIndex: 1,
            giftQuantity: 1,
          },
        ],
        giftProductIds: [],
        autoAdd: true,
      };
    case "mix_match":
      return {
        minItems: 3,
        discountType: "percentage",
        discountValue: 15,
        allowCollections: true,
      };
    case "bundle_builder":
      return {
        steps: [
          {
            id: "step-1",
            title: "Choose your base",
            minSelect: 1,
            maxSelect: 1,
            productIds: [],
          },
          {
            id: "step-2",
            title: "Add extras",
            minSelect: 1,
            maxSelect: 3,
            productIds: [],
          },
        ],
        discountType: "percentage",
        discountValue: 10,
        minStepsCompleted: 2,
      };
    case "fbt":
      return {
        anchorProductIds: [],
        recommendedProductIds: [],
        discountType: "percentage",
        discountValue: 10,
        requireAll: true,
        headline: "Frequently bought together",
      };
    case "ai_recommendation":
      return {
        headline: "Recommended for you",
        placement: "product",
        mode: "complementary",
        anchorProductIds: [],
        recommendedProductIds: [],
        discountType: "percentage",
        discountValue: 10,
        requireAll: false,
        maxRecommendations: 4,
      };
    case "add_on":
      return {
        addonType: "gift_wrap",
        headline: "Gift wrap",
        description: "Add gift wrapping at checkout.",
        discountType: "percentage",
        discountValue: 0,
      };
    case "free_shipping":
      return {
        minSubtotal: 50,
        minQuantity: null,
        headline: "Free shipping unlocked",
      };
  }
}

function formatDiscountOff(type: string, value: number): string {
  return type === "percentage" ? `${value}% off` : `$${value} off`;
}

export function summarizePromotionConfig(
  type: PromotionType,
  config: PromotionConfigMap[PromotionType],
): string {
  switch (type) {
    case "bogo": {
      const c = config as BogoConfig;
      const deal =
        c.getDiscountType === "free"
          ? "free"
          : c.getDiscountType === "percentage"
            ? `${c.getDiscountValue}% off`
            : `$${c.getDiscountValue} off`;
      return `Buy ${c.buyQuantity}, get ${c.getQuantity} ${deal}`;
    }
    case "free_gift": {
      const c = config as FreeGiftConfig;
      if (c.minSubtotal != null) return `Free gift over $${c.minSubtotal}`;
      if (c.minQuantity != null) return `Free gift at ${c.minQuantity}+ items`;
      return "Free gift offer";
    }
    case "progressive_gifts": {
      const c = config as ProgressiveGiftsConfig;
      const thresholds = (c.milestones ?? [])
        .map((milestone) => Number(milestone.threshold) || 0)
        .filter((value) => value > 0);
      const count = c.milestones?.length ?? 0;
      if (count === 0) return "Progressive gifts";
      const top = thresholds.length > 0 ? Math.max(...thresholds) : 0;
      return top > 0
        ? `${count} gift milestone${count === 1 ? "" : "s"} · up to $${top}`
        : `${count} gift milestone${count === 1 ? "" : "s"}`;
    }
    case "mix_match": {
      const c = config as MixMatchConfig;
      return `Any ${c.minItems}+ · ${formatDiscountOff(c.discountType, c.discountValue)}`;
    }
    case "bundle_builder": {
      const c = config as BundleBuilderConfig;
      return `${c.steps.length} steps · ${formatDiscountOff(c.discountType, c.discountValue)}`;
    }
    case "fbt": {
      const c = config as FbtConfig;
      return `${c.recommendedProductIds.length} upsell(s) · ${formatDiscountOff(c.discountType, c.discountValue)}`;
    }
    case "ai_recommendation": {
      const c = config as AiRecommendationConfig;
      return `${(c.recommendedProductIds ?? []).length} recommendation(s) · ${c.placement}${c.discountValue > 0 ? ` · ${formatDiscountOff(c.discountType, c.discountValue)}` : ""}`;
    }
    case "add_on": {
      const c = config as AddOnConfig;
      const label = c.addonType.replace(/_/g, " ");
      return `${label}${c.discountValue > 0 ? ` · ${formatDiscountOff(c.discountType, c.discountValue)}` : ""}`;
    }
    case "free_shipping": {
      const c = config as FreeShippingConfig;
      if (c.minSubtotal != null && c.minSubtotal > 0) {
        return `Free shipping over $${c.minSubtotal}`;
      }
      if (c.minQuantity != null && c.minQuantity > 0) {
        return `Free shipping at ${c.minQuantity}+ items`;
      }
      return "Free shipping offer";
    }
  }
}
