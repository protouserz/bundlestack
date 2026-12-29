import {
  DEFAULT_BOGO_TIERS,
  DEFAULT_QUANTITY_TIERS,
  OFFER_TYPE_BOGO,
  OFFER_TYPE_QUANTITY_BREAK,
  type BundleOfferInput,
  type DiscountTier,
} from "../models/offer";
import {
  defaultConfigForType,
  type BundleBuilderConfig,
  type FbtConfig,
  type FreeGiftConfig,
  type MixMatchConfig,
  type PromotionConfigMap,
  type PromotionType,
} from "../models/promotion.types";
import type { PromotionInput } from "../models/promotion.server";
import type { CouponInput } from "../models/coupon.server";

const PRODUCT_GID = /^gid:\/\/shopify\/Product\/\d+$/;
const COLLECTION_GID = /^gid:\/\/shopify\/Collection\/\d+$/;

export function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

export function asBoolean(value: unknown): boolean {
  return value === true || value === "true" || value === 1;
}

export function requireConfirm(args: Record<string, unknown>) {
  if (!asBoolean(args.confirm)) {
    return {
      needsConfirm: true as const,
      message:
        "This change can update live Shopify discounts. Call the same tool again with confirm: true after the merchant agrees.",
    };
  }
  return null;
}

function toGid(kind: "Product" | "Collection", raw: string): string {
  const value = raw.trim();
  if (/^\d+$/.test(value)) {
    return `gid://shopify/${kind}/${value}`;
  }
  return value;
}

export function parseIdList(
  value: unknown,
  kind: "Product" | "Collection",
): string[] {
  const raw = Array.isArray(value)
    ? value.map((item) => String(item))
    : typeof value === "string"
      ? value.split(/[\n,]/)
      : [];
  const ids = raw.map((item) => toGid(kind, item)).filter(Boolean);
  const pattern = kind === "Product" ? PRODUCT_GID : COLLECTION_GID;
  for (const id of ids) {
    if (!pattern.test(id)) {
      throw new Error(
        `Invalid ${kind.toLowerCase()} ID "${id}". Use a Shopify GID or numeric ID.`,
      );
    }
  }
  return ids;
}

function parseStatus(value: unknown, fallback = "draft"): string {
  const status = asString(value, fallback) || fallback;
  if (!["draft", "active", "paused"].includes(status)) {
    throw new Error("Status must be draft, active, or paused");
  }
  return status;
}

function parseTiers(value: unknown, fallback: DiscountTier[]): DiscountTier[] {
  if (value === undefined) {
    return fallback;
  }
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error("At least one quantity tier is required");
  }
  return value.map((tier, index) => {
    const row = asRecord(tier);
    const minQty = Number(row.minQty);
    const discountValue = Number(row.discountValue);
    const discountType = row.discountType === "fixed" ? "fixed" : "percentage";
    if (!Number.isInteger(minQty) || minQty < 1) {
      throw new Error(`Tier ${index + 1} needs a whole-number minQty`);
    }
    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      throw new Error(`Tier ${index + 1} needs a discountValue greater than 0`);
    }
    if (discountType === "percentage" && discountValue > 100) {
      throw new Error(`Tier ${index + 1} percentage cannot exceed 100`);
    }
    return {
      minQty,
      discountType,
      discountValue,
      ...(typeof row.label === "string" ? { label: row.label } : {}),
      ...(row.getQty !== undefined ? { getQty: Number(row.getQty) } : {}),
    };
  });
}

export function parseQuantityOfferInput(
  args: Record<string, unknown>,
): BundleOfferInput {
  const title = asString(args.title);
  if (!title) {
    throw new Error("Title is required");
  }
  const productIds = parseIdList(args.productIds, "Product");
  const collectionIds = parseIdList(args.collectionIds, "Collection");
  const allProducts = asBoolean(args.allProducts);
  if (!allProducts && productIds.length === 0 && collectionIds.length === 0) {
    throw new Error("Provide productIds, collectionIds, or allProducts: true");
  }
  if (collectionIds.length > 100) {
    throw new Error("Select at most 100 collections");
  }
  return {
    title,
    offerType: OFFER_TYPE_QUANTITY_BREAK,
    status: parseStatus(args.status),
    productIds: allProducts || collectionIds.length > 0 ? [] : productIds,
    collectionIds: allProducts ? [] : collectionIds,
    tiers: parseTiers(args.tiers, DEFAULT_QUANTITY_TIERS),
  };
}

export function parseBogoOfferInput(
  args: Record<string, unknown>,
): BundleOfferInput {
  const title = asString(args.title) || "Buy 1 get 1 free";
  const productIds = parseIdList(args.productIds, "Product");
  const collectionIds = parseIdList(args.collectionIds, "Collection");
  const allProducts = asBoolean(args.allProducts);
  if (!allProducts && productIds.length === 0 && collectionIds.length === 0) {
    throw new Error("Provide productIds, collectionIds, or allProducts: true");
  }
  const buyQty = Number(args.buyQuantity ?? 1);
  const getQty = Number(args.getQuantity ?? 1);
  if (!Number.isInteger(buyQty) || buyQty < 1 || buyQty > 10) {
    throw new Error("buyQuantity must be a whole number from 1 to 10");
  }
  if (!Number.isInteger(getQty) || getQty < 1 || getQty > 10) {
    throw new Error("getQuantity must be a whole number from 1 to 10");
  }
  return {
    title,
    offerType: OFFER_TYPE_BOGO,
    status: parseStatus(args.status),
    productIds: allProducts || collectionIds.length > 0 ? [] : productIds,
    collectionIds: allProducts ? [] : collectionIds,
    tiers: [
      {
        minQty: buyQty,
        getQty,
        discountType: "percentage",
        discountValue: 100,
        label: `Buy ${buyQty} get ${getQty} free`,
      },
    ],
  };
}

export function parseOfferUpdateInput(
  args: Record<string, unknown>,
): Partial<BundleOfferInput> {
  const input: Partial<BundleOfferInput> = {};
  if (args.title !== undefined) {
    const title = asString(args.title);
    if (!title) throw new Error("Title is required");
    input.title = title;
  }
  if (args.status !== undefined) {
    input.status = parseStatus(args.status);
  }
  if (args.productIds !== undefined || args.allProducts !== undefined) {
    const allProducts = asBoolean(args.allProducts);
    input.productIds = allProducts
      ? []
      : parseIdList(args.productIds, "Product");
  }
  if (args.collectionIds !== undefined) {
    input.collectionIds = parseIdList(args.collectionIds, "Collection");
  }
  if (args.tiers !== undefined) {
    input.tiers = parseTiers(args.tiers, DEFAULT_BOGO_TIERS);
  }
  return input;
}

export function parseMixMatchInput(
  args: Record<string, unknown>,
): PromotionInput {
  const title = asString(args.title);
  if (!title) {
    throw new Error("Title is required");
  }
  const targeting = asString(args.targeting, "products") || "products";
  const config: MixMatchConfig = {
    ...defaultConfigForType("mix_match"),
    minItems: Number(args.minItems ?? 2),
    discountType: args.discountType === "fixed" ? "fixed" : "percentage",
    discountValue: Number(args.discountValue ?? 10),
    allowCollections: targeting !== "products",
  };
  if (!Number.isInteger(config.minItems) || config.minItems < 2) {
    throw new Error("minItems must be a whole number of 2 or more");
  }
  if (!Number.isFinite(config.discountValue) || config.discountValue <= 0) {
    throw new Error("discountValue must be greater than 0");
  }

  let productIds: string[] = [];
  let collectionIds: string[] = [];
  if (targeting === "any") {
    productIds = [];
    collectionIds = [];
  } else if (targeting === "collections") {
    collectionIds = parseIdList(args.collectionIds, "Collection");
    if (collectionIds.length === 0) {
      throw new Error("Select at least one collection");
    }
  } else {
    productIds = parseIdList(args.productIds, "Product");
    if (productIds.length === 0) {
      throw new Error("Select at least one product");
    }
  }

  return {
    title,
    promotionType: "mix_match",
    status: parseStatus(args.status),
    config,
    productIds,
    collectionIds,
  };
}

export function parsePromotionCreateInput(
  args: Record<string, unknown>,
  promotionType: PromotionType,
): PromotionInput {
  const title = asString(args.title);
  if (!title) {
    throw new Error("Title is required");
  }
  const productIds = parseIdList(args.productIds, "Product");
  const collectionIds = parseIdList(args.collectionIds, "Collection");
  const base = defaultConfigForType(promotionType);
  let config: PromotionConfigMap[PromotionType] = base;

  if (promotionType === "bogo") {
    config = {
      ...defaultConfigForType("bogo"),
      buyQuantity: Number(args.buyQuantity ?? 1),
      getQuantity: Number(args.getQuantity ?? 1),
      getDiscountType:
        args.getDiscountType === "percentage" ||
        args.getDiscountType === "fixed"
          ? args.getDiscountType
          : "free",
      getDiscountValue: Number(args.getDiscountValue ?? 100),
      sameProduct: args.sameProduct !== false,
      getProductIds: parseIdList(args.getProductIds, "Product"),
    };
  } else if (promotionType === "free_gift") {
    const gift: FreeGiftConfig = {
      ...defaultConfigForType("free_gift"),
      minSubtotal:
        args.minSubtotal === undefined || args.minSubtotal === null
          ? null
          : Number(args.minSubtotal),
      minQuantity:
        args.minQuantity === undefined || args.minQuantity === null
          ? null
          : Number(args.minQuantity),
      giftProductIds: parseIdList(args.giftProductIds, "Product"),
      giftQuantity: Number(args.giftQuantity ?? 1),
      autoAdd: asBoolean(args.autoAdd),
    };
    if (gift.giftProductIds.length === 0) {
      throw new Error("giftProductIds is required");
    }
    config = gift;
  } else if (promotionType === "fbt") {
    const fbt: FbtConfig = {
      ...defaultConfigForType("fbt"),
      anchorProductIds: productIds,
      recommendedProductIds: parseIdList(args.recommendedProductIds, "Product"),
      discountType: args.discountType === "fixed" ? "fixed" : "percentage",
      discountValue: Number(args.discountValue ?? 10),
      requireAll: args.requireAll !== false,
      headline: asString(args.headline) || "Frequently bought together",
    };
    if (fbt.recommendedProductIds.length === 0) {
      throw new Error("recommendedProductIds is required");
    }
    config = fbt;
  } else if (promotionType === "bundle_builder") {
    const steps = Array.isArray(args.steps) ? args.steps : [];
    if (steps.length < 2) {
      throw new Error("Bundle builders need at least two steps");
    }
    const builder: BundleBuilderConfig = {
      ...defaultConfigForType("bundle_builder"),
      discountType: args.discountType === "fixed" ? "fixed" : "percentage",
      discountValue: Number(args.discountValue ?? 10),
      minStepsCompleted: Number(args.minStepsCompleted ?? steps.length),
      steps: steps.map((step, index) => {
        const row = asRecord(step);
        return {
          id: asString(row.id) || `step-${index + 1}`,
          title: asString(row.title) || `Step ${index + 1}`,
          minSelect: Number(row.minSelect ?? 1),
          maxSelect: Number(row.maxSelect ?? 1),
          productIds: parseIdList(row.productIds, "Product"),
        };
      }),
    };
    config = builder;
  } else if (promotionType === "mix_match") {
    return parseMixMatchInput(args);
  }

  return {
    title,
    promotionType,
    status: parseStatus(args.status),
    config,
    productIds,
    collectionIds,
  };
}

export function parseCouponInput(args: Record<string, unknown>): CouponInput {
  const title = asString(args.title);
  const code = asString(args.code);
  if (!title) throw new Error("Title is required");
  if (!code) throw new Error("Coupon code is required");
  const discountType = args.discountType === "fixed" ? "fixed" : "percentage";
  const discountValue = Number(args.discountValue);
  if (!Number.isFinite(discountValue) || discountValue <= 0) {
    throw new Error("Discount value must be greater than 0");
  }
  if (discountType === "percentage" && discountValue > 100) {
    throw new Error("Percentage discount cannot exceed 100%");
  }
  return {
    title,
    code,
    status: parseStatus(args.status),
    discountType,
    discountValue,
    appliesOncePerCustomer: args.appliesOncePerCustomer !== false,
    usageLimit:
      args.usageLimit === undefined || args.usageLimit === null
        ? null
        : Number(args.usageLimit),
  };
}
