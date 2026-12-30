import { describe, expect, it } from "vitest";
import { SUPPORTED_LOCALES } from "../i18n";
import {
  buildSitemapXml,
  SITEMAP_LAST_MODIFIED,
  SITEMAP_PATHS,
} from "./sitemap";
import { localizedUrl } from "./index";

describe("sitemap", () => {
  it("lists every public path in every locale with a valid lastmod", () => {
    const xml = buildSitemapXml();
    const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];

    expect(blocks).toHaveLength(
      SITEMAP_PATHS.length * SUPPORTED_LOCALES.length,
    );
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    expect(new Set(locs).size).toBe(locs.length);

    for (const path of SITEMAP_PATHS) {
      const lastmod = SITEMAP_LAST_MODIFIED[path];

      expect(lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);

      for (const locale of SUPPORTED_LOCALES) {
        const url = localizedUrl(path, locale);
        const block = blocks.find((b) => b.includes(`<loc>${url}</loc>`));

        expect(block, url).toBeDefined();
        expect(block).toContain(`<lastmod>${lastmod}</lastmod>`);
        expect(block).toContain('hreflang="x-default"');
        expect((block?.match(/xhtml:link/g) ?? []).length).toBe(
          SUPPORTED_LOCALES.length + 1,
        );
      }
    }
  });
});
