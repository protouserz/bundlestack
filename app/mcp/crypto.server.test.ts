import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  isAllowedRedirectUri,
  isValidShopDomain,
  normalizeShopDomain,
  sha256Base64Url,
  verifyPkceS256,
  verifyShopifyOAuthHmac,
} from "./crypto.server";

describe("MCP crypto helpers", () => {
  it("accepts myshopify domains and normalizes shop handles", () => {
    expect(isValidShopDomain("bundlestack-dev.myshopify.com")).toBe(true);
    expect(
      isValidShopDomain("bundlestack-dev.myshopify.com.evil.example"),
    ).toBe(false);
    expect(
      normalizeShopDomain("https://bundlestack-dev.myshopify.com/admin"),
    ).toBe("bundlestack-dev.myshopify.com");
    expect(normalizeShopDomain("bundlestack-dev")).toBe(
      "bundlestack-dev.myshopify.com",
    );
  });

  it("verifies PKCE S256", () => {
    const verifier = "a".repeat(43);
    expect(verifyPkceS256(verifier, sha256Base64Url(verifier))).toBe(true);
    expect(verifyPkceS256(verifier, "nope")).toBe(false);
  });

  it("verifies Shopify OAuth HMAC", () => {
    const secret = "test-api-secret";
    const params = new URLSearchParams({
      code: "abc",
      shop: "bundlestack-dev.myshopify.com",
      state: "nonce",
      timestamp: "123",
    });
    const message = [...params.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, value]) => `${key}=${value}`)
      .join("&");
    params.set(
      "hmac",
      createHmac("sha256", secret).update(message).digest("hex"),
    );
    expect(verifyShopifyOAuthHmac(params, secret)).toBe(true);
    params.set("hmac", "00");
    expect(verifyShopifyOAuthHmac(params, secret)).toBe(false);
  });

  it("allows https and localhost redirect URIs", () => {
    expect(isAllowedRedirectUri("https://claude.ai/callback")).toBe(true);
    expect(isAllowedRedirectUri("http://localhost:8787/callback")).toBe(true);
    expect(isAllowedRedirectUri("http://evil.example/callback")).toBe(false);
  });
});
