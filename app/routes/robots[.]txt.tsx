const BODY = `User-agent: *
Allow: /
Disallow: /app
Disallow: /auth
Disallow: /webhooks
Sitemap: https://bundlestack.jitechnologysolutions.com/sitemap.xml
`;

export const loader = () =>
  new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
