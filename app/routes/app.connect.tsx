import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, useActionData, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { SButton, SPage } from "../components/polaris";
import { useI18n } from "../i18n/I18nProvider";
import { mcpResourceUrl } from "../mcp/config.server";
import {
  createPersonalMcpToken,
  listShopMcpTokens,
  revokeShopMcpToken,
} from "../mcp/auth.server";
import { resolveMcpAccess } from "../mcp/access.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const access = await resolveMcpAccess(session.shop, billing);
  const tokens = access.allowed ? await listShopMcpTokens(session.shop) : [];
  return {
    shop: session.shop,
    mcpUrl: mcpResourceUrl(request),
    hasAccess: access.allowed,
    tokens: tokens.map((token) => ({
      ...token,
      createdAt: token.createdAt.toISOString(),
      lastUsedAt: token.lastUsedAt?.toISOString() ?? null,
    })),
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const access = await resolveMcpAccess(session.shop, billing);
  if (!access.allowed) {
    return {
      ok: false as const,
      rawToken: null,
      error: "pro_required" as const,
    };
  }
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "");

  if (intent === "revoke") {
    const id = String(formData.get("id") ?? "");
    await revokeShopMcpToken(session.shop, id);
    return { ok: true as const, rawToken: null, error: null };
  }

  if (intent === "create") {
    const name = String(formData.get("name") ?? "").trim();
    const created = await createPersonalMcpToken(session.shop, name);
    return { ok: true as const, rawToken: created.raw, error: null };
  }

  return { ok: false as const, rawToken: null, error: null };
};

export default function AppConnect() {
  const { shop, mcpUrl, tokens, hasAccess } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const { t } = useI18n();

  return (
    <SPage heading={t("connect.title")}>
      <s-stack direction="block" gap="large">
        <s-banner tone="info">{t("connect.planNote")}</s-banner>

        {!hasAccess ? (
          <s-section>
            <s-stack direction="block" gap="base">
              <s-banner tone="warning">{t("connect.proRequired")}</s-banner>
              <s-text>
                <a href="/app/billing">{t("common.upgradeToPro")}</a>
              </s-text>
            </s-stack>
          </s-section>
        ) : null}

        {hasAccess ? (
          <>
            <s-box padding="large" borderWidth="base" borderRadius="base">
              <s-stack direction="block" gap="base">
                <s-heading>{t("connect.urlHeading")}</s-heading>
                <s-text>{t("connect.urlBody")}</s-text>
                <s-text>
                  <code>{mcpUrl}</code>
                </s-text>
                <s-text tone="neutral">{t("connect.shop", { shop })}</s-text>
              </s-stack>
            </s-box>

            <s-section heading={t("connect.tokenHeading")}>
              <s-stack direction="block" gap="base">
                <s-text>{t("connect.tokenBody")}</s-text>
                {actionData?.rawToken ? (
                  <s-banner tone="warning">
                    {t("connect.tokenOnce")}
                    <br />
                    <code>{actionData.rawToken}</code>
                  </s-banner>
                ) : null}
                <Form method="post">
                  <input type="hidden" name="intent" value="create" />
                  <s-stack direction="block" gap="base">
                    <label>
                      <s-text>{t("connect.tokenName")}</s-text>
                      <input
                        name="name"
                        placeholder={t("connect.tokenNamePlaceholder")}
                        style={{
                          width: "100%",
                          marginTop: "8px",
                          padding: "8px",
                          boxSizing: "border-box",
                        }}
                      />
                    </label>
                    <SButton variant="primary" type="submit">
                      {t("connect.createToken")}
                    </SButton>
                  </s-stack>
                </Form>
              </s-stack>
            </s-section>

            <s-section heading={t("connect.oauthHeading")}>
              <s-stack direction="block" gap="base">
                <s-text>{t("connect.oauthBody")}</s-text>
                <s-text>{t("connect.stepClaude")}</s-text>
                <s-text>{t("connect.stepChatgpt")}</s-text>
                <s-text>{t("connect.stepCursor")}</s-text>
              </s-stack>
            </s-section>

            <s-section heading={t("connect.toolsHeading")}>
              <s-stack direction="block" gap="base">
                <s-text>{t("connect.toolsBody")}</s-text>
                <s-text>{t("connect.toolsRead")}</s-text>
                <s-text>{t("connect.toolsWrite")}</s-text>
                <s-text>{t("connect.toolsPro")}</s-text>
              </s-stack>
            </s-section>

            <s-section heading={t("connect.connectedHeading")}>
              {tokens.length === 0 ? (
                <s-text>{t("connect.connectedEmpty")}</s-text>
              ) : (
                <s-stack direction="block" gap="base">
                  {tokens.map((token) => (
                    <s-box
                      key={token.id}
                      padding="base"
                      borderWidth="base"
                      borderRadius="base"
                    >
                      <s-stack direction="inline" gap="base">
                        <s-text>
                          {token.name} · {token.kind}
                        </s-text>
                        <Form method="post">
                          <input type="hidden" name="intent" value="revoke" />
                          <input type="hidden" name="id" value={token.id} />
                          <SButton tone="critical" type="submit">
                            {t("connect.revoke")}
                          </SButton>
                        </Form>
                      </s-stack>
                    </s-box>
                  ))}
                </s-stack>
              )}
            </s-section>
          </>
        ) : null}
      </s-stack>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
