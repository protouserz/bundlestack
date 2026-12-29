import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

export const SHOP_DOMAIN_RE = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/;

export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function sha256Base64Url(value: string): string {
  return createHash("sha256").update(value).digest("base64url");
}

export function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export function verifyPkceS256(verifier: string, challenge: string): boolean {
  if (!verifier || !challenge) {
    return false;
  }
  return safeEqual(sha256Base64Url(verifier), challenge);
}

export function isValidShopDomain(shop: string): boolean {
  return SHOP_DOMAIN_RE.test(shop);
}

export function normalizeShopDomain(raw: string): string {
  const trimmed = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "");
  const host = trimmed.split("/")[0] ?? "";
  if (host.endsWith(".myshopify.com")) {
    return host;
  }
  if (/^[a-zA-Z0-9][a-zA-Z0-9-]*$/.test(host)) {
    return `${host}.myshopify.com`;
  }
  return host;
}

export function verifyShopifyOAuthHmac(
  searchParams: URLSearchParams,
  secret: string,
): boolean {
  const hmac = searchParams.get("hmac");
  if (!hmac || !secret) {
    return false;
  }

  const pairs: Array<[string, string]> = [];
  searchParams.forEach((value, key) => {
    if (key !== "hmac") {
      pairs.push([key, value]);
    }
  });
  pairs.sort(([left], [right]) => left.localeCompare(right));
  const message = pairs.map(([key, value]) => `${key}=${value}`).join("&");
  const digest = createHmac("sha256", secret).update(message).digest("hex");
  return safeEqual(digest, hmac);
}

export function isAllowedRedirectUri(uri: string): boolean {
  try {
    const url = new URL(uri);
    if (url.protocol === "https:") {
      return true;
    }
    return (
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}
