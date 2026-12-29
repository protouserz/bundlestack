import { useEffect } from "react";
import {
  data,
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
} from "react-router";
import {
  isRtlLocale,
  localeCookie,
  localeFromRequest,
  parseLocale,
} from "./i18n";
import {
  siteVerificationMeta,
  siteVerificationTokens,
} from "./marketing/siteVerification";

function needsShopifyAppBridge(request: Request) {
  const url = new URL(request.url);
  return (
    url.pathname.startsWith("/app") ||
    url.pathname.startsWith("/auth") ||
    url.searchParams.has("host") ||
    url.searchParams.get("embedded") === "1"
  );
}

export const loader = async ({ request }: { request: Request }) => {
  const url = new URL(request.url);
  const locale = localeFromRequest(request);
  const payload = {
    locale,
    apiKey: needsShopifyAppBridge(request)
      ? process.env.SHOPIFY_API_KEY || ""
      : "",
    verification: siteVerificationTokens(),
  };

  const publicPage =
    !url.pathname.startsWith("/app") && !url.pathname.startsWith("/auth");
  const explicitLocale =
    publicPage
      ? parseLocale(
          url.searchParams.get("locale") || url.searchParams.get("lang"),
        )
      : null;

  if (explicitLocale) {
    return data(payload, {
      headers: { "Set-Cookie": localeCookie(explicitLocale) },
    });
  }
  return data(payload);
};

export function ErrorBoundary() {
  const error = useRouteError();

  let title = "Something went wrong";
  let message = "An unexpected error occurred. Please try again.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message =
      typeof error.data === "string"
        ? error.data
        : "We could not load this page.";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>{title}</title>
        <Meta />
        <Links />
        <style>{`
          body {
            font-family: Inter, system-ui, sans-serif;
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: #f8fafc;
            color: #0f172a;
          }
          main {
            max-width: 28rem;
            padding: 2rem;
            text-align: center;
          }
          h1 { font-size: 1.5rem; margin: 0 0 0.75rem; }
          p { color: #475569; line-height: 1.6; margin: 0 0 1.5rem; }
          a {
            color: #2c6ecb;
            font-weight: 600;
            text-decoration: none;
          }
        `}</style>
      </head>
      <body>
        <main>
          <h1>{title}</h1>
          <p>{message}</p>
          <a href="/">Return home</a>
        </main>
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { apiKey, locale, verification } = useLoaderData<typeof loader>();
  const rtl = isRtlLocale(locale);
  const verificationMeta = siteVerificationMeta(verification);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [locale, rtl]);

  return (
    <html lang={locale} dir={rtl ? "rtl" : "ltr"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        {verificationMeta.map((meta) => (
          <meta key={meta.name} name={meta.name} content={meta.content} />
        ))}
        {apiKey ? (
          <>
            <link rel="preconnect" href="https://cdn.shopify.com/" />
            <link
              rel="stylesheet"
              href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
            />
            <meta name="shopify-api-key" content={apiKey} />
            <script src="https://cdn.shopify.com/shopifycloud/app-bridge.js" />
            <script src="https://cdn.shopify.com/shopifycloud/polaris-2.js" />
          </>
        ) : null}
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
