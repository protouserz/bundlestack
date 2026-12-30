import { describe, expect, it } from "vitest";
import { SUPPORTED_LOCALES } from "../i18n";
import {
  breadcrumbSchema,
  organizationSchema,
  softwareApplicationSchema,
  supportFaqSchema,
  videoSchema,
  webPageSchema,
  websiteSchema,
} from "./structuredData";
import { APP_STORE_URL, en, loadMarketingCopy, localizedUrl } from "./index";

function jsonRoundTrip(value) {
  return JSON.parse(JSON.stringify(value));
}

describe("localized structured data", () => {
  it("describes BundleStack as a localized SoftwareApplication", () => {
    const schema = softwareApplicationSchema("de", en);

    expect(schema["@type"]).toBe("SoftwareApplication");
    expect(schema.url).toBe(localizedUrl("/", "de"));
    expect(schema.inLanguage).toBe("de");
    expect(schema.operatingSystem).toBe("Shopify");
    expect(schema.sameAs).toContain(APP_STORE_URL);
    expect(schema.screenshot).toContain(
      "https://bundlestack.jitechnologysolutions.com/marketing/storefront-features.jpg",
    );
    expect(schema.featureList).toEqual(
      [...en.features.items, ...en.showcase.items].map((f) => f.title),
    );
    expect(schema.datePublished).toBe("2026-07-13");
    expect(schema.isAccessibleForFree).toBe(true);
    const video = videoSchema("de", en);

    expect(video["@type"]).toBe("VideoObject");
    expect(video.contentUrl).toContain("/bundlestack-listing.mp4");
    expect(schema.subjectOf).toEqual({ "@id": video["@id"] });
    expect(video["@id"]).toBe(
      "https://bundlestack.jitechnologysolutions.com/#demo-video",
    );
    expect(schema.offers.map((offer) => offer.price)).toEqual(["0", "2"]);
    expect(schema.offers.every((offer) => offer.priceCurrency === "USD")).toBe(
      true,
    );
    expect(
      schema.offers.every((offer) =>
        offer.url.startsWith(`https://apps.shopify.com/bundlestack`),
      ),
    ).toBe(true);
    expect("aggregateRating" in schema).toBe(false);
    expect(jsonRoundTrip(schema)).toEqual(schema);
  });
  it("builds organization and website entities with stable ids", () => {
    const org = organizationSchema();
    const site = websiteSchema("fr", en);

    expect(org["@id"]).toBe(
      "https://bundlestack.jitechnologysolutions.com/#organization",
    );
    expect(site["@id"]).toBe(
      "https://bundlestack.jitechnologysolutions.com/#website",
    );
    expect(site.url).toBe(localizedUrl("/", "fr"));
    expect(site.publisher).toEqual({ "@id": org["@id"] });
    expect(site.inLanguage).toBe("fr");
  });
  it("localizes web page, breadcrumb, and support FAQ schemas", () => {
    const page = webPageSchema(
      "ar",
      "/support",
      en.support.metaTitle,
      en.support.metaDescription,
    );

    expect(page["@type"]).toBe("WebPage");
    expect(page.url).toBe(localizedUrl("/support", "ar"));
    expect(page.inLanguage).toBe("ar");
    expect(page.about).toEqual({
      "@id": "https://bundlestack.jitechnologysolutions.com/#software",
    });
    const crumbs = breadcrumbSchema("ar", en, "/support", en.support.title);

    expect(crumbs.itemListElement).toHaveLength(2);
    expect(crumbs.itemListElement[0].item).toBe(localizedUrl("/", "ar"));
    expect(crumbs.itemListElement[1].item).toBe(localizedUrl("/support", "ar"));
    const faq = supportFaqSchema("ar", en);

    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity).toHaveLength(3);

    for (const question of faq.mainEntity) {
      expect(question["@type"]).toBe("Question");
      expect(question.name).not.toContain("**");
      expect(question.acceptedAnswer.text).not.toContain("**");
      expect(question.acceptedAnswer.text).not.toContain("`");
      expect(question.acceptedAnswer.text.trim().length).toBeGreaterThan(20);
    }

    expect(jsonRoundTrip(faq)).toEqual(faq);
  });
  it("produces valid localized schema for every supported locale", async () => {
    for (const locale of SUPPORTED_LOCALES) {
      const copy = await loadMarketingCopy(locale);
      const app = softwareApplicationSchema(locale, copy);
      const video = videoSchema(locale, copy);
      const site = websiteSchema(locale, copy);
      const privacy = webPageSchema(
        locale,
        "/privacy",
        copy.privacy.metaTitle,
        copy.privacy.metaDescription,
      );
      const support = webPageSchema(
        locale,
        "/support",
        copy.support.metaTitle,
        copy.support.metaDescription,
      );
      const faq = supportFaqSchema(locale, copy);
      const crumbs = breadcrumbSchema(
        locale,
        copy,
        "/privacy",
        copy.privacy.title,
      );

      expect(app.url, locale).toBe(localizedUrl("/", locale));
      expect(app.inLanguage, locale).toBe(locale);
      expect(app.description.trim().length, locale).toBeGreaterThan(0);
      expect(app.subjectOf, locale).toEqual({ "@id": video["@id"] });
      expect(video.inLanguage, locale).toBe(locale);
      expect(video.name.trim().length, locale).toBeGreaterThan(0);
      expect(
        app.offers.map((o) => o.price),
        locale,
      ).toEqual(["0", "2"]);
      expect(
        app.featureList.every((f) => f.trim().length > 0),
        locale,
      ).toBe(true);
      expect(site.url, locale).toBe(localizedUrl("/", locale));
      expect(privacy.url, locale).toBe(localizedUrl("/privacy", locale));
      expect(support.url, locale).toBe(localizedUrl("/support", locale));
      expect(faq.mainEntity, locale).toHaveLength(3);
      expect(
        faq.mainEntity.every(
          (q) => !q.name.includes("**") && q.name.trim().length > 0,
        ),
        locale,
      ).toBe(true);
      expect(
        crumbs.itemListElement[0].name.trim().length,
        locale,
      ).toBeGreaterThan(0);

      for (const schema of [app, video, site, privacy, support, faq, crumbs]) {
        const json = JSON.stringify(schema);

        expect(json, locale).not.toContain("undefined");
        expect(jsonRoundTrip(schema), locale).toEqual(schema);
      }
    }
  });
});
