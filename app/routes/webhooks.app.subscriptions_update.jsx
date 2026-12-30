import {
  clearPendingBillingPlan,
  setShopBillingPlan,
} from "../models/bundle.server";
import { getTierForShopifyPlan } from "../billing.shopify";
import {
  authenticateWebhookRequest,
  headers,
  loader,
  webhookOk,
} from "../utils/webhooks.server";

export { headers, loader };

export function resolvePlanFromSubscriptionWebhook(payload) {
  const subscription = payload.app_subscription ?? payload;
  const status = (subscription.status || "").toUpperCase();
  const name = subscription.name || "";

  if (status === "ACTIVE" || status === "ACCEPTED") {
    return getTierForShopifyPlan(name) ?? "free";
  }

  if (
    status === "CANCELLED" ||
    status === "DECLINED" ||
    status === "EXPIRED" ||
    status === "FROZEN"
  ) {
    return "free";
  }

  return getTierForShopifyPlan(name) ?? "free";
}

/**
 * Keep local billingPlan in sync when merchants approve, cancel, or
 * expire App Subscriptions (BFS billing hygiene).
 */
export const action = async ({ request }) => {
  const { shop, topic, payload } = await authenticateWebhookRequest(request);

  if (process.env.NODE_ENV !== "production") {
    console.log(`Received ${topic} webhook for ${shop}`);
  }

  const nextPlan = resolvePlanFromSubscriptionWebhook(payload);

  await setShopBillingPlan(shop, nextPlan);
  await clearPendingBillingPlan(shop);

  return webhookOk();
};
