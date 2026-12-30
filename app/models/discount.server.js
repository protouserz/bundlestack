import {
  listAllAutomaticDiscountNodes,
  normalizeDiscountNodeId,
  toDiscountAutomaticNodeId,
} from "../utils/graphql.server";
import { isBogoOffer } from "./offer";

const FUNCTION_HANDLE = "bundlestack-qb-discount";
const METAFIELD_NAMESPACE = "$app:bundlestack-qb-discount";
const METAFIELD_KEY = "function-configuration";
const FUNCTION_VARIABLES_KEY = "function-variables";

function discountSchedule(offer) {
  const now = new Date();
  const requestedStart = offer.startsAt ? new Date(offer.startsAt) : now;
  const startsAt =
    Number.isNaN(requestedStart.getTime()) || requestedStart < now
      ? now
      : requestedStart;
  const requestedEnd = offer.endsAt ? new Date(offer.endsAt) : null;
  const endsAt =
    requestedEnd && !Number.isNaN(requestedEnd.getTime())
      ? requestedEnd.toISOString()
      : null;

  return { startsAt: startsAt.toISOString(), endsAt };
}

function percentageTiers(offer) {
  return offer.tiers.filter((tier) => tier.discountType === "percentage");
}

function normalizedPercentageTiers(tiers = []) {
  return tiers
    .filter((tier) => tier.discountType === "percentage")
    .map((tier) => ({
      minQty: tier.minQty,
      discountValue: Math.min(50, Math.max(0, tier.discountValue)),
    }));
}

function canSyncOfferDiscounts(offer) {
  return isBogoOffer(offer.offerType) || percentageTiers(offer).length > 0;
}

function combinesWithForOffer(offer) {
  return {
    orderDiscounts: true,
    // BOGO must not stack with the catalog quantity-break on the same line —
    // Shopify drops the free unit. Let checkout pick the better product discount.
    productDiscounts: !isBogoOffer(offer.offerType),
    shippingDiscounts: true,
  };
}

export function appDiscountTitle(offer) {
  const name = offer.title.trim() || "Volume discount";

  return `BundleStack ${offer.id} · ${name}`;
}

/** Titles we used before migrating to a single App Function discount per offer. */
function plannedLegacyBasicTitles(offer) {
  const name = offer.title.trim() || "Volume discount";

  return new Set(
    percentageTiers(offer).map(
      (tier) => `Buy ${tier.minQty}+, save ${tier.discountValue}% · ${name}`,
    ),
  );
}

export function isOfferDiscountTitle(
  title,
  offer,
  plannedTitles = plannedLegacyBasicTitles(offer),
) {
  const normalized = title.toLowerCase();
  const marker = `bundlestack ${offer.id}`.toLowerCase();

  // Only match titles this app owns: the stable BundleStack marker, the
  // exact legacy Basic titles we planned for this offer, or the known
  // pre-marker "Buy more, save more · Buy …" pattern. Never match bare
  // offer.title prefixes (e.g. "Sale" would delete unrelated discounts).
  return (
    normalized.startsWith(marker) ||
    normalized.startsWith("buy more, save more · buy") ||
    plannedTitles.has(title)
  );
}

function assertGraphqlOk(json, context) {
  if (json.errors?.length) {
    throw new Error(
      `${context}: ${json.errors.map((error) => error.message).join(", ")}`,
    );
  }
}

export function functionConfigurationValue(offer) {
  if (isBogoOffer(offer.offerType)) {
    const tier = offer.tiers[0];
    const buyQuantity = Math.max(1, Math.floor(Number(tier?.minQty) || 1));
    const getQuantity = Math.max(1, Math.floor(Number(tier?.getQty) || 1));

    return JSON.stringify({
      type: "bogo",
      productIds: offer.productIds,
      collectionIds: offer.collectionIds ?? [],
      buyQuantity,
      getQuantity,
    });
  }

  const tiers = normalizedPercentageTiers(percentageTiers(offer));
  const variantBTiers = offer.experimentEnabled
    ? normalizedPercentageTiers(offer.variantBTiers)
    : [];
  const subscription = offer.widgetLook?.subscription;
  const subscriptionDiscount =
    subscription?.enabled === true
      ? Math.min(
          50,
          Math.max(0, Math.round(Number(subscription.discountValue) || 0)),
        )
      : 0;

  return JSON.stringify({
    productIds: offer.productIds,
    collectionIds: offer.collectionIds ?? [],
    tiers,
    ...(variantBTiers.length > 0
      ? {
          experiment: {
            id: offer.id,
            label: offer.variantBLabel ?? "Variant B",
            variantBTiers,
          },
        }
      : {}),
    ...(subscriptionDiscount > 0 ? { subscriptionDiscount } : {}),
  });
}

/** Input-query variables only. Product ID lists stay in function-configuration. */
export function functionVariablesValue(collectionIds = []) {
  return JSON.stringify({
    collectionIds,
  });
}

function discountFunctionMetafields(configurationValue, collectionIds = []) {
  return [
    {
      namespace: METAFIELD_NAMESPACE,
      key: METAFIELD_KEY,
      type: "json",
      value: configurationValue,
    },
    {
      namespace: METAFIELD_NAMESPACE,
      key: FUNCTION_VARIABLES_KEY,
      type: "json",
      value: functionVariablesValue(collectionIds),
    },
  ];
}

export async function setDiscountFunctionMetafields(
  admin,
  discountId,
  configurationValue,
  collectionIds = [],
) {
  const ownerId = toDiscountAutomaticNodeId(discountId);
  const response = await admin.graphql(
    `#graphql
      mutation setDiscountFunctionMetafields($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            key
          }
          userErrors {
            field
            message
          }
        }
      }`,
    {
      variables: {
        metafields: discountFunctionMetafields(
          configurationValue,
          collectionIds,
        ).map((metafield) => ({
          ...metafield,
          ownerId,
        })),
      },
    },
  );
  const json = await response.json();

  assertGraphqlOk(json, "metafieldsSet");
  const payload = json.data?.metafieldsSet;
  const userErrors = payload?.userErrors ?? [];

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(", "));
  }
}

export async function deleteShopifyDiscounts(admin, discountIds) {
  for (const id of discountIds) {
    if (!id) continue;
    const response = await admin.graphql(
      `#graphql
        mutation discountAutomaticDelete($id: ID!) {
          discountAutomaticDelete(id: $id) {
            deletedAutomaticDiscountId
            userErrors {
              field
              message
            }
          }
        }`,
      { variables: { id: toDiscountAutomaticNodeId(id) } },
    );
    const json = await response.json();

    assertGraphqlOk(json, "discountAutomaticDelete");
    const payload = json.data?.discountAutomaticDelete;
    const userErrors = payload?.userErrors ?? [];

    if (userErrors.length > 0) {
      const onlyMissing = userErrors.every((error) =>
        /not found|does not exist/i.test(error.message),
      );

      if (!onlyMissing) {
        throw new Error(userErrors.map((error) => error.message).join(", "));
      }
    }
  }
}

async function findOfferDiscountNodes(admin, offer) {
  const plannedTitles = plannedLegacyBasicTitles(offer);
  const nodes = await listAllAutomaticDiscountNodes(admin);

  return nodes.filter(
    (node) =>
      node.title && isOfferDiscountTitle(node.title, offer, plannedTitles),
  );
}

async function deleteOrphanedOfferDiscounts(admin, offer) {
  const offerNodes = await findOfferDiscountNodes(admin, offer);

  await deleteShopifyDiscounts(
    admin,
    offerNodes.map((node) => node.id),
  );
}

async function ensureQuantityBreakFunctionAvailable(admin) {
  const response = await admin.graphql(
    `#graphql
      query quantityBreakFunctions($first: Int!) {
        shopifyFunctions(first: $first, apiType: "discount") {
          nodes {
            id
            handle
            title
            apiType
          }
        }
      }`,
    { variables: { first: 50 } },
  );
  const json = await response.json();

  assertGraphqlOk(json, "shopifyFunctions");
  const nodes = json.data?.shopifyFunctions?.nodes ?? [];
  const match =
    nodes.find((node) => node.handle === FUNCTION_HANDLE) ??
    nodes.find((node) =>
      (node.title ?? "").toLowerCase().includes("quantity break"),
    );

  if (!match?.handle && !match?.id) {
    const available = nodes
      .map((node) => node.handle || node.title || node.id)
      .filter(Boolean)
      .join(", ");

    throw new Error(
      `Quantity-break Function "${FUNCTION_HANDLE}" is not available on this shop` +
        (available ? ` (found: ${available})` : "") +
        '. If you see a "dev previews" badge, restart `npm run dev` so the Function is included, or exit the preview and use the released app version.',
    );
  }
}

async function createAppAutomaticDiscount(admin, offer) {
  const title = appDiscountTitle(offer);
  const { startsAt, endsAt } = discountSchedule(offer);

  await ensureQuantityBreakFunctionAvailable(admin);
  const response = await admin.graphql(
    `#graphql
      mutation discountAutomaticAppCreate(
        $automaticAppDiscount: DiscountAutomaticAppInput!
      ) {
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
          title,
          functionHandle: FUNCTION_HANDLE,
          discountClasses: ["PRODUCT"],
          startsAt,
          endsAt,
          combinesWith: combinesWithForOffer(offer),
          metafields: discountFunctionMetafields(
            functionConfigurationValue(offer),
            offer.collectionIds ?? [],
          ),
        },
      },
    },
  );
  const json = await response.json();

  assertGraphqlOk(json, "discountAutomaticAppCreate");
  const payload = json.data?.discountAutomaticAppCreate;
  const userErrors = payload?.userErrors ?? [];

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(", "));
  }

  const id = payload?.automaticAppDiscount?.discountId;

  if (!id) {
    throw new Error("Shopify did not return an app discount ID.");
  }

  const discountId = normalizeDiscountNodeId(id);

  await setDiscountFunctionMetafields(
    admin,
    discountId,
    functionConfigurationValue(offer),
    offer.collectionIds ?? [],
  );

  return discountId;
}

async function updateAppAutomaticDiscount(admin, discountId, offer) {
  const title = appDiscountTitle(offer);
  const { startsAt, endsAt } = discountSchedule(offer);
  const response = await admin.graphql(
    `#graphql
      mutation discountAutomaticAppUpdate(
        $id: ID!
        $automaticAppDiscount: DiscountAutomaticAppInput!
      ) {
        discountAutomaticAppUpdate(
          id: $id
          automaticAppDiscount: $automaticAppDiscount
        ) {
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
        id: toDiscountAutomaticNodeId(discountId),
        automaticAppDiscount: {
          title,
          discountClasses: ["PRODUCT"],
          startsAt,
          endsAt,
          combinesWith: combinesWithForOffer(offer),
        },
      },
    },
  );
  const json = await response.json();

  assertGraphqlOk(json, "discountAutomaticAppUpdate");
  const payload = json.data?.discountAutomaticAppUpdate;
  const userErrors = payload?.userErrors ?? [];

  if (userErrors.length > 0) {
    throw new Error(userErrors.map((error) => error.message).join(", "));
  }

  const updatedId = normalizeDiscountNodeId(
    payload?.automaticAppDiscount?.discountId ?? discountId,
  );

  await setDiscountFunctionMetafields(
    admin,
    updatedId,
    functionConfigurationValue(offer),
    offer.collectionIds ?? [],
  );

  return updatedId;
}

const repairedDiscountShops = new Set();

export async function ensureShopDiscountFunctionMetafields(admin, shop) {
  if (repairedDiscountShops.has(shop)) return;
  const { listOffers } = await import("./bundle.server");
  const { listPromotions } = await import("./promotion.server");
  const { metafieldValueForPromotion } =
    await import("./promotion-sync.server");
  const [offers, promotions] = await Promise.all([
    listOffers(shop),
    listPromotions(shop),
  ]);

  for (const offer of offers) {
    if (offer.status !== "active") continue;

    for (const discountId of offer.discountIds) {
      await setDiscountFunctionMetafields(
        admin,
        discountId,
        functionConfigurationValue(offer),
        offer.collectionIds ?? [],
      );
    }
  }

  for (const promotion of promotions) {
    if (promotion.status !== "active") continue;

    for (const discountId of promotion.discountIds) {
      await setDiscountFunctionMetafields(
        admin,
        discountId,
        metafieldValueForPromotion(promotion),
        promotion.collectionIds ?? [],
      );
    }
  }

  repairedDiscountShops.add(shop);
}

export async function syncOfferDiscounts(admin, offer) {
  if (offer.status !== "active") {
    return [];
  }

  if (!canSyncOfferDiscounts(offer)) {
    throw new Error(
      "Add at least one percentage discount tier before activating.",
    );
  }

  const id = await createAppAutomaticDiscount(admin, offer);

  return [id];
}

export async function forceRecreateOfferDiscounts(admin, offer) {
  const offerNodes = await findOfferDiscountNodes(admin, offer);

  await deleteShopifyDiscounts(
    admin,
    offerNodes.map((node) => node.id),
  );

  return syncOfferDiscounts(admin, offer);
}

export async function replaceOfferDiscounts(admin, offer, existingDiscountIds) {
  if (!canSyncOfferDiscounts(offer)) {
    return [];
  }

  // Prefer in-place update of the single App Function discount.
  if (existingDiscountIds.length === 1) {
    try {
      const updatedId = await updateAppAutomaticDiscount(
        admin,
        existingDiscountIds[0],
        offer,
      );
      // Clean any leftover legacy Basic per-tier discounts for this offer.
      const orphans = await findOfferDiscountNodes(admin, offer);
      const orphanIds = orphans
        .map((node) => normalizeDiscountNodeId(node.id))
        .filter((id) => id !== updatedId);

      if (orphanIds.length > 0) {
        await deleteShopifyDiscounts(admin, orphanIds);
      }

      return [updatedId];
    } catch {
      // Fall through to recreate.
    }
  }

  await deleteShopifyDiscounts(admin, existingDiscountIds);
  await deleteOrphanedOfferDiscounts(admin, offer);

  return syncOfferDiscounts(admin, offer);
}

export async function applyOfferDiscountSync(
  admin,
  offer,
  existingDiscountIds,
) {
  if (offer.status !== "active") {
    if (existingDiscountIds.length > 0) {
      await deleteShopifyDiscounts(admin, existingDiscountIds);
      await deleteOrphanedOfferDiscounts(admin, offer);
    }

    return [];
  }

  return replaceOfferDiscounts(admin, offer, existingDiscountIds);
}

export async function cleanupAllShopDiscounts(admin, shop) {
  const { listOffersRaw } = await import("./bundle.server");
  const offers = await listOffersRaw(shop);
  const ids = offers.flatMap((offer) => {
    try {
      return JSON.parse(offer.discountIds);
    } catch {
      return [];
    }
  });

  await deleteShopifyDiscounts(admin, ids);
  const nodes = await listAllAutomaticDiscountNodes(admin);
  const bundleStackIds = nodes
    .filter((node) => node.title?.startsWith("BundleStack "))
    .map((node) => node.id);

  await deleteShopifyDiscounts(admin, bundleStackIds);
}

function parseDiscountIds(raw) {
  if (!raw) return [];

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export { parseDiscountIds };
