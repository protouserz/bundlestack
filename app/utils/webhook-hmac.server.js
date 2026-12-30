import { createHmac, timingSafeEqual } from "node:crypto";

const SHOP_DOMAIN = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/;

function unauthorized(message = "Unauthorized") {
  throw new Response(message, {
    status: 401,
    statusText: "Unauthorized",
  });
}

function badRequest(message = "Bad Request") {
  throw new Response(message, {
    status: 400,
    statusText: "Bad Request",
  });
}

export function webhookHmacDigest(rawBody, secret) {
  return createHmac("sha256", secret).update(rawBody, "utf8").digest("base64");
}

export function webhookHmacMatches(rawBody, provided, secret) {
  const expected = Buffer.from(webhookHmacDigest(rawBody, secret), "utf8");
  const actual = Buffer.from(provided, "utf8");

  if (expected.length !== actual.length) return false;

  return timingSafeEqual(expected, actual);
}

export function isValidWebhookBody(rawBody) {
  if (!rawBody.startsWith("{")) return false;

  try {
    const parsed = JSON.parse(rawBody);

    return (
      typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
    );
  } catch {
    return false;
  }
}

export function shopDomainFromPayload(payload) {
  for (const key of ["shop_domain", "myshopify_domain", "domain"]) {
    const value = payload[key];

    if (typeof value === "string" && SHOP_DOMAIN.test(value)) {
      return value;
    }
  }

  return null;
}

export function isShopDomain(value) {
  return SHOP_DOMAIN.test(value);
}

/**
 * Verify uninstall/compliance webhooks from the signed body only.
 * These topics arrive after Shopify has revoked the shop token, so loading
 * or refreshing an offline session can 500 before the handler runs.
 */
export async function authenticateSessionlessWebhook(request) {
  if (request.method !== "POST") {
    throw new Response("Method Not Allowed", {
      status: 405,
      statusText: "Method Not Allowed",
    });
  }

  const secret = process.env.SHOPIFY_API_SECRET || "";

  if (!secret) {
    throw new Response("Client secret is not configured.", {
      status: 500,
      statusText: "Internal Server Error",
    });
  }

  const rawBody = await request.text();
  const provided = request.headers.get("x-shopify-hmac-sha256") || "";

  if (!provided || !webhookHmacMatches(rawBody, provided, secret)) {
    unauthorized("HMAC validation failed.");
  }

  if (!isValidWebhookBody(rawBody)) {
    unauthorized("Invalid webhook payload.");
  }

  const payload = JSON.parse(rawBody);
  const headerShop = request.headers.get("x-shopify-shop-domain") || "";
  const payloadShop = shopDomainFromPayload(payload);
  const shop = payloadShop || headerShop;

  if (!shop || !isShopDomain(shop)) {
    badRequest("Invalid shop domain.");
  }

  if (payloadShop && headerShop && payloadShop !== headerShop) {
    unauthorized("Shop domain mismatch.");
  }

  const topic = request.headers.get("x-shopify-topic") || "";

  if (!topic) {
    badRequest("Missing webhook topic.");
  }

  return {
    shop,
    topic,
    payload,
    webhookId: request.headers.get("x-shopify-webhook-id"),
  };
}
