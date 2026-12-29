import type { ActionFunctionArgs, HeadersFunction } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { authenticateSessionlessWebhook } from "./webhook-hmac.server";

export const headers: HeadersFunction = (headersArgs) => {
  const merged = new Headers(boundary.headers(headersArgs));
  merged.set("X-Robots-Tag", "noindex, nofollow");
  return merged;
};

export function rejectNonPost() {
  throw new Response("Method Not Allowed", {
    status: 405,
    statusText: "Method Not Allowed",
  });
}

export const loader = () => rejectNonPost();

export function webhookOk() {
  return new Response(null, { status: 200 });
}

export async function authenticateWebhookRequest(request: Request) {
  return authenticate.webhook(request);
}

export { authenticateSessionlessWebhook };

export type WebhookActionArgs = ActionFunctionArgs;
