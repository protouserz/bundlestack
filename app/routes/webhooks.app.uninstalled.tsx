import type { ActionFunctionArgs } from "react-router";
import { clearShopSessions } from "../models/bundle.server";
import {
  authenticateSessionlessWebhook,
  headers,
  loader,
  webhookOk,
} from "../utils/webhooks.server";

export { headers, loader };

export const action = async ({ request }: ActionFunctionArgs) => {
  const { shop, topic } = await authenticateSessionlessWebhook(request);

  if (process.env.NODE_ENV !== "production") {
    console.log(`Received ${topic} webhook for ${shop}`);
  }

  // Shopify revokes the shop token on uninstall, so Admin API cleanup cannot
  // run here. Drop OAuth sessions immediately and keep offer configuration
  // until shop/redact (~48h) so a quick reinstall can restore merchant work.
  await clearShopSessions(shop);

  return webhookOk();
};
