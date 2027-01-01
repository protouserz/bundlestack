import type { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import type {
  AddOnConfig,
  AiRecommendationConfig,
  BogoConfig,
  BundleBuilderConfig,
  FbtConfig,
  FreeGiftConfig,
  FreeShippingConfig,
  MixMatchConfig,
  ProgressiveGiftsConfig,
  PromotionRecord,
  PromotionType,
} from "./promotion.types";
import {
  deleteShopifyDiscounts,
  functionVariablesValue,
  setDiscountFunctionMetafields,
} from "./discount.server";

type GraphqlResponse = {
  errors?: Array<{ message: string }>;
  data?: Record<string, unknown>;
};

const FUNCTION_HANDLE = "bundlestack-qb-discount";
const METAFIELD_NAMESPACE = "$app:bundlestack-qb-discount";
const METAFIELD_KEY = "function-configuration";
const FUNCTION_VARIABLES_KEY = "function-variables";

function assertGraphqlOk(json: GraphqlResponse, context: string) {
  if (json.errors?.length) {
    throw new Error(
      `${context}: ${json.errors.map((error) => error.message).join(", ")}`,
    );
  }
}

export function metafieldValueForPromotion(promotion: PromotionRecord): string {
  switch (promotion.promotionType) {
    case "bogo": {
      const config = promotion.config as BogoConfig;
      return JSON.stringify({
        type: "bogo",
        buyQuantity: config.buyQuantity,
        getQuantity: config.getQuantity,
        getDiscountType: config.getDiscountType,
        getDiscountValue: config.getDiscountValue,
        sameProduct: config.sameProduct,
        productIds: promotion.productIds,
        getProductIds: config.getProductIds ?? [],
      });
    }
    case "free_gift": {
      const config = promotion.config as FreeGiftConfig;
      return JSON.stringify({
        type: "free_gift",
        minSubtotal: config.minSubtotal,
        minQuantity: config.minQuantity,
        giftProductIds: config.giftProductIds ?? [],
        giftQuantity: config.giftQuantity,
        productIds: promotion.productIds,
      });
    }
    case "progressive_gifts": {
      const config = promotion.config as ProgressiveGiftsConfig;
      return JSON.stringify({
        type: "progressive_gifts",
        autoAdd: config.autoAdd !== false,
        milestones: (config.milestones ?? []).map((milestone, index) => ({
          threshold: Math.max(0, Number(milestone.threshold) || 0),
          giftProductId:
            milestone.giftProductId ??
            config.giftProductIds?.[milestone.giftIndex ?? index] ??
            "",
          giftQuantity: Math.max(
            1,
            Math.floor(Number(milestone.giftQuantity) || 1),
          ),
        })),
        giftProductIds:
          config.giftProductIds ??
          (config.milestones ?? [])
            .map((milestone) => milestone.giftProductId)
            .filter(Boolean),
        productIds: promotion.productIds,
      });
    }
    case "mix_match": {
      const config = promotion.config as MixMatchConfig;
      return JSON.stringify({
        type: "mix_match",
        minItems: config.minItems,
        discountType: config.discountType,
        discountValue: config.discountValue,
        productIds: promotion.productIds,
        collectionIds: promotion.collectionIds,
      });
    }
    case "bundle_builder": {
      const config = promotion.config as BundleBuilderConfig;
      const steps = (config.steps ?? []).map((step, index) => ({
        ...step,
        productIds:
          step.productIds?.length > 0
            ? step.productIds
            : index === 0
              ? promotion.productIds
              : step.productIds ?? [],
      }));
      return JSON.stringify({
        type: "bundle_builder",
        steps,
        discountType: config.discountType,
        discountValue: config.discountValue,
        minStepsCompleted: config.minStepsCompleted,
        productIds: promotion.productIds,
      });
    }
    case "fbt": {
      const config = promotion.config as FbtConfig;
      return JSON.stringify({
        type: "fbt",
        anchorProductIds:
          config.anchorProductIds?.length > 0
            ? config.anchorProductIds
            : promotion.productIds,
        recommendedProductIds: config.recommendedProductIds ?? [],
        discountType: config.discountType,
        discountValue: config.discountValue,
        requireAll: config.requireAll,
        productIds: promotion.productIds,
      });
    }
    case "ai_recommendation": {
      const config = promotion.config as AiRecommendationConfig;
      return JSON.stringify({
        type: "ai_recommendation",
        placement: config.placement,
        mode: config.mode,
        anchorProductIds:
          config.anchorProductIds?.length > 0
            ? config.anchorProductIds
            : promotion.productIds,
        recommendedProductIds: config.recommendedProductIds ?? [],
        discountType: config.discountType,
        discountValue: config.discountValue,
        requireAll: config.requireAll,
        maxRecommendations: config.maxRecommendations,
        productIds: promotion.productIds,
      });
    }
    case "add_on": {
      const config = promotion.config as AddOnConfig;
      return JSON.stringify({
        type: "add_on",
        addonType: config.addonType,
        headline: config.headline,
        discountType: config.discountType,
        discountValue: config.discountValue,
        productIds: promotion.productIds,
      });
    }
    case "free_shipping": {
      const config = promotion.config as FreeShippingConfig;
      return JSON.stringify({
        type: "free_shipping",
        minSubtotal: config.minSubtotal,
        minQuantity: config.minQuantity,
        headline: config.headline,
        productIds: promotion.productIds,
      });
    }
    default: {
      const exhaustive: never = promotion.promotionType;
      throw new Error(`Unsupported promotion type: ${exhaustive}`);
    }
  }
}

function validateActivePromotion(promotion: PromotionRecord) {
  switch (promotion.promotionType) {
    case "bogo":
      if (promotion.productIds.length === 0) {
        throw new Error("Select at least one product for an active BOGO offer");
      }
      break;
    case "free_gift": {
      const config = promotion.config as FreeGiftConfig;
      if ((config.giftProductIds ?? []).length === 0) {
        throw new Error("Select at least one gift product for an active free-gift offer");
      }
      break;
    }
    case "progressive_gifts": {
      const config = promotion.config as ProgressiveGiftsConfig;
      const milestones = config.milestones ?? [];
      if (milestones.length === 0) {
        throw new Error(
          "Add at least one gift milestone for an active progressive gifts offer",
        );
      }
      for (const [index, milestone] of milestones.entries()) {
        const giftId =
          milestone.giftProductId ??
          config.giftProductIds?.[milestone.giftIndex ?? index];
        if (!giftId) {
          throw new Error(
            `Milestone ${index + 1}: choose a gift product`,
          );
        }
        if (!(Number(milestone.threshold) > 0)) {
          throw new Error(
            `Milestone ${index + 1}: spend threshold must be greater than 0`,
          );
        }
      }
      break;
    }
    case "mix_match": {
      const config = promotion.config as MixMatchConfig;
      if (
        promotion.productIds.length === 0 &&
        promotion.collectionIds.length === 0 &&
        !config.allowCollections
      ) {
        throw new Error(
          "Select products or collections for an active mix & match offer",
        );
      }
      break;
    }
    case "bundle_builder": {
      const config = promotion.config as BundleBuilderConfig;
      if ((config.steps ?? []).length === 0) {
        throw new Error("Add at least one builder step for an active bundle builder");
      }
      break;
    }
    case "fbt": {
      const config = promotion.config as FbtConfig;
      const anchors =
        config.anchorProductIds?.length > 0
          ? config.anchorProductIds
          : promotion.productIds;
      if (anchors.length === 0) {
        throw new Error("Select at least one anchor product for an active FBT offer");
      }
      if ((config.recommendedProductIds ?? []).length === 0) {
        throw new Error(
          "Select at least one recommended product for an active FBT offer",
        );
      }
      break;
    }
    case "ai_recommendation": {
      const config = promotion.config as AiRecommendationConfig;
      if ((config.recommendedProductIds ?? []).length === 0) {
        throw new Error(
          "Select at least one recommended product for an active AI recommendation",
        );
      }
      break;
    }
    case "add_on": {
      if (promotion.productIds.length === 0) {
        throw new Error("Select the add-on product for an active add-on offer");
      }
      break;
    }
    case "free_shipping": {
      const config = promotion.config as FreeShippingConfig;
      if (
        !(Number(config.minSubtotal) > 0) &&
        !(Number(config.minQuantity) > 0)
      ) {
        throw new Error(
          "Set a minimum spend or minimum quantity for an active free shipping offer",
        );
      }
      break;
    }
    default: {
      const exhaustive: never = promotion.promotionType;
      throw new Error(`Unsupported promotion type: ${exhaustive}`);
    }
  }
}

function titleFor(promotion: PromotionRecord): string {
  const labels: Record<PromotionType, string> = {
    bogo: "BOGO",
    free_gift: "Gift",
    progressive_gifts: "Gifts+",
    mix_match: "Mix",
    bundle_builder: "Builder",
    fbt: "FBT",
    ai_recommendation: "AI Recs",
    add_on: "Add-on",
    free_shipping: "Shipping",
  };
  return `BundleStack ${labels[promotion.promotionType]} · ${promotion.id} · ${promotion.title}`.slice(
    0,
    255,
  );
}

async function createAppDiscount(
  admin: AdminApiContext,
  promotion: PromotionRecord,
): Promise<string> {
  const startsAt = new Date().toISOString();
  const isShippingOffer = promotion.promotionType === "free_shipping";

  const response = await admin.graphql(
    `#graphql
      mutation discountAutomaticAppCreate($automaticAppDiscount: DiscountAutomaticAppInput!) {
        discountAutomaticAppCreate(automaticAppDiscount: $automaticAppDiscount) {
          automaticAppDiscount {
            discountId
          }
          userErrors {
            field
            message
          }
        }
      }`,
    {
      variables: {
        automaticAppDiscount: {
          title: titleFor(promotion),
          functionHandle: FUNCTION_HANDLE,
          startsAt,
          discountClasses: [isShippingOffer ? "SHIPPING" : "PRODUCT"],
          combinesWith: {
            orderDiscounts: true,
            productDiscounts:
              promotion.promotionType !== "free_gift" && !isShippingOffer,
            shippingDiscounts: !isShippingOffer,
          },
          metafields: [
            {
              namespace: METAFIELD_NAMESPACE,
              key: METAFIELD_KEY,
              type: "json",
              value: metafieldValueForPromotion(promotion),
            },
            {
              namespace: METAFIELD_NAMESPACE,
              key: FUNCTION_VARIABLES_KEY,
              type: "json",
              value: functionVariablesValue(promotion.collectionIds ?? []),
            },
          ],
        },
      },
    },
  );

  const json = (await response.json()) as GraphqlResponse;
  assertGraphqlOk(json, "discountAutomaticAppCreate");

  const payload = json.data?.discountAutomaticAppCreate as
    | {
        automaticAppDiscount?: { discountId?: string };
        userErrors?: Array<{ message: string }>;
      }
    | undefined;

  const userErrors = payload?.userErrors ?? [];
  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(", "));
  }

  const discountId = payload?.automaticAppDiscount?.discountId;
  if (!discountId) {
    throw new Error("discountAutomaticAppCreate did not return a discount ID");
  }

  await setDiscountFunctionMetafields(
    admin,
    discountId,
    metafieldValueForPromotion(promotion),
    promotion.collectionIds ?? [],
  );

  return discountId;
}

/**
 * Sync promotions to Shopify Discount Function metafields.
 */
export async function applyPromotionDiscountSync(
  admin: AdminApiContext,
  promotion: PromotionRecord,
  existingDiscountIds: string[],
): Promise<string[]> {
  if (existingDiscountIds.length > 0) {
    await deleteShopifyDiscounts(admin, existingDiscountIds);
  }

  if (promotion.status !== "active") {
    return [];
  }

  validateActivePromotion(promotion);
  if (promotion.promotionType === "add_on") {
    const addon = promotion.config as AddOnConfig;
    if (!(Number(addon.discountValue) > 0)) {
      return [];
    }
  }
  const discountId = await createAppDiscount(admin, promotion);
  return [discountId];
}

/**
 * Remove the Shopify discounts owned by a promotion without recreating one.
 * Used when a promotion is deleted, including active promotions.
 */
export async function deletePromotionDiscounts(
  admin: AdminApiContext,
  promotion: Pick<PromotionRecord, "discountIds">,
): Promise<void> {
  if (promotion.discountIds.length > 0) {
    await deleteShopifyDiscounts(admin, promotion.discountIds);
  }
}

export async function cleanupAllShopPromotionDiscounts(
  admin: AdminApiContext,
  shop: string,
) {
  const { listPromotions } = await import("./promotion.server");
  const promotions = await listPromotions(shop);
  const ids = promotions.flatMap((promotion) => promotion.discountIds);
  await deleteShopifyDiscounts(admin, ids);
}
