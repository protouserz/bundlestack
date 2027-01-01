import prisma from "../db.server";
import { safeJsonParse } from "../utils/json.server";
import {
  PROMOTION_TYPES,
  defaultConfigForType,
  summarizePromotionConfig,
} from "./promotion.types";

function isPromotionType(value) {
  return PROMOTION_TYPES.includes(value);
}

export function serializePromotion(row) {
  const promotionType = isPromotionType(row.promotionType)
    ? row.promotionType
    : "bogo";

  return {
    id: row.id,
    shop: row.shop,
    title: row.title,
    promotionType,
    status: row.status,
    config: safeJsonParse(row.config, defaultConfigForType(promotionType)),
    productIds: safeJsonParse(row.productIds, []),
    collectionIds: safeJsonParse(row.collectionIds, []),
    discountIds: safeJsonParse(row.discountIds, []),
    discountUses: row.discountUses,
    revenueGenerated: row.revenueGenerated,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export async function listPromotions(shop, type) {
  const rows = await prisma.promotion.findMany({
    where: {
      shop,
      ...(type ? { promotionType: type } : {}),
    },
    orderBy: { updatedAt: "desc" },
  });

  return rows.map(serializePromotion);
}

function promotionAppliesToProduct(
  promotion,
  productId,
  productCollectionIds = [],
) {
  switch (promotion.promotionType) {
    case "bogo":
      return (
        promotion.productIds.length === 0 ||
        promotion.productIds.includes(productId)
      );

    case "mix_match": {
      if (promotion.collectionIds.length > 0) {
        return promotion.collectionIds.some((id) =>
          productCollectionIds.includes(id),
        );
      }

      const config = promotion.config;

      if (promotion.productIds.length === 0 && config.allowCollections) {
        return productCollectionIds.length > 0;
      }

      return (
        promotion.productIds.length === 0 ||
        promotion.productIds.includes(productId)
      );
    }

    case "free_gift": {
      const gift = promotion.config;
      const gifts = gift.giftProductIds ?? [];

      if (promotion.productIds.length === 0) return true;

      return (
        promotion.productIds.includes(productId) || gifts.includes(productId)
      );
    }

    case "progressive_gifts": {
      const prog = promotion.config;
      const gifts = progressiveGiftProductIds(prog);

      if (promotion.productIds.length === 0) return true;

      return (
        promotion.productIds.includes(productId) || gifts.includes(productId)
      );
    }

    case "bundle_builder": {
      const builder = promotion.config;
      const stepIds = (builder.steps ?? []).flatMap((step) => step.productIds);

      return (
        promotion.productIds.includes(productId) || stepIds.includes(productId)
      );
    }

    case "fbt": {
      const fbt = promotion.config;
      const anchors =
        fbt.anchorProductIds?.length > 0
          ? fbt.anchorProductIds
          : promotion.productIds;
      const recommended = fbt.recommendedProductIds ?? [];

      return anchors.includes(productId) || recommended.includes(productId);
    }

    case "ai_recommendation": {
      const rec = promotion.config;
      const anchors =
        rec.anchorProductIds?.length > 0
          ? rec.anchorProductIds
          : promotion.productIds;
      const recommended = rec.recommendedProductIds ?? [];

      if (rec.placement !== "product") return false;

      return (
        anchors.length === 0 ||
        anchors.includes(productId) ||
        recommended.includes(productId)
      );
    }

    case "add_on": {
      // Add-ons are surfaced in the cart drawer and checkout, not on product pages.
      return false;
    }

    case "free_shipping": {
      return (
        promotion.productIds.length === 0 ||
        promotion.productIds.includes(productId)
      );
    }

    default:
      return false;
  }
}

function toProductGid(productId) {
  return productId.startsWith("gid://")
    ? productId
    : `gid://shopify/Product/${productId}`;
}

function fbtAnchorIds(promotion) {
  const fbt = promotion.config;

  return fbt.anchorProductIds?.length > 0
    ? fbt.anchorProductIds
    : promotion.productIds;
}

/** Active upsell/recommendation/add-on promotions relevant to the cart. */
export async function getActiveFbtPromotionsForCart(shop, productIds) {
  const cartIds = new Set(productIds.map(toProductGid));

  if (cartIds.size === 0) return [];
  const promotions = await listPromotions(shop);

  return promotions
    .filter((promotion) => {
      if (promotion.status !== "active") return false;

      if (promotion.promotionType === "fbt") {
        return fbtAnchorIds(promotion).some((id) => cartIds.has(id));
      }

      if (promotion.promotionType === "ai_recommendation") {
        const rec = promotion.config;

        // Checkout placements are rendered by the checkout UI extension instead.
        if (rec.placement !== "cart") return false;
        const anchors =
          rec.anchorProductIds?.length > 0
            ? rec.anchorProductIds
            : promotion.productIds;

        return anchors.length === 0 || anchors.some((id) => cartIds.has(id));
      }

      return promotion.promotionType === "add_on";
    })
    .map((promotion) => {
      const recommendedProductIds =
        promotion.promotionType === "fbt"
          ? (promotion.config.recommendedProductIds ?? [])
          : promotion.promotionType === "ai_recommendation"
            ? (promotion.config.recommendedProductIds ?? [])
            : promotion.productIds;

      return {
        id: promotion.id,
        title: promotion.title,
        promotionType: promotion.promotionType,
        summary: summarizePromotionConfig(
          promotion.promotionType,
          promotion.config,
        ),
        config: promotion.config,
        productIds: promotion.productIds,
        collectionIds: promotion.collectionIds,
        recommendedProductIds,
      };
    });
}

export function parseCartProductIds(raw, limit = 20) {
  if (!raw) return [];
  const ids = [];

  for (const part of raw.split(",")) {
    const trimmed = part.trim();

    if (!trimmed) continue;
    const gid = toProductGid(trimmed);

    if (!/^gid:\/\/shopify\/Product\/\d+$/.test(gid)) continue;
    if (!ids.includes(gid)) ids.push(gid);
    if (ids.length >= limit) break;
  }

  return ids;
}

/** Active promotions that apply to a storefront product (app proxy). */
export async function getActivePromotionsForProduct(
  shop,
  productId,
  productCollectionIds = [],
) {
  const promotions = await listPromotions(shop);
  const normalizedProductId = toProductGid(productId);

  return promotions
    .filter(
      (promotion) =>
        promotion.status === "active" &&
        promotionAppliesToProduct(
          promotion,
          normalizedProductId,
          productCollectionIds,
        ),
    )
    .map((promotion) => {
      const base = {
        id: promotion.id,
        title: promotion.title,
        promotionType: promotion.promotionType,
        summary: summarizePromotionConfig(
          promotion.promotionType,
          promotion.config,
        ),
        config: promotion.config,
        productIds: promotion.productIds,
        collectionIds: promotion.collectionIds,
      };

      if (promotion.promotionType === "free_gift") {
        base.giftProductIds = promotion.config.giftProductIds ?? [];
      }

      if (promotion.promotionType === "progressive_gifts") {
        base.giftProductIds = progressiveGiftProductIds(promotion.config);
      }

      if (promotion.promotionType === "fbt") {
        const fbt = promotion.config;

        base.recommendedProductIds = fbt.recommendedProductIds ?? [];
      }

      if (promotion.promotionType === "ai_recommendation") {
        const rec = promotion.config;

        base.recommendedProductIds = rec.recommendedProductIds ?? [];
      }

      if (promotion.promotionType === "bundle_builder") {
        base.steps = promotion.config.steps ?? [];
      }

      return base;
    });
}

export async function getPromotion(shop, id) {
  const row = await prisma.promotion.findFirst({ where: { shop, id } });

  return row ? serializePromotion(row) : null;
}

export async function createPromotion(shop, input) {
  const config = input.config ?? defaultConfigForType(input.promotionType);
  const row = await prisma.promotion.create({
    data: {
      shop,
      title: input.title.trim(),
      promotionType: input.promotionType,
      status: input.status ?? "draft",
      config: JSON.stringify(config),
      productIds: JSON.stringify(input.productIds ?? []),
      collectionIds: JSON.stringify(input.collectionIds ?? []),
      discountIds: "[]",
    },
  });

  return serializePromotion(row);
}

export async function updatePromotion(shop, id, input) {
  const existing = await prisma.promotion.findFirst({ where: { shop, id } });

  if (!existing) {
    throw new Response("Not found", { status: 404 });
  }

  const row = await prisma.promotion.update({
    where: { id },
    data: {
      ...(input.title !== undefined ? { title: input.title.trim() } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.config !== undefined
        ? { config: JSON.stringify(input.config) }
        : {}),
      ...(input.productIds !== undefined
        ? { productIds: JSON.stringify(input.productIds) }
        : {}),
      ...(input.collectionIds !== undefined
        ? { collectionIds: JSON.stringify(input.collectionIds) }
        : {}),
    },
  });

  return serializePromotion(row);
}

export async function updatePromotionDiscountIds(shop, id, discountIds) {
  const result = await prisma.promotion.updateMany({
    where: { id, shop },
    data: { discountIds: JSON.stringify(discountIds) },
  });

  if (result.count === 0) {
    throw new Response("Not found", { status: 404 });
  }

  const row = await prisma.promotion.findFirst({ where: { shop, id } });

  return row ? serializePromotion(row) : null;
}

export async function deletePromotion(shop, id) {
  const row = await prisma.promotion.findFirst({ where: { shop, id } });

  if (!row) {
    throw new Response("Not found", { status: 404 });
  }

  return serializePromotion(row);
}

export async function removePromotionRecord(shop, id) {
  const result = await prisma.promotion.deleteMany({
    where: { id, shop },
  });

  if (result.count === 0) {
    throw new Response("Not found", { status: 404 });
  }
}

export async function deletePromotionsByType(shop, type) {
  const rows = await prisma.promotion.findMany({
    where: { shop, promotionType: type },
  });

  await prisma.promotion.deleteMany({
    where: { shop, promotionType: type },
  });

  return rows.map(serializePromotion);
}

function parseIdList(raw) {
  const trimmed = raw.trim();

  if (!trimmed) return [];

  if (trimmed.startsWith("[")) {
    return safeJsonParse(trimmed, []).filter(Boolean);
  }

  return trimmed
    .split(/[\n,]/)
    .map((id) => id.trim())
    .filter(Boolean);
}

function assertProductGids(ids, label) {
  for (const id of ids) {
    if (!/^gid:\/\/shopify\/Product\/\d+$/.test(id)) {
      throw new Response(`Invalid ${label} "${id}". Use the product picker.`, {
        status: 400,
      });
    }
  }
}

function assertCollectionGids(ids) {
  for (const id of ids) {
    if (!/^gid:\/\/shopify\/Collection\/\d+$/.test(id)) {
      throw new Response(
        `Invalid collection ID "${id}". Use the collection picker.`,
        { status: 400 },
      );
    }
  }
}

function assertDiscountBounds(config, label) {
  const discountType = config.discountType;

  if (discountType !== "percentage" && discountType !== "fixed") {
    throw new Response(`${label} discount type is invalid`, { status: 400 });
  }

  const discountValue = Number(config.discountValue);

  if (!Number.isFinite(discountValue) || discountValue <= 0) {
    throw new Response(`${label} discount must be greater than 0`, {
      status: 400,
    });
  }

  if (discountType === "percentage" && discountValue > 100) {
    throw new Response(`${label} percentage discount cannot exceed 100%`, {
      status: 400,
    });
  }

  config.discountValue = discountValue;
}

function validatePromotionConfig(expectedType, config) {
  if (expectedType === "bogo") {
    const bogo = config;
    const buyQuantity = Number(bogo.buyQuantity);
    const getQuantity = Number(bogo.getQuantity);

    if (!Number.isInteger(buyQuantity) || buyQuantity < 1 || buyQuantity > 10) {
      throw new Response("Buy quantity must be a whole number from 1 to 10", {
        status: 400,
      });
    }

    if (!Number.isInteger(getQuantity) || getQuantity < 1 || getQuantity > 10) {
      throw new Response("Get quantity must be a whole number from 1 to 10", {
        status: 400,
      });
    }

    bogo.buyQuantity = buyQuantity;
    bogo.getQuantity = getQuantity;
    const getDiscountType = bogo.getDiscountType;

    if (
      getDiscountType !== "free" &&
      getDiscountType !== "percentage" &&
      getDiscountType !== "fixed"
    ) {
      throw new Response("BOGO get discount type is invalid", { status: 400 });
    }

    if (getDiscountType !== "free") {
      const getDiscountValue = Number(bogo.getDiscountValue);

      if (!Number.isFinite(getDiscountValue) || getDiscountValue <= 0) {
        throw new Response("BOGO discount must be greater than 0", {
          status: 400,
        });
      }

      if (getDiscountType === "percentage" && getDiscountValue > 100) {
        throw new Response("BOGO percentage discount cannot exceed 100%", {
          status: 400,
        });
      }

      bogo.getDiscountValue = getDiscountValue;
    }

    return;
  }

  if (expectedType === "free_gift") {
    const gift = config;
    const giftQuantity = Number(gift.giftQuantity);

    if (!Number.isInteger(giftQuantity) || giftQuantity < 1) {
      throw new Response("Gift quantity must be a whole number of 1 or more", {
        status: 400,
      });
    }

    gift.giftQuantity = giftQuantity;

    if (gift.minSubtotal !== null && gift.minSubtotal !== undefined) {
      const minSubtotal = Number(gift.minSubtotal);

      if (!Number.isFinite(minSubtotal) || minSubtotal < 0) {
        throw new Response("Minimum spend must be 0 or greater", {
          status: 400,
        });
      }

      gift.minSubtotal = minSubtotal;
    }

    if (gift.minQuantity !== null && gift.minQuantity !== undefined) {
      const minQuantity = Number(gift.minQuantity);

      if (!Number.isInteger(minQuantity) || minQuantity < 1) {
        throw new Response(
          "Minimum quantity must be a whole number of 1 or more",
          {
            status: 400,
          },
        );
      }

      gift.minQuantity = minQuantity;
    }

    return;
  }

  if (expectedType === "mix_match") {
    const mix = config;
    const minItems = Number(mix.minItems);

    if (!Number.isInteger(minItems) || minItems < 1) {
      throw new Response("Minimum items must be a whole number of 1 or more", {
        status: 400,
      });
    }

    mix.minItems = minItems;
    assertDiscountBounds(mix, "Mix & match");

    return;
  }

  if (expectedType === "bundle_builder") {
    const builder = config;
    const minStepsCompleted = Number(builder.minStepsCompleted);

    if (!Number.isInteger(minStepsCompleted) || minStepsCompleted < 1) {
      throw new Response("Minimum steps completed must be at least 1", {
        status: 400,
      });
    }

    builder.minStepsCompleted = minStepsCompleted;
    assertDiscountBounds(builder, "Bundle builder");

    return;
  }

  if (expectedType === "fbt") {
    const fbt = config;

    assertDiscountBounds(fbt, "Frequently bought together");
  }

  if (expectedType === "ai_recommendation") {
    const rec = config;

    if (
      rec.placement !== "product" &&
      rec.placement !== "cart" &&
      rec.placement !== "checkout"
    ) {
      throw new Response("Invalid recommendation placement", { status: 400 });
    }

    if (
      rec.mode !== "complementary" &&
      rec.mode !== "fbt" &&
      rec.mode !== "trending"
    ) {
      throw new Response("Invalid recommendation mode", { status: 400 });
    }

    const max = Number(rec.maxRecommendations);

    rec.maxRecommendations = Number.isFinite(max)
      ? Math.min(12, Math.max(1, Math.floor(max)))
      : 4;
    rec.headline =
      (rec.headline ?? "Recommended for you").trim().slice(0, 80) ||
      "Recommended for you";

    if (Number(rec.discountValue) > 0) {
      assertDiscountBounds(rec, "AI recommendations");
    } else {
      rec.discountValue = 0;

      if (rec.discountType !== "percentage" && rec.discountType !== "fixed") {
        rec.discountType = "percentage";
      }
    }

    return;
  }

  if (expectedType === "add_on") {
    const addon = config;
    const validTypes = [
      "gift_wrap",
      "priority_processing",
      "shipping_protection",
      "warranty",
      "subscription_upgrade",
    ];

    if (!validTypes.includes(addon.addonType)) {
      throw new Response("Invalid add-on type", { status: 400 });
    }

    addon.headline = (addon.headline ?? "").trim().slice(0, 80);
    addon.description = (addon.description ?? "").trim().slice(0, 240);

    if (Number(addon.discountValue) > 0) {
      assertDiscountBounds(addon, "Product add-on");
    } else {
      addon.discountValue = 0;

      if (
        addon.discountType !== "percentage" &&
        addon.discountType !== "fixed"
      ) {
        addon.discountType = "percentage";
      }
    }

    return;
  }

  if (expectedType === "free_shipping") {
    const shipping = config;

    shipping.headline =
      (shipping.headline ?? "Free shipping unlocked").trim().slice(0, 80) ||
      "Free shipping unlocked";

    if (shipping.minSubtotal !== null && shipping.minSubtotal !== undefined) {
      const minSubtotal = Number(shipping.minSubtotal);

      if (!Number.isFinite(minSubtotal) || minSubtotal < 0) {
        throw new Response("Minimum spend must be 0 or greater", {
          status: 400,
        });
      }

      shipping.minSubtotal = minSubtotal;
    }

    if (shipping.minQuantity !== null && shipping.minQuantity !== undefined) {
      const minQuantity = Number(shipping.minQuantity);

      if (!Number.isInteger(minQuantity) || minQuantity < 1) {
        throw new Response(
          "Minimum quantity must be a whole number of 1 or more",
          {
            status: 400,
          },
        );
      }

      shipping.minQuantity = minQuantity;
    }
    // Leaving both thresholds empty means free shipping on every order.
  }
}

export function parsePromotionForm(formData, expectedType) {
  const title = String(formData.get("title") ?? "").trim();
  const status = String(formData.get("status") ?? "draft");
  const configRaw = String(formData.get("config") ?? "{}");
  const productIdsRaw = String(formData.get("productIds") ?? "");
  const collectionIdsRaw = String(formData.get("collectionIds") ?? "[]");
  const getProductIdsRaw = String(formData.get("getProductIds") ?? "");
  const giftProductIdsRaw = String(formData.get("giftProductIds") ?? "");
  const recommendedProductIdsRaw = String(
    formData.get("recommendedProductIds") ?? "",
  );

  if (!title) {
    throw new Response("Title is required", { status: 400 });
  }

  if (!["draft", "active", "paused"].includes(status)) {
    throw new Response("Invalid promotion status", { status: 400 });
  }

  const parsedConfig = safeJsonParse(
    configRaw,
    defaultConfigForType(expectedType),
  );

  if (
    !parsedConfig ||
    typeof parsedConfig !== "object" ||
    Array.isArray(parsedConfig)
  ) {
    throw new Response("Invalid promotion configuration", { status: 400 });
  }

  const config = parsedConfig;
  const productIds = parseIdList(productIdsRaw);

  assertProductGids(productIds, "product ID");

  if (expectedType === "bogo") {
    const bogo = config;
    const getProductIds = parseIdList(getProductIdsRaw);

    assertProductGids(getProductIds, "get product ID");
    bogo.getProductIds = getProductIds;
  }

  if (expectedType === "free_gift") {
    const gift = config;
    const giftProductIds = parseIdList(giftProductIdsRaw);

    assertProductGids(giftProductIds, "gift product ID");
    gift.giftProductIds = giftProductIds;
  }

  if (expectedType === "progressive_gifts") {
    const prog = config;
    const giftProductIds = parseIdList(giftProductIdsRaw);

    assertProductGids(giftProductIds, "gift product ID");
    prog.giftProductIds = giftProductIds;
    prog.autoAdd = prog.autoAdd !== false;
    const rawMilestones = Array.isArray(prog.milestones) ? prog.milestones : [];

    prog.milestones = rawMilestones
      .filter((milestone) =>
        Boolean(milestone && typeof milestone === "object"),
      )
      .map((milestone, index) => {
        const rawIndex = Number(milestone.giftIndex);
        const giftIndex =
          Number.isInteger(rawIndex) && rawIndex >= 0 ? rawIndex : index;
        const picked =
          milestone.giftProductId &&
          giftProductIds.includes(milestone.giftProductId)
            ? milestone.giftProductId
            : (giftProductIds[giftIndex] ?? giftProductIds[index] ?? "");
        const threshold = Number(milestone.threshold);
        const qty = Number(milestone.giftQuantity);

        return {
          id:
            typeof milestone.id === "string" && milestone.id
              ? milestone.id
              : `milestone-${index + 1}`,
          threshold: Number.isFinite(threshold) ? Math.max(0, threshold) : 0,
          ...(typeof milestone.label === "string" && milestone.label.trim()
            ? { label: milestone.label.trim().slice(0, 80) }
            : {}),
          giftIndex,
          ...(picked ? { giftProductId: picked } : {}),
          giftQuantity: Number.isFinite(qty) ? Math.max(1, Math.floor(qty)) : 1,
        };
      });
  }

  const badgeRecord = config;
  const badge =
    typeof badgeRecord.badge === "string"
      ? badgeRecord.badge.trim().slice(0, 40)
      : "";

  if (badge) badgeRecord.badge = badge;
  else delete badgeRecord.badge;

  if (expectedType === "fbt") {
    const fbt = config;

    fbt.anchorProductIds = productIds;
    const recommendedProductIds = parseIdList(recommendedProductIdsRaw);

    assertProductGids(recommendedProductIds, "recommended product ID");
    fbt.recommendedProductIds = recommendedProductIds;
  }

  if (expectedType === "ai_recommendation") {
    const rec = config;

    rec.anchorProductIds = productIds;
    const recommendedProductIds = parseIdList(recommendedProductIdsRaw);

    assertProductGids(recommendedProductIds, "recommended product ID");
    rec.recommendedProductIds = recommendedProductIds;

    if (
      String(formData.get("status") ?? "draft") === "active" &&
      recommendedProductIds.length === 0
    ) {
      throw new Response(
        "Select at least one recommended product for an active AI recommendation",
        { status: 400 },
      );
    }
  }

  if (expectedType === "add_on") {
    const addon = config;

    if (
      String(formData.get("status") ?? "draft") === "active" &&
      productIds.length === 0
    ) {
      throw new Response("Select the add-on product to offer at checkout", {
        status: 400,
      });
    }

    if (!addon.headline) {
      addon.headline = addon.addonType.replace(/_/g, " ");
    }
  }

  let collectionIds = parseIdList(collectionIdsRaw);
  let nextProductIds = productIds;

  if (expectedType === "mix_match") {
    const mix = config;
    const targeting = String(formData.get("mixTargeting") ?? "products");

    if (targeting === "any") {
      mix.allowCollections = true;
      nextProductIds = [];
      collectionIds = [];
    } else if (targeting === "collections") {
      mix.allowCollections = true;
      nextProductIds = [];
      assertCollectionGids(collectionIds);

      if (collectionIds.length === 0) {
        throw new Response("Select at least one collection.", { status: 400 });
      }
    } else {
      mix.allowCollections = false;
      collectionIds = [];
    }
  }

  validatePromotionConfig(expectedType, config);

  return {
    title,
    promotionType: expectedType,
    status,
    config,
    productIds: nextProductIds,
    collectionIds,
  };
}

function variantNumericId(gid) {
  const match = /(\d+)$/.exec(gid);

  return match?.[1] ?? "";
}

/** Map Admin product nodes into piece-picker options. */
export function mixPiecesFromNodes(nodes) {
  const pieces = [];

  for (const node of nodes) {
    if (!node?.id || !node.title) continue;
    const variants = (node.variants?.nodes ?? [])
      .map((variant) => {
        const id = variantNumericId(variant?.id ?? "");

        if (!id) return null;

        return {
          id,
          title: variant?.title?.trim() || "Default",
          price: String(variant?.price ?? ""),
          available: variant?.availableForSale !== false,
        };
      })
      .filter((variant) => Boolean(variant));

    if (variants.length === 0) continue;
    pieces.push({
      id: node.id,
      title: node.title,
      ...(node.featuredMedia?.image?.url
        ? { imageUrl: node.featuredMedia.image.url }
        : {}),
      variants,
    });
  }

  return pieces;
}

const MAX_MIX_MATCH_PIECES = 24;
const MIX_MATCH_PRODUCT_FIELDS = `
  id
  title
  featuredMedia {
    ... on MediaImage {
      image { url }
    }
  }
  variants(first: 15) {
    nodes {
      id
      title
      price
      availableForSale
    }
  }
`;

function mixMatchCollectionIds(promotion, productCollectionIds) {
  if (promotion.collectionIds.length > 0) return promotion.collectionIds;
  const config = promotion.config;

  if (promotion.productIds.length === 0 && config.allowCollections) {
    return productCollectionIds;
  }

  return [];
}

function tagPiece(piece, collectionId, collectionTitle) {
  const collectionIds = piece.collectionIds ? [...piece.collectionIds] : [];

  if (!collectionIds.includes(collectionId)) collectionIds.push(collectionId);

  return {
    ...piece,
    collectionIds,
    collectionTitle: piece.collectionTitle || collectionTitle,
  };
}

async function fetchCollectionMixPieces(admin, collectionIds) {
  const piecesByCollection = new Map();
  const collections = [];

  for (const collectionId of collectionIds) {
    const response = await admin.graphql(
      `#graphql
        query mixMatchCollectionPieces($id: ID!) {
          collection(id: $id) {
            id
            title
            products(first: ${MAX_MIX_MATCH_PIECES}) {
              nodes {
                ${MIX_MATCH_PRODUCT_FIELDS}
              }
            }
          }
        }`,
      { variables: { id: collectionId } },
    );
    const json = await response.json();
    const collection = json.data?.collection;

    if (!collection?.id) continue;
    collections.push({
      id: collection.id,
      title: collection.title?.trim() || collection.id,
    });
    piecesByCollection.set(
      collection.id,
      mixPiecesFromNodes(collection.products?.nodes ?? []),
    );
  }

  return { collections, piecesByCollection };
}

function piecesFromCollections(collectionIds, collections, piecesByCollection) {
  const titleById = new Map(
    collections.map((collection) => [collection.id, collection.title]),
  );
  const pieces = [];
  const indexById = new Map();

  for (const collectionId of collectionIds) {
    for (const piece of piecesByCollection.get(collectionId) ?? []) {
      const tagged = tagPiece(
        piece,
        collectionId,
        titleById.get(collectionId) || collectionId,
      );
      const existing = indexById.get(piece.id);

      if (existing != null) {
        pieces[existing] = tagPiece(
          pieces[existing],
          collectionId,
          titleById.get(collectionId) || collectionId,
        );
        continue;
      }

      if (pieces.length >= MAX_MIX_MATCH_PIECES) continue;
      indexById.set(piece.id, pieces.length);
      pieces.push(tagged);
    }
  }

  return pieces;
}

/** Attach product and variant choices for active mix & match promotions. */
export async function attachMixMatchPieces(
  admin,
  promotions,
  productCollectionIds = [],
) {
  const productIds = [];
  const collectionIds = [];

  for (const promotion of promotions) {
    if (promotion.promotionType !== "mix_match") continue;
    const scopedCollections = mixMatchCollectionIds(
      promotion,
      productCollectionIds,
    );

    if (scopedCollections.length > 0) {
      for (const id of scopedCollections) {
        if (id && !collectionIds.includes(id)) collectionIds.push(id);
      }

      continue;
    }

    for (const id of promotion.productIds) {
      if (productIds.length >= 12) break;
      if (id && !productIds.includes(id)) productIds.push(id);
    }
  }

  if (productIds.length === 0 && collectionIds.length === 0) return promotions;

  try {
    const byId = new Map();

    if (productIds.length > 0) {
      const response = await admin.graphql(
        `#graphql
          query mixMatchPieces($ids: [ID!]!) {
            nodes(ids: $ids) {
              ... on Product {
                ${MIX_MATCH_PRODUCT_FIELDS}
              }
            }
          }`,
        { variables: { ids: productIds } },
      );
      const json = await response.json();

      for (const piece of mixPiecesFromNodes(json.data?.nodes ?? [])) {
        byId.set(piece.id, piece);
      }
    }

    const collectionData =
      collectionIds.length > 0
        ? await fetchCollectionMixPieces(admin, collectionIds)
        : { collections: [], piecesByCollection: new Map() };

    return promotions.map((promotion) => {
      if (promotion.promotionType !== "mix_match") return promotion;
      const scopedCollections = mixMatchCollectionIds(
        promotion,
        productCollectionIds,
      );

      if (scopedCollections.length > 0) {
        const collections = collectionData.collections.filter((collection) =>
          scopedCollections.includes(collection.id),
        );
        const pieces = piecesFromCollections(
          scopedCollections,
          collections,
          collectionData.piecesByCollection,
        );

        return pieces.length > 0
          ? { ...promotion, collections, pieces }
          : promotion;
      }

      const pieces = promotion.productIds
        .map((id) => byId.get(id))
        .filter((piece) => Boolean(piece));

      return pieces.length > 0 ? { ...promotion, pieces } : promotion;
    });
  } catch {
    return promotions;
  }
}

function progressiveGiftProductIds(config) {
  const ids = [
    ...(config.giftProductIds ?? []),
    ...(config.milestones ?? [])
      .map((milestone) => milestone.giftProductId)
      .filter((id) => Boolean(id)),
  ];

  return [...new Set(ids.filter(Boolean))];
}

/** Gift product IDs for free gift and progressive gift promotions. */
function giftPromoProductIds(promotion) {
  if (promotion.promotionType === "free_gift") {
    const config = promotion.config;

    return [
      ...new Set([
        ...(config.giftProductIds ?? []),
        ...(promotion.giftProductIds ?? []),
      ]),
    ];
  }

  if (promotion.promotionType === "progressive_gifts") {
    return [
      ...new Set([
        ...progressiveGiftProductIds(promotion.config),
        ...(promotion.giftProductIds ?? []),
      ]),
    ];
  }

  return [];
}

/** Attach first available gift variants so the storefront can show and auto-add gifts. */
export async function attachFreeGiftVariants(admin, promotions) {
  const productIds = [];

  for (const promotion of promotions) {
    if (
      promotion.promotionType !== "free_gift" &&
      promotion.promotionType !== "progressive_gifts"
    ) {
      continue;
    }

    for (const id of giftPromoProductIds(promotion)) {
      if (id && !productIds.includes(id) && productIds.length < 12) {
        productIds.push(id);
      }
    }
  }

  if (productIds.length === 0) return promotions;

  try {
    const response = await admin.graphql(
      `#graphql
        query freeGiftVariants($ids: [ID!]!) {
          nodes(ids: $ids) {
            ... on Product {
              id
              title
              featuredImage {
                url
              }
              variants(first: 10) {
                nodes {
                  id
                  availableForSale
                  price
                }
              }
            }
          }
        }`,
      { variables: { ids: productIds } },
    );
    const json = await response.json();
    const byProduct = new Map();

    for (const node of json.data?.nodes ?? []) {
      if (!node?.id) continue;
      const variants = node.variants?.nodes ?? [];
      const chosen =
        variants.find((variant) => variant?.availableForSale !== false) ??
        variants[0];
      const variantId = variantNumericId(chosen?.id ?? "");

      if (!variantId) continue;
      byProduct.set(node.id, {
        id: variantId,
        productId: node.id,
        available: chosen?.availableForSale !== false,
        title: node.title ?? undefined,
        imageUrl: node.featuredImage?.url ?? undefined,
        price: chosen?.price ?? undefined,
      });
    }

    return promotions.map((promotion) => {
      if (
        promotion.promotionType !== "free_gift" &&
        promotion.promotionType !== "progressive_gifts"
      ) {
        return promotion;
      }

      const giftVariants = giftPromoProductIds(promotion)
        .map((id) => byProduct.get(id))
        .filter((variant) => Boolean(variant));

      return giftVariants.length > 0
        ? { ...promotion, giftVariants }
        : promotion;
    });
  } catch {
    return promotions;
  }
}

/** Attach recommended FBT products so the cart drawer can offer one-click adds. */
export async function attachFbtRecommendations(admin, promotions) {
  const productIds = [];

  for (const promotion of promotions) {
    if (
      promotion.promotionType !== "fbt" &&
      promotion.promotionType !== "ai_recommendation" &&
      promotion.promotionType !== "add_on"
    ) {
      continue;
    }

    for (const id of promotion.recommendedProductIds ?? []) {
      if (id && !productIds.includes(id) && productIds.length < 16) {
        productIds.push(id);
      }
    }
  }

  if (productIds.length === 0) return promotions;

  try {
    const response = await admin.graphql(
      `#graphql
        query fbtRecommendations($ids: [ID!]!) {
          nodes(ids: $ids) {
            ... on Product {
              id
              title
              featuredImage {
                url
              }
              variants(first: 10) {
                nodes {
                  id
                  availableForSale
                  price
                }
              }
            }
          }
        }`,
      { variables: { ids: productIds } },
    );
    const json = await response.json();
    const byProduct = new Map();

    for (const node of json.data?.nodes ?? []) {
      if (!node?.id || !node.title) continue;
      const variants = node.variants?.nodes ?? [];
      const chosen =
        variants.find((variant) => variant?.availableForSale !== false) ??
        variants[0];
      const variantId = variantNumericId(chosen?.id ?? "");

      if (!variantId) continue;
      const priceCents = Math.round(Number(chosen?.price ?? 0) * 100);

      byProduct.set(node.id, {
        productId: node.id,
        title: node.title,
        imageUrl: node.featuredImage?.url ?? undefined,
        priceCents: Number.isFinite(priceCents) ? priceCents : 0,
        variantId,
        available: chosen?.availableForSale !== false,
      });
    }

    return promotions.map((promotion) => {
      if (
        promotion.promotionType !== "fbt" &&
        promotion.promotionType !== "ai_recommendation" &&
        promotion.promotionType !== "add_on"
      ) {
        return promotion;
      }

      const recommended = (promotion.recommendedProductIds ?? [])
        .map((id) => byProduct.get(id))
        .filter((item) => Boolean(item));

      return recommended.length > 0 ? { ...promotion, recommended } : promotion;
    });
  } catch {
    return promotions;
  }
}
