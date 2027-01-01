import {
  CartDeliveryOptionsDiscountsGenerateRunResult,
  DeliveryDiscountSelectionStrategy,
  DeliveryInput,
  DiscountClass,
} from "../generated/api";

type DeliveryConfig = {
  type?: string;
  minSubtotal?: number | null;
  minQuantity?: number | null;
  productIds?: string[];
  headline?: string;
};

function parseConfig(value: unknown): DeliveryConfig | null {
  let parsed: unknown = value;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return null;
    }
  }
  if (!parsed || typeof parsed !== "object") return null;
  return parsed as DeliveryConfig;
}

/**
 * BundleStack free shipping: unlocks 100% off every delivery option when the
 * cart hits the configured spend or quantity threshold.
 */
export function cartDeliveryOptionsDiscountsGenerateRun(
  input: DeliveryInput,
): CartDeliveryOptionsDiscountsGenerateRunResult {
  if (
    !input.discount.discountClasses.includes(DiscountClass.Shipping) ||
    !input.cart.deliveryGroups.length
  ) {
    return { operations: [] };
  }
  const config = parseConfig(input.discount.metafield?.jsonValue);
  if (!config || String(config.type ?? "").toLowerCase() !== "free_shipping") {
    return { operations: [] };
  }
  const productIds = config.productIds ?? [];
  const allowed = productIds.length > 0 ? new Set(productIds) : null;

  const lines = input.cart.lines.filter((line) => {
    if (!allowed) return true;
    if (line.merchandise.__typename !== "ProductVariant") return false;
    return allowed.has(line.merchandise.product.id);
  });
  // When specific products are required, at least one of them must be in the cart.
  if (allowed && lines.length === 0) {
    return { operations: [] };
  }
  const subtotal = lines.reduce(
    (sum, line) =>
      sum +
      (Number(line.cost?.amountPerQuantity?.amount) || 0) *
        (Number(line.quantity) || 0),
    0,
  );
  const quantity = lines.reduce(
    (sum, line) => sum + (Number(line.quantity) || 0),
    0,
  );
  const minSubtotal = Number(config.minSubtotal);
  const minQuantity = Number(config.minQuantity);
  if (Number.isFinite(minSubtotal) && minSubtotal > 0 && subtotal < minSubtotal) {
    return { operations: [] };
  }
  if (Number.isFinite(minQuantity) && minQuantity > 0 && quantity < minQuantity) {
    return { operations: [] };
  }
  // No thresholds configured means free shipping for every order.

  const targets: Array<{ deliveryOption: { handle: string } }> = [];
  for (const group of input.cart.deliveryGroups) {
    for (const option of group.deliveryOptions ?? []) {
      if (option?.handle) {
        targets.push({ deliveryOption: { handle: option.handle } });
      }
    }
  }
  if (targets.length === 0) return { operations: [] };

  return {
    operations: [
      {
        deliveryDiscountsAdd: {
          candidates: [
            {
              message: config.headline || "Free shipping unlocked",
              targets,
              value: { percentage: { value: 100 } },
            },
          ],
          selectionStrategy: DeliveryDiscountSelectionStrategy.All,
        },
      },
    ],
  };
}
