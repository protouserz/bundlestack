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

  it("has unique meta titles and descriptions per page across locales", () => {
    const copyFor = (locale: (typeof SUPPORTED_LOCALES)[number]) =>
      locale === "en"
        ? en
        : (localeFiles[`./locales/${locale}.json`]!.default as unknown as typeof en);
    const pages = [
      {
        name: "home",
        title: (copy: typeof en) => copy.meta.title,
        description: (copy: typeof en) => copy.meta.description,
      },
      {
        name: "privacy",
        title: (copy: typeof en) => copy.privacy.metaTitle,
        description: (copy: typeof en) => copy.privacy.metaDescription,
      },
      {
        name: "support",
        title: (copy: typeof en) => copy.support.metaTitle,
        description: (copy: typeof en) => copy.support.metaDescription,
      },
    ];

    for (const page of pages) {
      const titles = new Map<string, string>();
      const descriptions = new Map<string, string>();
      for (const locale of SUPPORTED_LOCALES) {
        const copy = copyFor(locale);
        const title = page.title(copy);
        const description = page.description(copy);
        if (page.name === "home") {
          expect(
            description.length,
            `${locale} home meta description is too long (${description.length} chars)`,
          ).toBeLessThanOrEqual(160);
        }
        expect(titles.has(title), `${page.name} title duplicate: ${title} (${titles.get(title)}, ${locale})`).toBe(false);
        expect(
          descriptions.has(description),
          `${page.name} description duplicate: ${description} (${descriptions.get(description)}, ${locale})`,
        ).toBe(false);
        titles.set(title, locale);
        descriptions.set(description, locale);
      }
    }
  });
});
