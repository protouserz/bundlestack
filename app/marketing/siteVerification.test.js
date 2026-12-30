import { describe, expect, it } from "vitest";
import {
  SITE_VERIFICATION_META_NAMES,
  siteVerificationMeta,
  siteVerificationTokens,
} from "./siteVerification";

describe("site verification meta tags", () => {
  it("reads verification tokens from environment variables and trims whitespace", () => {
    const tokens = siteVerificationTokens({
      GOOGLE_SITE_VERIFICATION: "  google-token-123  ",
      BING_SITE_VERIFICATION: "bing-token-456\n",
      YANDEX_SITE_VERIFICATION: "  ",
    });

    expect(tokens).toEqual({
      google: "google-token-123",
      bing: "bing-token-456",
      yandex: undefined,
    });
  });
  it("returns no meta tags when verification env vars are unset", () => {
    expect(siteVerificationTokens({})).toEqual({
      google: undefined,
      bing: undefined,
      yandex: undefined,
    });
    expect(siteVerificationMeta(siteVerificationTokens({}))).toEqual([]);
  });
  it("maps each provider token to the expected meta name", () => {
    const tokens = siteVerificationTokens({
      GOOGLE_SITE_VERIFICATION: "g-token",
      BING_SITE_VERIFICATION: "b-token",
      YANDEX_SITE_VERIFICATION: "y-token",
    });

    expect(siteVerificationMeta(tokens)).toEqual([
      {
        name: SITE_VERIFICATION_META_NAMES.google,
        content: "g-token",
      },
      {
        name: SITE_VERIFICATION_META_NAMES.bing,
        content: "b-token",
      },
      {
        name: SITE_VERIFICATION_META_NAMES.yandex,
        content: "y-token",
      },
    ]);
    expect(SITE_VERIFICATION_META_NAMES.google).toBe(
      "google-site-verification",
    );
    expect(SITE_VERIFICATION_META_NAMES.bing).toBe("msvalidate.01");
    expect(SITE_VERIFICATION_META_NAMES.yandex).toBe("yandex-verification");
  });
  it("only emits meta tags for providers that are configured", () => {
    const tokens = siteVerificationTokens({
      BING_SITE_VERIFICATION: "b-token",
    });

    expect(siteVerificationMeta(tokens)).toEqual([
      { name: "msvalidate.01", content: "b-token" },
    ]);
  });
});
