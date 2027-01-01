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
import prisma from "../db.server";
import { isBillingPlan, isPaidPlan } from "../billing.server";
import {
  getShopSettings,
  resolveCurrentBillingPlan,
} from "../models/bundle.server";

type ShopContactResponse = {
  data?: {
    shop?: {
      email?: string | null;
      contactEmail?: string | null;
    };
  };
};

async function getSessionProfile(sessionId: string) {
  return prisma.session.findUnique({
    where: { id: sessionId },
    select: { email: true, firstName: true, lastName: true },
  });
}

async function resolveMerchantContactEmail(
  admin: Awaited<ReturnType<typeof authenticate.admin>>["admin"],
  sessionEmail?: string | null,
) {
  if (sessionEmail) {
    return sessionEmail;
  }

  const response = await admin.graphql(
    `#graphql
      query shopContactEmail {
        shop {
          email
          contactEmail
        }
      }`,
  );
  const json = (await response.json()) as ShopContactResponse;
  const shop = json.data?.shop;

  return shop?.contactEmail || shop?.email || null;
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const [profile, settings] = await Promise.all([
    getSessionProfile(session.id),
    getShopSettings(session.shop),
  ]);

  const storedPlan = isBillingPlan(settings.billingPlan)
    ? settings.billingPlan
    : "free";

  let hasSupport = isPaidPlan(storedPlan);
  try {
    const billingCheck = await billing.check();
    const activeSubscriptionNames = billingCheck.appSubscriptions
      .filter((subscription) => subscription.status === "ACTIVE")
      .map((subscription) => subscription.name);
    const currentPlan = resolveCurrentBillingPlan({
      activeSubscriptionNames,
      storedPlan,
    });
    hasSupport = isPaidPlan(currentPlan);
  } catch {
    // Keep the stored plan if Shopify billing is unavailable.
  }

  return {
    shop: session.shop,
    userName:
      [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || null,
    hasSupport,
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const formData = await request.formData();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!subject || !message) {
    return {
      ok: false as const,
      error: "Subject and message are required.",
    };
  }

  const settings = await getShopSettings(session.shop);
  const storedPlan = isBillingPlan(settings.billingPlan)
    ? settings.billingPlan
    : "free";
  let hasSupport = isPaidPlan(storedPlan);
  try {
    const billingCheck = await billing.check();
    const activeSubscriptionNames = billingCheck.appSubscriptions
      .filter((subscription) => subscription.status === "ACTIVE")
      .map((subscription) => subscription.name);
    hasSupport = isPaidPlan(
      resolveCurrentBillingPlan({
        activeSubscriptionNames,
        storedPlan,
      }),
    );
  } catch {
    // Fall back to stored plan.
  }

  if (!hasSupport) {
    return {
      ok: false as const,
      error: "Customer support is included with the Pro plan ($2/month).",
    };
  }

  const profile = await getSessionProfile(session.id);
  const contactEmail = await resolveMerchantContactEmail(admin, profile?.email);

  console.info(
    JSON.stringify({
      event: "support_request",
      shop: session.shop,
      contactEmail,
      subject,
      message,
    }),
  );

  return {
    ok: true as const,
  };
};

export default function AppSupport() {
  const { shop, userName, hasSupport } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const { t } = useI18n();

  return (
    <SPage heading={t("support.title")}>
      <s-stack direction="block" gap="large">
        {actionData?.ok ? (
          <s-banner tone="success">
            {t("support.thanks")}
          </s-banner>
        ) : null}

        {actionData && !actionData.ok ? (
          <s-banner tone="critical">
            {actionData.error === "Subject and message are required."
              ? t("support.required")
              : actionData.error ===
                  "Customer support is included with the Pro plan ($2/month)."
                ? t("support.proOnly")
                : actionData.error}
          </s-banner>
        ) : null}

        <s-box padding="large" borderWidth="base" borderRadius="base" background="subdued">
          <s-stack direction="block" gap="base">
            <s-heading>{t("support.account")}</s-heading>
            <s-text>{t("support.store", { shop })}</s-text>
            {userName ? (
              <s-text>{t("support.signedIn", { name: userName })}</s-text>
            ) : null}
            <s-text>{t("support.replies")}</s-text>
          </s-stack>
        </s-box>

        <s-section heading={t("support.send")}>
          {hasSupport ? (
          <Form method="post">
            <s-stack direction="block" gap="base">
              <label>
                <s-text>{t("support.subject")}</s-text>
                <input
                  name="subject"
                  required
                  maxLength={120}
                  placeholder={t("support.subjectPh")}
                  style={{
                    width: "100%",
                    marginTop: "8px",
                    padding: "8px",
                    boxSizing: "border-box",
                  }}
                />
              </label>
              <label>
                <s-text>{t("support.message")}</s-text>
                <textarea
                  name="message"
                  required
                  rows={6}
                  maxLength={4000}
                  placeholder={t("support.messagePh")}
                  style={{
                    width: "100%",
                    marginTop: "8px",
                    padding: "8px",
                    boxSizing: "border-box",
                  }}
                />
              </label>
              <s-text tone="neutral">{t("support.privacyNote")}</s-text>
              <div>
                <s-button type="submit" variant="primary">
                  {t("support.sendBtn")}
                </s-button>
              </div>
            </s-stack>
          </Form>
          ) : (
            <s-box padding="large" borderWidth="base" borderRadius="base">
              <s-stack direction="block" gap="base">
                <s-text>{t("support.locked")}</s-text>
                <SButton variant="primary" href="/app/billing">
                  {t("common.upgradeToPro")}
                </SButton>
              </s-stack>
            </s-box>
          )}
        </s-section>

        <s-section heading={t("support.faq")}>
          <s-stack direction="block" gap="base">
            <s-text>
              <strong>{t("support.faqDiscount")}</strong>
              {t("support.faqDiscountBody")}
            </s-text>
            <s-text>
              <strong>{t("support.faqWidget")}</strong>
              {t("support.faqWidgetBody")}
            </s-text>
            <s-text>
              <strong>{t("support.faqUninstall")}</strong>
              {t("support.faqUninstallBody")}
            </s-text>
          </s-stack>
        </s-section>
      </s-stack>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
