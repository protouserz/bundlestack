import { unauthenticated } from "../shopify.server";
import {
  createOffer,
  getOffer,
  getShopBillingPlan,
  listOffers,
  updateOffer,
  updateOfferDiscountIds,
} from "../models/bundle.server";
import { applyOfferDiscountSync } from "../models/discount.server";
import {
  createPromotion,
  getPromotion,
  listPromotions,
  updatePromotion,
  updatePromotionDiscountIds,
} from "../models/promotion.server";
import { applyPromotionDiscountSync } from "../models/promotion-sync.server";
import {
  createCoupon,
  getCoupon,
  listCoupons,
  updateCoupon,
  updateCouponDiscountId,
} from "../models/coupon.server";
import { applyCouponDiscountSync } from "../models/discount-code.server";
import { getShopHealth } from "../models/health.server";
import { planIncludesPromotionType } from "../models/promotion-access.server";
import { planAllowsMcp, shopAllowsMcp } from "./access.server";
import { agentConfigured, runAgentRequest } from "./agent.server";
import { PROMOTION_TYPES, type PromotionType } from "../models/promotion.types";
import prisma from "../db.server";
import {
  asBoolean,
  asRecord,
  asString,
  parseBogoOfferInput,
  parseCouponInput,
  parseMixMatchInput,
  parseOfferUpdateInput,
  parsePromotionCreateInput,
  parseQuantityOfferInput,
  requireConfirm,
} from "./input.server";

export type McpToolDefinition = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
};

const confirmProp = {
  confirm: {
    type: "boolean",
    description:
      "Must be true to apply a write. First call without confirm to preview.",
  },
};

const tierSchema = {
  type: "object",
  description: "One quantity-break tier, for example {\"minQty\":2,\"discountType\":\"percentage\",\"discountValue\":10}.",
  properties: {
    minQty: {
      type: "number",
      description: "Minimum whole quantity that unlocks this tier.",
    },
    discountType: {
      type: "string",
      enum: ["percentage", "fixed"],
      description: "percentage for a percent off; fixed for an amount off.",
    },
    discountValue: {
      type: "number",
      description: "Percentage value (10 means 10% off) or fixed amount off.",
    },
    label: { type: "string" },
  },
  required: ["minQty", "discountType", "discountValue"],
};

const targetingProps = {
  productIds: {
    type: "array",
    items: { type: "string" },
    description: "Shopify product GIDs or numeric product IDs.",
  },
  collectionIds: {
    type: "array",
    items: { type: "string" },
    description: "Shopify collection GIDs or numeric collection IDs.",
  },
  allProducts: {
    type: "boolean",
    description:
      "Set true only to apply to every product. Leave unset when productIds or collectionIds are provided.",
  },
};

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: "list_offers",
    description: "List quantity-break and BOGO offers for this shop.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_offer",
    description: "Get one offer by ID.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "create_quantity_offer",
    description:
      "Create a quantity-break offer. Defaults to draft. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        status: { type: "string", enum: ["draft", "active", "paused"] },
        ...targetingProps,
        tiers: {
          type: "array",
          items: tierSchema,
          description:
            "Quantity tiers such as [{minQty:2,discountType:'percentage',discountValue:10}]. Defaults to 10% off at 2+. ",
        },
        ...confirmProp,
      },
      required: ["title"],
    },
  },
  {
    name: "create_bogo_offer",
    description: "Create a BOGO offer. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        buyQuantity: { type: "number" },
        getQuantity: { type: "number" },
        ...targetingProps,
        status: { type: "string" },
        ...confirmProp,
      },
    },
  },
  {
    name: "update_offer",
    description: "Update an existing offer. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        title: { type: "string" },
        status: { type: "string" },
        ...targetingProps,
        tiers: {
          type: "array",
          items: tierSchema,
          description:
            "Quantity tiers such as [{minQty:2,discountType:'percentage',discountValue:10}].",
        },
        ...confirmProp,
      },
      required: ["id"],
    },
  },
  {
    name: "set_offer_status",
    description:
      "Set an offer to draft, active, or paused. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        status: { type: "string", enum: ["draft", "active", "paused"] },
        ...confirmProp,
      },
      required: ["id", "status"],
    },
  },
  {
    name: "list_promotions",
    description: "List promotions. Optional type filter.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: [...PROMOTION_TYPES] },
      },
    },
  },
  {
    name: "get_promotion",
    description: "Get one promotion by ID.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "create_mix_match",
    description:
      "Create a mix & match promotion. targeting: products, collections, or any. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        targeting: { type: "string", enum: ["products", "collections", "any"] },
        productIds: { type: "array", items: { type: "string" } },
        collectionIds: { type: "array", items: { type: "string" } },
        minItems: { type: "number" },
        discountType: { type: "string" },
        discountValue: { type: "number" },
        status: { type: "string" },
        ...confirmProp,
      },
      required: ["title"],
    },
  },
  {
    name: "create_promotion",
    description:
      "Create a BOGO, free gift, FBT, mix & match, or bundle builder promotion. Requires the Pro plan and confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: [...PROMOTION_TYPES] },
        title: { type: "string" },
        status: { type: "string" },
        productIds: { type: "array", items: { type: "string" } },
        collectionIds: { type: "array", items: { type: "string" } },
        ...confirmProp,
      },
      required: ["type", "title"],
    },
  },
  {
    name: "set_promotion_status",
    description:
      "Set a promotion to draft, active, or paused. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        status: { type: "string", enum: ["draft", "active", "paused"] },
        ...confirmProp,
      },
      required: ["id", "status"],
    },
  },
  {
    name: "list_coupons",
    description: "List discount-code coupons for this shop.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_coupon",
    description: "Get one coupon by ID.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "create_coupon",
    description: "Create a checkout discount code. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        code: { type: "string" },
        discountType: { type: "string", enum: ["percentage", "fixed"] },
        discountValue: { type: "number" },
        status: { type: "string" },
        ...confirmProp,
      },
      required: ["title", "code", "discountValue"],
    },
  },
  {
    name: "set_coupon_status",
    description:
      "Set a coupon to draft, active, or paused. Requires confirm: true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        status: { type: "string", enum: ["draft", "active", "paused"] },
        ...confirmProp,
      },
      required: ["id", "status"],
    },
  },
  {
    name: "get_plan",
    description:
      "Return the shop billing plan and MCP availability. MCP requires the Pro plan.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "store_health",
    description: "Run BundleStack store health checks for this shop.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "sync_status",
    description: "Summarize offer, promotion, and coupon discount sync state.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "assistant",
    description:
      "Carry out a plain-language request with BundleStack's AI agent. It chooses and runs the right BundleStack tools for this shop (for example: 'pause my summer offer' or 'create a buy 2 get 10% off offer for all products'). Writes preview first and apply only when confirm is true.",
    inputSchema: {
      type: "object",
      properties: {
        request: {
          type: "string",
          description: "What the merchant wants done, in plain language.",
        },
        ...confirmProp,
      },
      required: ["request"],
    },
  },
];

export function getMcpTools(): McpToolDefinition[] {
  if (agentConfigured()) {
    return MCP_TOOLS;
  }
  return MCP_TOOLS.filter((tool) => tool.name !== "assistant");
}

const WRITE_TOOLS = new Set([
  "create_quantity_offer",
  "create_bogo_offer",
  "update_offer",
  "set_offer_status",
  "create_mix_match",
  "create_promotion",
  "set_promotion_status",
  "create_coupon",
  "set_coupon_status",
]);

async function adminForShop(shop: string) {
  const { admin } = await unauthenticated.admin(shop);
  return admin;
}

async function syncOffer(
  shop: string,
  offerId: string,
  previousDiscountIds: string[],
) {
  const offer = await getOffer(shop, offerId);
  if (!offer) {
    throw new Error("Offer not found");
  }
  const admin = await adminForShop(shop);
  const discountIds = await applyOfferDiscountSync(
    admin,
    offer,
    previousDiscountIds,
  );
  return updateOfferDiscountIds(shop, offer.id, discountIds);
}

async function syncPromotion(
  shop: string,
  promotionId: string,
  previousDiscountIds: string[],
) {
  const promotion = await getPromotion(shop, promotionId);
  if (!promotion) {
    throw new Error("Promotion not found");
  }
  const admin = await adminForShop(shop);
  const discountIds = await applyPromotionDiscountSync(
    admin,
    promotion,
    previousDiscountIds,
  );
  return updatePromotionDiscountIds(shop, promotion.id, discountIds);
}

async function syncCoupon(
  shop: string,
  couponId: string,
  previousDiscountId: string | null,
) {
  const coupon = await getCoupon(shop, couponId);
  if (!coupon) {
    throw new Error("Coupon not found");
  }
  const admin = await adminForShop(shop);
  const discountId = await applyCouponDiscountSync(
    admin,
    coupon,
    previousDiscountId,
  );
  return updateCouponDiscountId(shop, coupon.id, discountId);
}

function normalizeLookup(value: string): string {
  return value.trim().toLowerCase();
}

function requestMentions(request: string, label: string): boolean {
  const needle = normalizeLookup(label);
  return needle.length > 0 && normalizeLookup(request).includes(needle);
}

async function resolveOfferTarget(
  shop: string,
  providedId: string,
  request: string,
): Promise<string> {
  if (providedId && (await getOffer(shop, providedId))) {
    return providedId;
  }
  const offers = await listOffers(shop);
  if (providedId) {
    const exact = offers.filter(
      (offer) => normalizeLookup(offer.title) === normalizeLookup(providedId),
    );
    if (exact.length === 1) return exact[0].id;
  }
  const mentioned = offers.filter((offer) =>
    requestMentions(request, offer.title),
  );
  return mentioned.length === 1 ? mentioned[0].id : providedId;
}

async function resolvePromotionTarget(
  shop: string,
  providedId: string,
  request: string,
): Promise<string> {
  if (providedId && (await getPromotion(shop, providedId))) {
    return providedId;
  }
  const promotions = await listPromotions(shop);
  if (providedId) {
    const exact = promotions.filter(
      (promotion) =>
        normalizeLookup(promotion.title) === normalizeLookup(providedId),
    );
    if (exact.length === 1) return exact[0].id;
  }
  const mentioned = promotions.filter((promotion) =>
    requestMentions(request, promotion.title),
  );
  return mentioned.length === 1 ? mentioned[0].id : providedId;
}

async function resolveCouponTarget(
  shop: string,
  providedId: string,
  request: string,
): Promise<string> {
  if (providedId && (await getCoupon(shop, providedId))) {
    return providedId;
  }
  const coupons = await listCoupons(shop);
  if (providedId) {
    const exact = coupons.filter(
      (coupon) =>
        normalizeLookup(coupon.code) === normalizeLookup(providedId) ||
        normalizeLookup(coupon.title) === normalizeLookup(providedId),
    );
    if (exact.length === 1) return exact[0].id;
  }
  const mentioned = coupons.filter(
    (coupon) =>
      requestMentions(request, coupon.code) ||
      requestMentions(request, coupon.title),
  );
  return mentioned.length === 1 ? mentioned[0].id : providedId;
}

async function resolveAssistantToolArgs(
  shop: string,
  name: string,
  args: Record<string, unknown>,
  request: string,
): Promise<Record<string, unknown>> {
  const resolved = { ...args };
  if (
    name === "get_offer" ||
    name === "update_offer" ||
    name === "set_offer_status"
  ) {
    resolved.id = await resolveOfferTarget(shop, asString(args.id), request);
  } else if (name === "get_promotion" || name === "set_promotion_status") {
    resolved.id = await resolvePromotionTarget(
      shop,
      asString(args.id),
      request,
    );
  } else if (name === "get_coupon" || name === "set_coupon_status") {
    resolved.id = await resolveCouponTarget(shop, asString(args.id), request);
  }
  return resolved;
}

function publicOffer(offer: Awaited<ReturnType<typeof getOffer>>) {
  if (!offer) return null;
  return {
    id: offer.id,
    title: offer.title,
    offerType: offer.offerType,
    status: offer.status,
    productIds: offer.productIds,
    collectionIds: offer.collectionIds,
    tiers: offer.tiers,
    discountIds: offer.discountIds,
    updatedAt: offer.updatedAt,
  };
}

export async function callMcpTool(
  shop: string,
  name: string,
  rawArgs: unknown,
): Promise<{ ok: boolean; result: unknown }> {
  const args = asRecord(rawArgs);
  if (!(await shopAllowsMcp(shop))) {
    await audit(shop, name, false);
    return {
      ok: false,
      result: {
        error: "BundleStack Pro plan is required to use MCP tools.",
      },
    };
  }
  if (WRITE_TOOLS.has(name)) {
    const pending = requireConfirm(args);
    if (pending) {
      const lookupError = await validateWriteTarget(shop, name, args);
      if (lookupError) {
        await audit(shop, name, false);
        return { ok: false, result: { error: lookupError } };
      }
      return {
        ok: true,
        result: {
          ...pending,
          preview: { tool: name, arguments: { ...args, confirm: undefined } },
        },
      };
    }
  }

  try {
    const result = await runTool(shop, name, args);
    await audit(shop, name, true);
    return { ok: true, result };
  } catch (error) {
    await audit(shop, name, false);
    const message =
      error instanceof Response
        ? await error.text()
        : error instanceof Error
          ? error.message
          : "Tool failed";
    return { ok: false, result: { error: message } };
  }
}

async function validateWriteTarget(
  shop: string,
  name: string,
  args: Record<string, unknown>,
): Promise<string | null> {
  if (name === "update_offer" || name === "set_offer_status") {
    const id = asString(args.id);
    if (!id) return "id is required";
    if (!(await getOffer(shop, id))) return "Offer not found";
  }
  if (name === "set_promotion_status") {
    const id = asString(args.id);
    if (!id) return "id is required";
    if (!(await getPromotion(shop, id))) return "Promotion not found";
  }
  if (name === "set_coupon_status") {
    const id = asString(args.id);
    if (!id) return "id is required";
    if (!(await getCoupon(shop, id))) return "Coupon not found";
  }
  return null;
}

async function audit(shop: string, tool: string, ok: boolean) {
  try {
    await prisma.mcpAuditLog.create({ data: { shop, tool, ok } });
  } catch {
    // Audit must not fail the tool call.
  }
}

async function runTool(
  shop: string,
  name: string,
  args: Record<string, unknown>,
) {
  switch (name) {
    case "list_offers":
      return (await listOffers(shop)).map((offer) => publicOffer(offer));
    case "get_offer": {
      const offer = publicOffer(await getOffer(shop, asString(args.id)));
      if (!offer) throw new Error("Offer not found");
      return offer;
    }
    case "create_quantity_offer": {
      const input = parseQuantityOfferInput(args);
      const offer = await createOffer(shop, input);
      return publicOffer(await syncOffer(shop, offer.id, []));
    }
    case "create_bogo_offer": {
      const input = parseBogoOfferInput(args);
      const offer = await createOffer(shop, input);
      return publicOffer(await syncOffer(shop, offer.id, []));
    }
    case "update_offer": {
      const id = asString(args.id);
      const existing = await getOffer(shop, id);
      if (!existing) throw new Error("Offer not found");
      await updateOffer(shop, id, parseOfferUpdateInput(args));
      return publicOffer(await syncOffer(shop, id, existing.discountIds));
    }
    case "set_offer_status": {
      const id = asString(args.id);
      const existing = await getOffer(shop, id);
      if (!existing) throw new Error("Offer not found");
      await updateOffer(shop, id, { status: asString(args.status) });
      return publicOffer(await syncOffer(shop, id, existing.discountIds));
    }
    case "list_promotions": {
      const type = asString(args.type);
      const filter = (PROMOTION_TYPES as readonly string[]).includes(type)
        ? (type as PromotionType)
        : undefined;
      return listPromotions(shop, filter);
    }
    case "get_promotion": {
      const promotion = await getPromotion(shop, asString(args.id));
      if (!promotion) throw new Error("Promotion not found");
      return promotion;
    }
    case "create_mix_match": {
      const promotion = await createPromotion(shop, parseMixMatchInput(args));
      return syncPromotion(shop, promotion.id, []);
    }
    case "create_promotion": {
      const type = asString(args.type) as PromotionType;
      if (!(PROMOTION_TYPES as readonly string[]).includes(type)) {
        throw new Error("Unknown promotion type");
      }
      const promotion = await createPromotion(
        shop,
        parsePromotionCreateInput(args, type),
      );
      return syncPromotion(shop, promotion.id, []);
    }
    case "set_promotion_status": {
      const id = asString(args.id);
      const existing = await getPromotion(shop, id);
      if (!existing) throw new Error("Promotion not found");
      await updatePromotion(shop, id, { status: asString(args.status) });
      return syncPromotion(shop, id, existing.discountIds);
    }
    case "list_coupons":
      return listCoupons(shop);
    case "get_coupon": {
      const coupon = await getCoupon(shop, asString(args.id));
      if (!coupon) throw new Error("Coupon not found");
      return coupon;
    }
    case "create_coupon": {
      const coupon = await createCoupon(shop, parseCouponInput(args));
      return syncCoupon(shop, coupon.id, null);
    }
    case "set_coupon_status": {
      const id = asString(args.id);
      const existing = await getCoupon(shop, id);
      if (!existing) throw new Error("Coupon not found");
      await updateCoupon(shop, id, { status: asString(args.status) });
      return syncCoupon(shop, id, existing.discountId);
    }
    case "get_plan": {
      const plan = await getShopBillingPlan(shop);
      return {
        plan,
        mcp: planAllowsMcp(plan) ? "included" : "pro_required",
        mcpRequiresPro: true,
        bundleBuilders: planIncludesPromotionType(plan, "bundle_builder"),
      };
    }
    case "store_health": {
      const admin = await adminForShop(shop);
      return getShopHealth(admin, shop);
    }
    case "sync_status": {
      const [offers, promotions, coupons] = await Promise.all([
        listOffers(shop),
        listPromotions(shop),
        listCoupons(shop),
      ]);
      return {
        offers: offers.map((offer) => ({
          id: offer.id,
          title: offer.title,
          status: offer.status,
          discountCount: offer.discountIds.length,
        })),
        promotions: promotions.map((promotion) => ({
          id: promotion.id,
          title: promotion.title,
          type: promotion.promotionType,
          status: promotion.status,
          discountCount: promotion.discountIds.length,
        })),
        coupons: coupons.map((coupon) => ({
          id: coupon.id,
          code: coupon.code,
          status: coupon.status,
          synced: Boolean(coupon.discountId),
        })),
      };
    }
    case "assistant": {
      const request = asString(args.request);
      if (!request) {
        throw new Error("request is required");
      }
      const confirm = asBoolean(args.confirm);
      return runAgentRequest(shop, request, {
        confirm,
        tools: MCP_TOOLS.filter((tool) => tool.name !== "assistant"),
        execute: async (toolName, toolArgs, confirmed) => {
          if (toolName === "assistant") {
            return {
              ok: false,
              result: { error: "Recursive assistant calls are not allowed" },
            };
          }
          const safeArgs = await resolveAssistantToolArgs(
            shop,
            toolName,
            toolArgs,
            request,
          );
          delete safeArgs.confirm;
          if (confirmed && WRITE_TOOLS.has(toolName)) {
            safeArgs.confirm = true;
          }
          const result = await callMcpTool(shop, toolName, safeArgs);
          const displayArgs = { ...safeArgs };
          delete displayArgs.confirm;
          return { ...result, arguments: displayArgs };
        },
      });
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
