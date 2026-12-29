import { SUPPORTED_LOCALES } from "../i18n";
import { localizedUrl } from "../marketing";

const PATHS = ["/", "/privacy", "/support"];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const loader = () => {
  const urls: string[] = [];
  for (const path of PATHS) {
    for (const locale of SUPPORTED_LOCALES) {
      const alternates = [
        ...SUPPORTED_LOCALES.map((alt) => {
          const hreflang = alt === "en" ? "en" : alt;
          return `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(localizedUrl(path, alt))}" />`;
        }),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localizedUrl(path, "en"))}" />`,
      ].join("\n");
      urls.push(
        `  <url>\n    <loc>${escapeXml(localizedUrl(path, locale))}</loc>\n${alternates}\n  </url>`,
      );
    }
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
