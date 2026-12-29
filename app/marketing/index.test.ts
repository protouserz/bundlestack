import { describe, expect, it } from "vitest";
import { SUPPORTED_LOCALES } from "../i18n";
import { en, loadMarketingCopy, localizedPath, localizedUrl } from "./index";

const localeFiles = import.meta.glob<{ default: Record<string, unknown> }>(
  "./locales/*.json",
  { eager: true },
);

function collectStrings(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectStrings(item, `${prefix}.${index}`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      collectStrings(item, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

function collectValues(value: unknown): unknown[] {
  if (Array.isArray(value)) return value.flatMap(collectValues);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(collectValues);
  }
  return [value];
}

describe("marketing localization", () => {
  it("has a catalog file for every supported locale", () => {
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === "en") continue;
      expect(localeFiles[`./locales/${locale}.json`]).toBeDefined();
    }
  });

  it("matches the English copy shape and has no unresolved tokens", () => {
    const englishStrings = collectStrings(en);
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === "en") continue;
      const copy = localeFiles[`./locales/${locale}.json`]?.default;
      expect(copy, locale).toBeDefined();
      expect(collectStrings(copy), locale).toEqual(englishStrings);
      for (const value of collectValues(copy)) {
        if (typeof value === "string") {
          expect(value, `${locale}: ${value}`).not.toMatch(/\{\{\d+\}\}/);
          expect(value.trim().length, `${locale} empty string`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("loads English and localized copy", async () => {
    expect(await loadMarketingCopy("en")).toEqual(en);
    const fr = await loadMarketingCopy("fr");
    expect(fr.hero.installCta).not.toBe(en.hero.installCta);
    expect(fr.hero.installSubtitle).toContain("BundleStack");
  }, 15000);

  it("builds localized URLs", () => {
    expect(localizedPath("/privacy", "en")).toBe("/privacy");
    expect(localizedPath("/privacy", "fr")).toBe("/privacy?locale=fr");
    expect(localizedUrl("/", "de")).toBe(
      "https://bundlestack.jitechnologysolutions.com/?locale=de",
    );
  });
});
