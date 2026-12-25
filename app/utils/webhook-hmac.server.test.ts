import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import {
  authenticateSessionlessWebhook,
  webhookHmacDigest,
} from "./webhook-hmac.server";

const SHOP = "popularidea.myshopify.com";

function apiSecret() {
  return process.env.SHOPIFY_API_SECRET || "test-api-secret";
}

function signedRequest(
  body: string,
  headers: Record<string, string> = {},
  secret = apiSecret(),
) {
  return new Request("https://bundlestack.test/webhooks/app/uninstalled", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-shopify-hmac-sha256": webhookHmacDigest(body, secret),
      "x-shopify-shop-domain": SHOP,
      "x-shopify-topic": "app/uninstalled",
      "x-shopify-webhook-id": "webhook-1",
      ...headers,
    },
    body,
  });
}

describe("authenticateSessionlessWebhook", () => {
  afterEach(() => {
    process.env.SHOPIFY_API_SECRET = "test-api-secret";
  });

  it("accepts a signed uninstall payload without loading a session", async () => {
    const body = JSON.stringify({
      myshopify_domain: SHOP,
      domain: SHOP,
    });

    await expect(authenticateSessionlessWebhook(signedRequest(body))).resolves.toEqual(
      {
        shop: SHOP,
        topic: "app/uninstalled",
        payload: { myshopify_domain: SHOP, domain: SHOP },
        webhookId: "webhook-1",
      },
    );
  });

  it("accepts shop/redact using the signed shop_domain", async () => {
    const body = JSON.stringify({ shop_domain: SHOP, shop_id: 1 });
    const context = await authenticateSessionlessWebhook(
      signedRequest(body, { "x-shopify-topic": "shop/redact" }),
    );

    expect(context.topic).toBe("shop/redact");
    expect(context.shop).toBe(SHOP);
  });

  it("rejects a bad HMAC with 401", async () => {
    const body = JSON.stringify({ myshopify_domain: SHOP });
    const request = signedRequest(body, {
      "x-shopify-hmac-sha256": createHmac("sha256", "wrong-secret")
        .update(body, "utf8")
        .digest("base64"),
    });

    await expect(authenticateSessionlessWebhook(request)).rejects.toMatchObject({
      status: 401,
    });
  });

  it("rejects a missing HMAC with 401", async () => {
    const body = JSON.stringify({ myshopify_domain: SHOP });
    const request = signedRequest(body, { "x-shopify-hmac-sha256": "" });

    await expect(authenticateSessionlessWebhook(request)).rejects.toMatchObject({
      status: 401,
    });
  });

  it("rejects a payload shop that does not match the header", async () => {
    const body = JSON.stringify({
      myshopify_domain: "other-shop.myshopify.com",
    });

    await expect(
      authenticateSessionlessWebhook(signedRequest(body)),
    ).rejects.toMatchObject({ status: 401 });
  });

  it("rejects a body that is not a JSON object", async () => {
    const body = "[]";
    await expect(
      authenticateSessionlessWebhook(signedRequest(body)),
    ).rejects.toMatchObject({ status: 401 });
  });

  it("returns 500 when the client secret is missing", async () => {
    process.env.SHOPIFY_API_SECRET = "";
    const body = JSON.stringify({ myshopify_domain: SHOP });

    await expect(
      authenticateSessionlessWebhook(signedRequest(body)),
    ).rejects.toMatchObject({ status: 500 });
  });

  it("returns 405 for non-POST requests", async () => {
    const request = new Request(
      "https://bundlestack.test/webhooks/app/uninstalled",
      { method: "GET" },
    );

    await expect(authenticateSessionlessWebhook(request)).rejects.toMatchObject({
      status: 405,
    });
  });
});
