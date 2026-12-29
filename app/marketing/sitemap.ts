import { SUPPORTED_LOCALES } from "../i18n";
import { localizedUrl } from "./index";

export const SITEMAP_PATHS = ["/", "/privacy", "/support"] as const;

/**
 * Last content update per public path (UTC ISO date). Bump the matching entry
 * whenever that page's copy, links, or structured data changes.
 */
export const SITEMAP_LAST_MODIFIED: Record<
  (typeof SITEMAP_PATHS)[number],
  string
> = {
  "/": "2026-12-28",
  "/privacy": "2026-12-29",
  "/support": "2026-12-29",
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml() {
  const urls: string[] = [];
  for (const path of SITEMAP_PATHS) {
    const lastmod = escapeXml(SITEMAP_LAST_MODIFIED[path]);
    for (const locale of SUPPORTED_LOCALES) {
      const alternates = [
        ...SUPPORTED_LOCALES.map((alt) => {
          const hreflang = alt === "en" ? "en" : alt;
          return `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(localizedUrl(path, alt))}" />`;
        }),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localizedUrl(path, "en"))}" />`,
      ].join("\n");
      urls.push(
        `  <url>\n    <loc>${escapeXml(localizedUrl(path, locale))}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
      );
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}
