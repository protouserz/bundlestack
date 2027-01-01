import prisma from "../db.server";
import {
  normalizeBillingPlan,
  type BillingPeriod,
  type BillingPlan,
} from "../billing.plans";
import { invalidateShopProxyCache } from "./proxy-cache.server";
import { resolveTierForActiveSubscriptions } from "../billing.shopify";
import { safeJsonParse } from "../utils/json.server";
import {
  DEFAULT_VARIANT_B_LABEL,
  OFFER_TYPE_BOGO,
  OFFER_TYPE_QUANTITY_BREAK,
  PREVIEW_EXAMPLE_AMOUNT,
  bogoLabel,
  clampExperimentSplit,
  isBogoOffer,
  isCatalogOffer,
  isExperimentEligible,
  isOfferLive,
  isOfferType,
  offerAppliesToProduct,
  parseWidgetLook,
  type BundleOfferInput,
  type DiscountTier,
  type StorefrontPreviewProduct,
  type WidgetLook,
} from "./offer";
import {
  mixPiecesFromNodes,
  type MixCollection,
  type MixPiece,
} from "./promotion.server";

export {
  DEFAULT_BOGO_TIERS,
  DEFAULT_BOGO_TITLE,
  DEFAULT_OFFER_TITLE,
  DEFAULT_QUANTITY_TIERS,
  OFFER_TYPE_BOGO,
  OFFER_TYPE_QUANTITY_BREAK,
  OFFER_TYPES,
  bogoLabel,
  clampExperimentSplit,
  isBogoOffer,
  isCatalogOffer,
  isOfferLive,
  isOfferType,
  offerAppliesToProduct,
  offerDiscountSummary,
  offerScheduleState,
  offerTargeting,
  parseWidgetLook,
} from "./offer";
export type { BundleOfferInput, DiscountTier, OfferType, WidgetLook } from "./offer";

function parseTiers(raw: string): DiscountTier[] {
  return safeJsonParse<DiscountTier[]>(raw, []);
}

function parseProductIds(raw: string): string[] {
  return safeJsonParse<string[]>(raw, []);
}

function parseCollectionIds(raw: string | undefined): string[] {
  return safeJsonParse<string[]>(raw ?? "[]", []);
}

const COLLECTION_GID = /^gid:\/\/shopify\/Collection\/\d+$/;
const PRODUCT_GID = /^gid:\/\/shopify\/Product\/\d+$/;
const MAX_COLLECTION_IDS = 100;

export function serializeOffer(offer: {
  id: string;
  shop: string;
  title: string;
  offerType: string;
  status: string;
  productIds: string;
  collectionIds?: string;
  tiers: string;
  discountIds?: string;
  discountUses?: number;
  revenueGenerated: number;
  widgetLook?: string;
  experimentEnabled?: boolean;
  experimentSplit?: number;
  variantBLabel?: string;
  variantBTiers?: string;
  startsAt?: Date | null;
  endsAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    ...offer,
    productIds: parseProductIds(offer.productIds),
    collectionIds: parseCollectionIds(offer.collectionIds),
    tiers: parseTiers(offer.tiers),
    discountIds: offer.discountIds
      ? safeJsonParse<string[]>(offer.discountIds, [])
      : [],
    widgetLook: parseWidgetLook(safeJsonParse(offer.widgetLook ?? "{}", {})),
    experimentEnabled: Boolean(offer.experimentEnabled),
    experimentSplit: clampExperimentSplit(offer.experimentSplit ?? 50),
    variantBLabel: (offer.variantBLabel ?? "").trim() || DEFAULT_VARIANT_B_LABEL,
    variantBTiers: parseTiers(offer.variantBTiers ?? "[]"),
    startsAt: offer.startsAt ? offer.startsAt.toISOString() : null,
    endsAt: offer.endsAt ? offer.endsAt.toISOString() : null,
  };
}


export async function listOffers(shop: string) {
  const offers = await prisma.bundleOffer.findMany({
    where: { shop },
    orderBy: { updatedAt: "desc" },
  });

  return offers.map(serializeOffer);
}

export async function getOffer(shop: string, id: string) {
  const offer = await prisma.bundleOffer.findFirst({
    where: { shop, id },
  });

  return offer ? serializeOffer(offer) : null;
}

export async function createOffer(shop: string, input: BundleOfferInput) {
  const offer = await prisma.bundleOffer.create({
    data: {
      shop,
      title: input.title,
      offerType: input.offerType ?? OFFER_TYPE_QUANTITY_BREAK,
      status: input.status ?? "draft",
      productIds: JSON.stringify(input.productIds),
      collectionIds: JSON.stringify(input.collectionIds ?? []),
      tiers: JSON.stringify(input.tiers),
      widgetLook: JSON.stringify(parseWidgetLook(input.widgetLook)),
      experimentEnabled: Boolean(input.experimentEnabled),
      experimentSplit: clampExperimentSplit(input.experimentSplit ?? 50),
      variantBLabel: (input.variantBLabel ?? "").trim() || DEFAULT_VARIANT_B_LABEL,
      variantBTiers: JSON.stringify(input.variantBTiers ?? []),
      startsAt: input.startsAt ? new Date(input.startsAt) : null,
      endsAt: input.endsAt ? new Date(input.endsAt) : null,
      discountIds: "[]",
    },
  });
  await invalidateShopProxyCache(shop);
  return serializeOffer(offer);
}

export async function updateOfferDiscountIds(
  shop: string,
  id: string,
  discountIds: string[],
) {
  const result = await prisma.bundleOffer.updateMany({
    where: { id, shop },
    data: { discountIds: JSON.stringify(discountIds) },
  });
  if (result.count === 0) {
    throw new Response("Not found", { status: 404 });
  }

  const offer = await prisma.bundleOffer.findFirst({ where: { shop, id } });
  return offer ? serializeOffer(offer) : null;
}

export async function updateOffer(
  shop: string,
  id: string,
  input: Partial<BundleOfferInput>,
) {
  const existing = await prisma.bundleOffer.findFirst({ where: { shop, id } });
  if (!existing) {
    throw new Response("Not found", { status: 404 });
  }

  const offer = await prisma.bundleOffer.update({
    where: { id },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.offerType !== undefined ? { offerType: input.offerType } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.productIds !== undefined
        ? { productIds: JSON.stringify(input.productIds) }
        : {}),
      ...(input.collectionIds !== undefined
        ? { collectionIds: JSON.stringify(input.collectionIds) }
        : {}),
      ...(input.tiers !== undefined ? { tiers: JSON.stringify(input.tiers) } : {}),
      ...(input.widgetLook !== undefined
        ? { widgetLook: JSON.stringify(parseWidgetLook(input.widgetLook)) }
        : {}),
      ...(input.experimentEnabled !== undefined
        ? { experimentEnabled: Boolean(input.experimentEnabled) }
        : {}),
      ...(input.experimentSplit !== undefined
        ? { experimentSplit: clampExperimentSplit(input.experimentSplit) }
        : {}),
      ...(input.variantBLabel !== undefined
        ? {
            variantBLabel:
              (input.variantBLabel ?? "").trim() || DEFAULT_VARIANT_B_LABEL,
          }
        : {}),
      ...(input.variantBTiers !== undefined
        ? { variantBTiers: JSON.stringify(input.variantBTiers) }
        : {}),
      ...(input.startsAt !== undefined
        ? { startsAt: input.startsAt ? new Date(input.startsAt) : null }
        : {}),
      ...(input.endsAt !== undefined
        ? { endsAt: input.endsAt ? new Date(input.endsAt) : null }
        : {}),
    },
  });
  await invalidateShopProxyCache(shop);
  return serializeOffer(offer);
}

export async function deleteOffer(shop: string, id: string) {
  const offer = await prisma.bundleOffer.findFirst({ where: { shop, id } });
  if (!offer) {
    throw new Response("Not found", { status: 404 });
  }

  return serializeOffer(offer);
}

export async function deleteAllOffers(shop: string) {
  const offers = await listOffers(shop);
  await prisma.bundleOffer.deleteMany({ where: { shop } });
  await invalidateShopProxyCache(shop);
  return offers;
}

export async function removeOfferRecord(shop: string, id: string) {
  const result = await prisma.bundleOffer.deleteMany({
    where: { id, shop },
  });
  if (result.count === 0) {
    throw new Response("Not found", { status: 404 });
  }
  await invalidateShopProxyCache(shop);
}

type AdminGraphql = {
  graphql: (
    query: string,
    options?: { variables?: Record<string, unknown> },
  ) => Promise<Response>;
};

export async function fetchProductCollectionIds(
  admin: AdminGraphql,
  productId: string,
): Promise<string[]> {
  const ids: string[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < 8; page += 1) {
    const response = await admin.graphql(
      `#graphql
        query productCollectionIds($id: ID!, $cursor: String) {
          product(id: $id) {
            collections(first: 100, after: $cursor) {
              nodes {
                id
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }
        }`,
      { variables: { id: productId, cursor } },
    );
    const json = await response.json();
    if (json.errors?.length) {
      throw new Error(
        json.errors.map((error: { message: string }) => error.message).join("; "),
      );
    }

    const connection = json.data?.product?.collections as
      | {
          nodes?: Array<{ id?: string } | null>;
          pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
        }
      | undefined;
    for (const node of connection?.nodes ?? []) {
      if (node?.id) ids.push(node.id);
    }
    if (!connection?.pageInfo?.hasNextPage || !connection.pageInfo.endCursor) {
      break;
    }
    cursor = connection.pageInfo.endCursor;
  }

  return ids;
}

export async function getActiveOffersForProduct(
  shop: string,
  productId: string,
  productCollectionIds: string[] = [],
) {
  const offers = await prisma.bundleOffer.findMany({
    where: { shop, status: "active" },
    orderBy: { updatedAt: "desc" },
  });

  return offers
    .map(serializeOffer)
    .filter(
      (offer) =>
        isOfferLive(offer) &&
        offerAppliesToProduct(offer, productId, productCollectionIds),
    );
}

const MAX_COLLECTION_MIX_PIECES = 24;

const COLLECTION_MIX_PRODUCT_FIELDS = `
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

function productIdsMatch(left: string, right: string) {
  if (left === right) return true;
  const leftNumeric = /Product\/(\d+)/.exec(left)?.[1] ?? left;
  const rightNumeric = /Product\/(\d+)/.exec(right)?.[1] ?? right;
  return leftNumeric === rightNumeric;
}

/** Put the current product first so the collection mix picker starts on this page. */
export function orderCollectionPieces(
  pieces: MixPiece[],
  currentProductId: string,
): MixPiece[] {
  const current = pieces.filter((piece) =>
    productIdsMatch(piece.id, currentProductId),
  );
  const rest = pieces.filter(
    (piece) => !productIdsMatch(piece.id, currentProductId),
  );
  return [...current, ...rest];
}

/**
 * Attach collection products so shoppers can mix items to reach a quantity tier.
 */
export async function attachCollectionOfferPieces<
  T extends {
    offerType: string;
    collectionIds?: string[];
  },
>(
  admin: AdminGraphql,
  offers: T[],
  currentProductId: string,
): Promise<Array<T & { pieces?: MixPiece[]; collections?: MixCollection[] }>> {
  const collectionOffers = offers.filter(
    (offer) =>
      (offer.collectionIds?.length ?? 0) > 0 && !isBogoOffer(offer.offerType),
  );
  if (collectionOffers.length === 0) return offers;

  const piecesByCollection = new Map<string, MixPiece[]>();
  const collectionTitles = new Map<string, string>();
  const collectionIds = [
    ...new Set(
      collectionOffers.flatMap((offer) => offer.collectionIds ?? []),
    ),
  ];

  try {
    for (const collectionId of collectionIds) {
      const response = await admin.graphql(
        `#graphql
          query collectionMixPieces($id: ID!) {
            collection(id: $id) {
              id
              title
              products(first: ${MAX_COLLECTION_MIX_PIECES}) {
                nodes {
                  ${COLLECTION_MIX_PRODUCT_FIELDS}
                }
              }
            }
          }`,
        { variables: { id: collectionId } },
      );
      const json = (await response.json()) as {
        data?: {
          collection?: {
            id?: string | null;
            title?: string | null;
            products?: { nodes?: Array<Parameters<typeof mixPiecesFromNodes>[0][number]> };
          } | null;
        };
      };
      const collection = json.data?.collection;
      collectionTitles.set(
        collectionId,
        collection?.title?.trim() || collectionId,
      );
      piecesByCollection.set(
        collectionId,
        mixPiecesFromNodes(collection?.products?.nodes ?? []),
      );
    }

    const currentGid = currentProductId.startsWith("gid://")
      ? currentProductId
      : `gid://shopify/Product/${currentProductId}`;
    let currentPiece: MixPiece | undefined;
    const knownCurrent = [...piecesByCollection.values()]
      .flat()
      .find((piece) => productIdsMatch(piece.id, currentGid));
    if (!knownCurrent) {
      const response = await admin.graphql(
        `#graphql
          query currentCollectionMixPiece($ids: [ID!]!) {
            nodes(ids: $ids) {
              ... on Product {
                ${COLLECTION_MIX_PRODUCT_FIELDS}
              }
            }
          }`,
        { variables: { ids: [currentGid] } },
      );
      const json = (await response.json()) as {
        data?: { nodes?: Array<Parameters<typeof mixPiecesFromNodes>[0][number]> };
      };
      currentPiece = mixPiecesFromNodes(json.data?.nodes ?? [])[0];
    }

    return offers.map((offer) => {
      if (
        (offer.collectionIds?.length ?? 0) === 0 ||
        isBogoOffer(offer.offerType)
      ) {
        return offer;
      }
      const pieces: MixPiece[] = [];
      const indexById = new Map<string, number>();
      const collections = (offer.collectionIds ?? []).map((collectionId) => ({
        id: collectionId,
        title: collectionTitles.get(collectionId) || collectionId,
      }));
      for (const collectionId of offer.collectionIds ?? []) {
        const title = collectionTitles.get(collectionId) || collectionId;
        for (const piece of piecesByCollection.get(collectionId) ?? []) {
          const existing = indexById.get(piece.id);
          if (existing != null) {
            const current = pieces[existing];
            const ids = current.collectionIds ? [...current.collectionIds] : [];
            if (!ids.includes(collectionId)) ids.push(collectionId);
            pieces[existing] = { ...current, collectionIds: ids };
            continue;
          }
          if (pieces.length >= MAX_COLLECTION_MIX_PIECES) continue;
          indexById.set(piece.id, pieces.length);
          pieces.push({
            ...piece,
            collectionIds: [collectionId],
            collectionTitle: title,
          });
        }
      }
      if (
        currentPiece &&
        !pieces.some((piece) => productIdsMatch(piece.id, currentPiece.id))
      ) {
        pieces.unshift(currentPiece);
        if (pieces.length > MAX_COLLECTION_MIX_PIECES) pieces.pop();
      }
      const ordered = orderCollectionPieces(pieces, currentGid);
      return ordered.length > 1
        ? { ...offer, pieces: ordered, collections }
        : offer;
    });
  } catch {
    return offers;
  }
}

type OfferBadgeFields = {
  minQty: number;
  startingDiscountType: "percentage" | "fixed";
  startingDiscountValue: number;
  discountType: "percentage" | "fixed";
  discountValue: number;
  offerType: string;
  getQty?: number;
  widgetLook?: WidgetLook;
};

export type OfferBadge = OfferBadgeFields & {
  handle: string;
  productId: string;
  catalog?: boolean;
};

function numericProductId(gid: string): string | null {
  const match = /Product\/(\d+)/.exec(gid);
  return match?.[1] ?? null;
}

function badgeFieldsFromOffer(offer: {
  offerType: string;
  tiers: DiscountTier[];
  widgetLook?: WidgetLook;
}): OfferBadgeFields | null {
  const bogo = isBogoOffer(offer.offerType);
  const tiers = [...offer.tiers].sort((a, b) => a.minQty - b.minQty);
  const startingTier = tiers[0];
  if (!startingTier?.minQty) return null;
  if (!bogo && startingTier.discountValue <= 0) return null;

  const best = tiers.reduce((max, tier) =>
    tier.discountValue > max.discountValue ? tier : max,
  );

  return {
    minQty: startingTier.minQty,
    startingDiscountType: startingTier.discountType,
    startingDiscountValue: startingTier.discountValue,
    discountType: best.discountType,
    discountValue: best.discountValue,
    offerType: offer.offerType,
    widgetLook: offer.widgetLook,
    ...(bogo || Number(startingTier.getQty) > 0
      ? { getQty: Math.max(1, Math.floor(Number(startingTier.getQty)) || 1) }
      : {}),
  };
}

function preferBadge(
  existing: OfferBadgeFields | undefined,
  incoming: OfferBadgeFields,
): OfferBadgeFields {
  if (!existing) return incoming;
  const incomingBogo = isBogoOffer(incoming.offerType);
  const existingBogo = isBogoOffer(existing.offerType);
  if (incomingBogo && !existingBogo) return incoming;
  if (existingBogo && !incomingBogo) return existing;
  return incoming.discountValue > existing.discountValue ? incoming : existing;
}

/** Pick overlay copy for catalog-wide vs product-assigned offers. */
export function selectStorefrontBadges(
  offers: Array<{
    offerType: string;
    productIds: string[];
    collectionIds?: string[];
    tiers: DiscountTier[];
    widgetLook?: WidgetLook;
  }>,
): {
  catalog: OfferBadgeFields | null;
  byProductId: Map<string, OfferBadgeFields>;
  byCollectionId: Map<string, OfferBadgeFields>;
} {
  let catalog: OfferBadgeFields | null = null;
  const byProductId = new Map<string, OfferBadgeFields>();
  const byCollectionId = new Map<string, OfferBadgeFields>();

  for (const offer of offers) {
    const entry = badgeFieldsFromOffer(offer);
    if (!entry) continue;

    const collectionIds = offer.collectionIds ?? [];
    if (isCatalogOffer(offer.productIds, collectionIds)) {
      catalog = preferBadge(catalog ?? undefined, entry);
      continue;
    }

    if (collectionIds.length > 0) {
      for (const collectionId of collectionIds) {
        byCollectionId.set(
          collectionId,
          preferBadge(byCollectionId.get(collectionId), entry),
        );
      }
      continue;
    }

    for (const productId of offer.productIds) {
      byProductId.set(productId, preferBadge(byProductId.get(productId), entry));
    }
  }

  return { catalog, byProductId, byCollectionId };
}

async function fetchCollectionProductBadges(
  admin: AdminGraphql,
  collectionId: string,
): Promise<Array<{ id: string; handle: string }>> {
  const products: Array<{ id: string; handle: string }> = [];
  let cursor: string | null = null;

  for (let page = 0; page < 8; page += 1) {
    const response = await admin.graphql(
      `#graphql
        query collectionProductBadges($id: ID!, $cursor: String) {
          collection(id: $id) {
            products(first: 100, after: $cursor) {
              nodes {
                id
                handle
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }
        }`,
      { variables: { id: collectionId, cursor } },
    );
    const json = await response.json();
    if (json.errors?.length) {
      throw new Error(
        json.errors.map((error: { message: string }) => error.message).join("; "),
      );
    }

    const connection = json.data?.collection?.products as
      | {
          nodes?: Array<{ id?: string; handle?: string } | null>;
          pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
        }
      | undefined;
    for (const node of connection?.nodes ?? []) {
      if (node?.id && node.handle) {
        products.push({ id: node.id, handle: node.handle });
      }
    }
    if (!connection?.pageInfo?.hasNextPage || !connection.pageInfo.endCursor) {
      break;
    }
    cursor = connection.pageInfo.endCursor;
  }

  return products;
}

/**
 * Badge data for every product covered by an active offer, keyed by product
 * handle so the storefront overlay can match product-card links.
 */
export async function getActiveOfferBadges(
  shop: string,
  admin: { graphql: (query: string, options?: { variables?: Record<string, unknown> }) => Promise<Response> },
): Promise<OfferBadge[]> {
  const offers = await prisma.bundleOffer.findMany({
    where: { shop, status: "active" },
    orderBy: { updatedAt: "desc" },
  });

  const {
    catalog,
    byProductId: bestByProduct,
    byCollectionId,
  } = selectStorefrontBadges(
    offers.map(serializeOffer).filter((offer) => isOfferLive(offer)),
  );

  for (const [collectionId, entry] of byCollectionId) {
    const products = await fetchCollectionProductBadges(admin, collectionId);
    for (const product of products) {
      bestByProduct.set(
        product.id,
        preferBadge(bestByProduct.get(product.id), entry),
      );
    }
  }

  const productIds = [...bestByProduct.keys()];
  if (productIds.length === 0 && !catalog) return [];

  const badges: OfferBadge[] = [];
  if (catalog) {
    badges.push({
      handle: "",
      productId: "",
      catalog: true,
      ...catalog,
    });
  }

  if (productIds.length === 0) return badges;

  const response = await admin.graphql(
    `#graphql
      query productHandles($ids: [ID!]!) {
        nodes(ids: $ids) {
          ... on Product {
            id
            handle
          }
        }
      }`,
    { variables: { ids: productIds } },
  );

  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors.map((e: { message: string }) => e.message).join("; "));
  }

  const nodes: Array<{ id?: string; handle?: string } | null> =
    json.data?.nodes ?? [];

  for (const node of nodes) {
    if (!node?.id || !node.handle) continue;
    const entry = bestByProduct.get(node.id);
    if (!entry) continue;
    badges.push({
      handle: node.handle,
      productId: numericProductId(node.id) ?? node.id,
      ...entry,
    });
  }

  return badges;
}

export async function getShopStats(
  shop: string,
  offersInput?: Awaited<ReturnType<typeof listOffers>>,
) {
  const offers =
    offersInput ??
    (await prisma.bundleOffer.findMany({ where: { shop } }));

  const activeOffers = offers.filter((o) => isOfferLive(o)).length;
  const totalDiscountUses = offers.reduce(
    (sum, o) => sum + (o.discountUses ?? 0),
    0,
  );
  const settings = await getShopSettings(shop);

  return {
    totalOffers: offers.length,
    activeOffers,
    totalDiscountUses,
    totalRevenue: totalDiscountUses,
    billingPlan: settings.billingPlan,
  };
}

export async function getShopSettings(shop: string) {
  return prisma.shopSettings.upsert({
    where: { shop },
    create: { shop },
    update: {},
  });
}

export async function getShopBillingPlan(shop: string): Promise<BillingPlan> {
  const settings = await prisma.shopSettings.findUnique({
    where: { shop },
    select: { billingPlan: true },
  });
  return settings ? normalizeBillingPlan(settings.billingPlan) : "free";
}

export async function setShopBillingPlan(shop: string, plan: BillingPlan) {
  const normalized = normalizeBillingPlan(plan);
  const settings = await prisma.shopSettings.upsert({
    where: { shop },
    create: { shop, billingPlan: normalized, pendingBillingPlan: "" },
    update: { billingPlan: normalized },
  });
  await invalidateShopProxyCache(shop);
  return settings;
}

/**
 * Pending values store the selected interval for annual plans as
 * "<plan>:annual" so the approval banner can recreate the same charge.
 */
export function encodePendingBillingPlan(
  plan: BillingPlan | "",
  period: BillingPeriod = "monthly",
): string {
  if (!plan) return "";
  const normalized = normalizeBillingPlan(plan);
  if (normalized === "free") return "";
  return period === "annual" ? `${normalized}:annual` : normalized;
}

export async function setPendingBillingPlan(
  shop: string,
  plan: BillingPlan | "",
  period: BillingPeriod = "monthly",
) {
  const pending = encodePendingBillingPlan(plan, period);
  return prisma.shopSettings.upsert({
    where: { shop },
    create: { shop, pendingBillingPlan: pending },
    update: { pendingBillingPlan: pending },
  });
}

export async function clearPendingBillingPlan(shop: string) {
  return setPendingBillingPlan(shop, "");
}

export function resolveBillingPlan(
  activeSubscriptionNames: string[],
): BillingPlan {
  return resolveTierForActiveSubscriptions(activeSubscriptionNames);
}

export function resolveCurrentBillingPlan({
  activeSubscriptionNames,
  storedPlan,
}: {
  activeSubscriptionNames: string[];
  /** @deprecated Ignored — never trust query params to set plan. */
  planHandle?: string | null;
  /** @deprecated Ignored — never trust query params to set plan. */
  chargeId?: string | null;
  storedPlan: BillingPlan;
}): BillingPlan {
  const fromSubscriptions = resolveBillingPlan(activeSubscriptionNames);
  if (fromSubscriptions !== "free") {
    return fromSubscriptions;
  }

  // No verified paid subscription from Shopify. Do not upgrade from
  // plan_handle / charge_id — those are attacker-controlled. Keep the
  // stored plan so a transient empty billing.check() does not wipe a
  // legitimate paid tier; cancellations are applied via the subscriptions
  // webhook which writes an authoritative plan.
  return normalizeBillingPlan(storedPlan);
}

export function resolvePendingBillingPeriod(
  pendingBillingPlan: string,
): BillingPeriod {
  return pendingBillingPlan.endsWith(":annual") ? "annual" : "monthly";
}

export function resolvePendingBillingPlan(
  pendingBillingPlan: string,
): BillingPlan | null {
  if (!pendingBillingPlan) return null;
  const tierPart = pendingBillingPlan.replace(/:annual$/, "");
  const normalized = normalizeBillingPlan(tierPart);
  return normalized === "free" ? null : normalized;
}

export async function ensureShopSettings(shop: string) {
  return prisma.shopSettings.upsert({
    where: { shop },
    create: { shop },
    update: {},
  });
}

export async function setOnboardingDone(shop: string, done = true) {
  return prisma.shopSettings.upsert({
    where: { shop },
    create: { shop, onboardingDone: done },
    update: { onboardingDone: done },
  });
}

/**
 * Claim the one-time review prompt once the shop has its first discounted
 * checkout. Returns true only for the request that flips the flag.
 */
export async function claimReviewPrompt(shop: string): Promise<boolean> {
  const result = await prisma.shopSettings.updateMany({
    where: { shop, reviewPrompted: false },
    data: { reviewPrompted: true },
  });
  return result.count > 0;
}

function parseVariantBTiers(raw: string): DiscountTier[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Response("Invalid Variant B tier data", { status: 400 });
  }
  if (!Array.isArray(parsed)) {
    throw new Response("Invalid Variant B tier data", { status: 400 });
  }
  if (parsed.length === 0) {
    throw new Response("Variant B needs at least one quantity tier", {
      status: 400,
    });
  }
  return parsed.map((tier, index) => {
    if (!tier || typeof tier !== "object") {
      throw new Response(
        `Variant B tier ${index + 1}: invalid configuration`,
        { status: 400 },
      );
    }
    const record = tier as Record<string, unknown>;
    const minQty = Number(record.minQty);
    const discountValue = Number(record.discountValue);
    const discountType = String(record.discountType ?? "percentage");
    const label =
      typeof record.label === "string" ? record.label.trim() : undefined;
    const badge =
      typeof record.badge === "string"
        ? record.badge.trim().slice(0, 40)
        : undefined;
    if (!Number.isInteger(minQty) || minQty < 2) {
      throw new Response(
        `Variant B tier ${index + 1}: minimum quantity must be an integer of 2 or more`,
        { status: 400 },
      );
    }
    if (discountType !== "percentage" && discountType !== "fixed") {
      throw new Response(
        `Variant B tier ${index + 1}: discount type must be percentage or fixed`,
        { status: 400 },
      );
    }
    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      throw new Response(
        `Variant B tier ${index + 1}: discount value must be a positive number`,
        { status: 400 },
      );
    }
    if (discountType === "percentage" && discountValue > 50) {
      throw new Response(
        `Variant B tier ${index + 1}: percentage discount cannot exceed 50%`,
        { status: 400 },
      );
    }
    if (discountType === "fixed" && discountValue > 100_000) {
      throw new Response(
        `Variant B tier ${index + 1}: fixed discount is unreasonably large`,
        { status: 400 },
      );
    }
    return {
      minQty,
      discountType,
      discountValue,
      ...(label ? { label } : {}),
      ...(badge ? { badge } : {}),
    };
  });
}

export function parseOfferForm(formData: FormData): BundleOfferInput {
  const title = String(formData.get("title") ?? "").trim();
  const status = String(formData.get("status") ?? "draft");
  const offerType = String(formData.get("offerType") ?? OFFER_TYPE_QUANTITY_BREAK);
  const productIdsRaw = String(formData.get("productIds") ?? "");
  const collectionIdsRaw = String(formData.get("collectionIds") ?? "");
  const tiersRaw = String(formData.get("tiers") ?? "[]");
  const targeting = String(formData.get("targeting") ?? "").trim();
  const startsAtRaw = String(formData.get("startsAt") ?? "").trim();
  const endsAtRaw = String(formData.get("endsAt") ?? "").trim();
  const allProducts =
    targeting === "all" ||
    formData.get("allProducts") === "on" ||
    formData.get("allProducts") === "true" ||
    formData.get("allProducts") === "1";
  const collectionsOnly = targeting === "collections";

  const productIds =
    allProducts || collectionsOnly
      ? []
      : productIdsRaw
          .split(/[\n,]/)
          .map((id) => id.trim())
          .filter(Boolean);
  const collectionIds = collectionsOnly
    ? collectionIdsRaw
        .split(/[\n,]/)
        .map((id) => id.trim())
        .filter(Boolean)
    : [];

  let rawTiers: unknown;
  try {
    rawTiers = JSON.parse(tiersRaw);
  } catch {
    throw new Response("Invalid tier data", { status: 400 });
  }

  if (!title) {
    throw new Response("Title is required", { status: 400 });
  }

  if (!["draft", "active", "paused"].includes(status)) {
    throw new Response("Invalid offer status", { status: 400 });
  }

  if (!isOfferType(offerType)) {
    throw new Response("Invalid offer type", { status: 400 });
  }

  if (collectionsOnly && collectionIds.length === 0) {
    throw new Response("Select at least one collection", { status: 400 });
  }

  if (!allProducts && !collectionsOnly && productIds.length === 0) {
    throw new Response("Select at least one product", { status: 400 });
  }

  if (collectionIds.length > MAX_COLLECTION_IDS) {
    throw new Response("Select at most 100 collections", { status: 400 });
  }

  for (const id of productIds) {
    if (!PRODUCT_GID.test(id)) {
      throw new Response(
        `Invalid product ID "${id}". Use the product picker — theme or collection IDs are not supported.`,
        { status: 400 },
      );
    }
  }

  for (const id of collectionIds) {
    if (!COLLECTION_GID.test(id)) {
      throw new Response(
        `Invalid collection ID "${id}". Use the collection picker.`,
        { status: 400 },
      );
    }
  }

  if (!Array.isArray(rawTiers) || rawTiers.length === 0) {
    throw new Response(
      offerType === OFFER_TYPE_BOGO
        ? "Buy and get quantities are required"
        : "At least one quantity tier is required",
      { status: 400 },
    );
  }

  const widgetLook = parseWidgetLook({
    heading: formData.get("widgetHeading"),
    matchTheme: formData.get("widgetMatchTheme"),
    accent: formData.get("widgetAccent"),
    background: formData.get("widgetBackground"),
    textColor: formData.get("widgetTextColor"),
    selectedBackground: formData.get("widgetSelectedBackground"),
    layout: formData.get("widgetLayout"),
    placement: formData.get("widgetPlacement"),
    mixStyle: formData.get("widgetMixStyle"),
    subscription: formData.get("subscription"),
  });

  if (offerType === OFFER_TYPE_BOGO) {
    const record = rawTiers[0];
    if (!record || typeof record !== "object") {
      throw new Response("Invalid BOGO configuration", { status: 400 });
    }

    const data = record as Record<string, unknown>;
    const buyQty = Number(data.minQty);
    const getQty = Number(data.getQty ?? 1);

    if (!Number.isInteger(buyQty) || buyQty < 1 || buyQty > 10) {
      throw new Response("Buy quantity must be a whole number from 1 to 10", {
        status: 400,
      });
    }
    if (!Number.isInteger(getQty) || getQty < 1 || getQty > 10) {
      throw new Response("Get quantity must be a whole number from 1 to 10", {
        status: 400,
      });
    }

    return {
      title,
      status,
      offerType,
      productIds,
      collectionIds,
      widgetLook,
      experimentEnabled: false,
      experimentSplit: 50,
      variantBLabel: DEFAULT_VARIANT_B_LABEL,
      variantBTiers: [],
      tiers: [
        {
          minQty: buyQty,
          getQty,
          discountType: "percentage",
          discountValue: 100,
          label: bogoLabel(buyQty, getQty),
        },
      ],
    };
  }

  const tiers: DiscountTier[] = rawTiers.map((tier, index) => {
    if (!tier || typeof tier !== "object") {
      throw new Response(`Invalid tier at position ${index + 1}`, { status: 400 });
    }

    const record = tier as Record<string, unknown>;
    const minQty = Number(record.minQty);
    const discountValue = Number(record.discountValue);
    const discountType = String(record.discountType ?? "");
    const label =
      typeof record.label === "string" ? record.label.trim() : undefined;
    const badge =
      typeof record.badge === "string"
        ? record.badge.trim().slice(0, 40)
        : undefined;

    if (!Number.isInteger(minQty) || minQty < 2) {
      throw new Response(
        `Tier ${index + 1}: minimum quantity must be an integer of 2 or more`,
        { status: 400 },
      );
    }

    if (discountType !== "percentage" && discountType !== "fixed") {
      throw new Response(
        `Tier ${index + 1}: discount type must be percentage or fixed`,
        { status: 400 },
      );
    }

    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      throw new Response(
        `Tier ${index + 1}: discount value must be a positive number`,
        { status: 400 },
      );
    }

    if (discountType === "percentage" && discountValue > 50) {
      throw new Response(
        `Tier ${index + 1}: percentage discount cannot exceed 50%`,
        { status: 400 },
      );
    }

    if (discountType === "fixed" && discountValue > 100_000) {
      throw new Response(
        `Tier ${index + 1}: fixed discount is unreasonably large`,
        { status: 400 },
      );
    }

    return {
      minQty,
      discountType,
      discountValue,
      ...(label ? { label } : {}),
      ...(badge ? { badge } : {}),
    };
  });

  const startsAt = startsAtRaw ? new Date(startsAtRaw) : null;
  const endsAt = endsAtRaw ? new Date(endsAtRaw) : null;
  if (startsAt && Number.isNaN(startsAt.getTime())) {
    throw new Response("Invalid start date", { status: 400 });
  }
  if (endsAt && Number.isNaN(endsAt.getTime())) {
    throw new Response("Invalid end date", { status: 400 });
  }
  if (startsAt && endsAt && endsAt <= startsAt) {
    throw new Response("End date must be after start date", { status: 400 });
  }

  const experimentRequested =
    formData.get("experimentEnabled") === "on" ||
    formData.get("experimentEnabled") === "true" ||
    formData.get("experimentEnabled") === "1";
  const experimentEnabled =
    experimentRequested && isExperimentEligible(offerType);
  let experimentSplit = 50;
  if (experimentEnabled) {
    const splitRaw = formData.get("experimentSplit");
    experimentSplit = clampExperimentSplit(splitRaw ?? 50);
    if (
      splitRaw !== null &&
      String(splitRaw).trim() !== "" &&
      !Number.isFinite(Number(splitRaw))
    ) {
      throw new Response("Variant B traffic split must be a number", {
        status: 400,
      });
    }
  }
  const variantBLabelRaw = String(formData.get("variantBLabel") ?? "").trim();
  const variantBLabel = variantBLabelRaw.slice(0, 40) || DEFAULT_VARIANT_B_LABEL;
  const variantBTiers = experimentEnabled
    ? parseVariantBTiers(String(formData.get("variantBTiers") ?? "[]"))
    : [];

  return {
    title,
    status,
    offerType,
    productIds,
    collectionIds,
    tiers,
    widgetLook,
    experimentEnabled,
    experimentSplit,
    variantBLabel,
    variantBTiers,
    startsAt,
    endsAt,
  };
}

export async function cleanupShopData(shop: string) {
  await prisma.bundleOffer.deleteMany({ where: { shop } });
  await prisma.promotion.deleteMany({ where: { shop } });
  await prisma.coupon.deleteMany({ where: { shop } });
  await prisma.shopSettings.deleteMany({ where: { shop } });
  await invalidateShopProxyCache(shop);
}

/** Drop OAuth sessions only — keep offers/settings for a possible reinstall. */
export async function clearShopSessions(shop: string) {
  await prisma.session.deleteMany({ where: { shop } });
  const { revokeAllShopMcpTokens } = await import("../mcp/auth.server");
  await revokeAllShopMcpTokens(shop);
}

/**
 * Full shop erasure for GDPR `shop/redact` (and similar).
 * Offers/settings are intentionally NOT deleted on `app/uninstalled` so a
 * quick reinstall after a deploy or accidental uninstall can restore them.
 * Shopify still requires complete deletion when `shop/redact` arrives (~48h).
 */
export async function redactShopRecords(shop: string) {
  await cleanupShopData(shop);
  await clearShopSessions(shop);
  const { deleteShopMcpRecords } = await import("../mcp/auth.server");
  await deleteShopMcpRecords(shop);
}

export async function listOffersRaw(shop: string) {
  return prisma.bundleOffer.findMany({ where: { shop } });
}

export async function fetchProductTitles(
  admin: { graphql: (query: string, options?: { variables?: Record<string, unknown> }) => Promise<Response> },
  productIds: string[],
) {
  if (productIds.length === 0) return [];

  const response = await admin.graphql(
    `#graphql
      query productTitles($ids: [ID!]!) {
        nodes(ids: $ids) {
          ... on Product {
            id
            title
            featuredMedia {
              ... on MediaImage {
                image {
                  url
                  altText
                }
              }
            }
          }
        }
      }`,
    { variables: { ids: productIds } },
  );

  const json = await response.json();
  const nodes = json.data?.nodes ?? [];

  type ProductNode = {
    id?: string;
    title?: string;
    featuredMedia?: {
      image?: { url?: string; altText?: string | null } | null;
    } | null;
  } | null;

  const byId = new Map<
    string,
    { id: string; title: string; imageUrl?: string; imageAlt?: string }
  >();

  for (const node of nodes as ProductNode[]) {
    if (!node?.id) continue;
    const image = node.featuredMedia?.image;
    byId.set(node.id, {
      id: node.id,
      title: node.title || node.id,
      ...(image?.url
        ? {
            imageUrl: image.url,
            ...(image.altText ? { imageAlt: image.altText } : {}),
          }
        : {}),
    });
  }

  // Preserve the offer's product order; fall back to the GID if a product
  // was deleted in Shopify but is still referenced on the offer.
  return productIds.map(
    (id) => byId.get(id) ?? { id, title: id },
  );
}

export async function fetchCollectionTitles(
  admin: AdminGraphql,
  collectionIds: string[],
) {
  if (collectionIds.length === 0) return [];

  const response = await admin.graphql(
    `#graphql
      query collectionTitles($ids: [ID!]!) {
        nodes(ids: $ids) {
          ... on Collection {
            id
            title
            image {
              url
              altText
            }
          }
        }
      }`,
    { variables: { ids: collectionIds } },
  );

  const json = await response.json();
  const nodes = json.data?.nodes ?? [];

  type CollectionNode = {
    id?: string;
    title?: string;
    image?: { url?: string; altText?: string | null } | null;
  } | null;

  const byId = new Map<
    string,
    { id: string; title: string; imageUrl?: string; imageAlt?: string }
  >();

  for (const node of nodes as CollectionNode[]) {
    if (!node?.id) continue;
    byId.set(node.id, {
      id: node.id,
      title: node.title || node.id,
      ...(node.image?.url
        ? {
            imageUrl: node.image.url,
            ...(node.image.altText ? { imageAlt: node.image.altText } : {}),
          }
        : {}),
    });
  }

  return collectionIds.map((id) => byId.get(id) ?? { id, title: id });
}

export type OfferThumbnail = {
  imageUrl: string;
  imageAlt: string;
};

/**
 * Returns a thumbnail for each offer using the first assigned product's
 * featured image. Missing/deleted products leave that offer without a thumb.
 */
export async function fetchOfferThumbnails(
  admin: {
    graphql: (
      query: string,
      options?: { variables?: Record<string, unknown> },
    ) => Promise<Response>;
  },
  offers: Array<{ id: string; productIds: string[]; collectionIds?: string[] }>,
): Promise<Record<string, OfferThumbnail>> {
  const firstProductIds = [
    ...new Set(
      offers
        .map((offer) => offer.productIds[0])
        .filter((id): id is string => Boolean(id)),
    ),
  ];
  const firstCollectionIds = [
    ...new Set(
      offers
        .filter((offer) => offer.productIds.length === 0)
        .map((offer) => offer.collectionIds?.[0])
        .filter((id): id is string => Boolean(id)),
    ),
  ];

  const thumbnails: Record<string, OfferThumbnail> = {};

  if (firstProductIds.length > 0) {
    const products = await fetchProductTitles(admin, firstProductIds);
    const byProductId = new Map(products.map((product) => [product.id, product]));
    for (const offer of offers) {
      const product = offer.productIds[0]
        ? byProductId.get(offer.productIds[0])
        : undefined;
      if (!product?.imageUrl) continue;
      thumbnails[offer.id] = {
        imageUrl: product.imageUrl,
        imageAlt: product.imageAlt || product.title,
      };
    }
  }

  if (firstCollectionIds.length > 0) {
    const collections = await fetchCollectionTitles(admin, firstCollectionIds);
    const byCollectionId = new Map(
      collections.map((collection) => [collection.id, collection]),
    );
    for (const offer of offers) {
      if (thumbnails[offer.id] || offer.productIds.length > 0) continue;
      const collection = offer.collectionIds?.[0]
        ? byCollectionId.get(offer.collectionIds[0])
        : undefined;
      if (!collection?.imageUrl) continue;
      thumbnails[offer.id] = {
        imageUrl: collection.imageUrl,
        imageAlt: collection.imageAlt || collection.title,
      };
    }
  }

  return thumbnails;
}

const PREVIEW_PRODUCT_FIELDS = `
  title
  handle
  onlineStoreUrl
  featuredMedia {
    ... on MediaImage {
      image {
        url
        altText
      }
    }
  }
  priceRangeV2 {
    minVariantPrice {
      amount
      currencyCode
    }
  }
`;

export type PreviewProductNode = {
  title?: string | null;
  handle?: string | null;
  onlineStoreUrl?: string | null;
  featuredMedia?: {
    image?: { url?: string; altText?: string | null } | null;
  } | null;
  priceRangeV2?: {
    minVariantPrice?: {
      amount?: string | null;
      currencyCode?: string | null;
    } | null;
  } | null;
};

export function previewProductFromNode(
  node: PreviewProductNode | null | undefined,
  shop?: string,
): StorefrontPreviewProduct | null {
  const handle = node?.handle?.trim();
  if (!node || !handle) return null;

  const amount = Number(node.priceRangeV2?.minVariantPrice?.amount);
  const currencyCode =
    node.priceRangeV2?.minVariantPrice?.currencyCode?.trim() || "USD";
  const image = node.featuredMedia?.image;
  const shopHost = shop
    ?.replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
  const fallbackStorefront =
    shopHost && handle ? `https://${shopHost}/products/${handle}` : undefined;
  const storefrontUrl = node.onlineStoreUrl || fallbackStorefront;

  return {
    title: node.title?.trim() || handle,
    handle,
    exampleAmount:
      Number.isFinite(amount) && amount > 0 ? amount : PREVIEW_EXAMPLE_AMOUNT,
    currencyCode,
    ...(image?.url
      ? {
          imageUrl: image.url,
          imageAlt: image.altText?.trim() || node.title?.trim() || handle,
        }
      : {}),
    ...(storefrontUrl ? { storefrontUrl } : {}),
  };
}

function pickPreviewProduct(
  nodes: Array<PreviewProductNode | null | undefined>,
  shop?: string,
): StorefrontPreviewProduct | null {
  const mapped = nodes
    .map((node) => previewProductFromNode(node, shop))
    .filter((product): product is StorefrontPreviewProduct => Boolean(product));
  return mapped.find((product) => product.imageUrl) ?? mapped[0] ?? null;
}

/**
 * Product used in the in-app storefront preview and theme-editor deep link.
 * Prefers an offer-assigned product; otherwise the first active catalog product.
 */
export async function fetchPreviewProduct(
  admin: {
    graphql: (
      query: string,
      options?: { variables?: Record<string, unknown> },
    ) => Promise<Response>;
  },
  shop: string,
  productIds: string[] = [],
  collectionIds: string[] = [],
): Promise<StorefrontPreviewProduct | null> {
  try {
    const assignedId = productIds.find(Boolean);
    if (assignedId) {
      const response = await admin.graphql(
        `#graphql
          query previewAssignedProduct($id: ID!) {
            product(id: $id) {
              ${PREVIEW_PRODUCT_FIELDS}
            }
          }`,
        { variables: { id: assignedId } },
      );
      const json = await response.json();
      const assigned = previewProductFromNode(json.data?.product, shop);
      if (assigned) return assigned;
    }

    const collectionId = collectionIds.find(Boolean);
    if (collectionId) {
      const response = await admin.graphql(
        `#graphql
          query previewCollectionProduct($id: ID!) {
            collection(id: $id) {
              products(first: 12) {
                nodes {
                  ${PREVIEW_PRODUCT_FIELDS}
                }
              }
            }
          }`,
        { variables: { id: collectionId } },
      );
      const json = await response.json();
      const fromCollection = pickPreviewProduct(
        json.data?.collection?.products?.nodes ?? [],
        shop,
      );
      if (fromCollection) return fromCollection;
    }

    const response = await admin.graphql(
      `#graphql
        query previewCatalogProduct {
          products(first: 12, query: "status:active") {
            nodes {
              ${PREVIEW_PRODUCT_FIELDS}
            }
          }
        }`,
    );
    const json = await response.json();
    return pickPreviewProduct(json.data?.products?.nodes ?? [], shop);
  } catch {
    return null;
  }
}
