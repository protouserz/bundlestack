import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { Form, useActionData, useLoaderData } from "react-router";
import { PublicPageLayout } from "../components/public/PublicPageLayout";
import { localeFromRequest } from "../i18n";
import { loadMarketingCopy } from "../marketing";
import { beginMcpAuthorization, startShopifyLogin } from "../mcp/oauth.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const locale = localeFromRequest(request);
  const copy = await loadMarketingCopy(locale);
  const started = await beginMcpAuthorization(new URL(request.url));
  if ("error" in started && !started.request) {
    return {
      error: started.error,
      requestId: "",
      clientName: "",
      locale,
      copy,
    };
  }
  return {
    error: "",
    requestId: started.request?.id ?? "",
    clientName: started.clientName ?? "AI app",
    locale,
    copy,
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const requestId = String(formData.get("requestId") ?? "");
  const shop = String(formData.get("shop") ?? "");
  const started = await startShopifyLogin(requestId, shop, request);
  if ("error" in started) {
    return { error: started.error };
  }
  return Response.redirect(started.redirectTo, 302);
};

export default function McpAuthorize() {
  const { error, requestId, clientName, locale, copy } =
    useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const message = actionData?.error || error;

  return (
    <PublicPageLayout
      title="Connect BundleStack"
      subtitle="Sign in with Shopify to let your AI app manage offers for one store."
      locale={locale}
      copy={copy}
    >
      {message ? <p>{message}</p> : null}
      {requestId ? (
        <Form method="post">
          <input type="hidden" name="requestId" value={requestId} />
          <p>
            <strong>{clientName}</strong> wants to connect to BundleStack. Enter
            the shop that already has BundleStack installed.
          </p>
          <label>
            Shop domain
            <input
              name="shop"
              placeholder="your-store.myshopify.com"
              required
              autoComplete="off"
            />
          </label>
          <p>
            <button type="submit">Continue with Shopify</button>
          </p>
        </Form>
      ) : null}
    </PublicPageLayout>
  );
}
