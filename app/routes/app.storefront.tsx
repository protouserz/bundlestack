import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, useActionData, useLoaderData, useNavigation } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { PLAN_LABELS } from "../billing.plans";
import { resolveShopAccessPlan, planAllowsStorefrontCustomization } from "../models/plan-access.server";
import {
  getStorefrontConfig,
  saveStorefrontConfig,
  syncStorefrontMetafields,
} from "../models/storefront.server";
import { fetchProductTitles } from "../models/bundle.server";
import { SButton, SPage } from "../components/polaris";
import { StorefrontSettingsForm } from "../components/storefront/StorefrontSettingsForm";
import { useI18n } from "../i18n/I18nProvider";
import styles from "../components/offer-form/offer-form.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const plan = await resolveShopAccessPlan(session.shop, billing);
  const allowed = planAllowsStorefrontCustomization(plan);
  const config = await getStorefrontConfig(session.shop);

  const ids = [
    ...new Set([
      ...config.checkoutUpsell.productIds,
      ...config.checkoutUpsell.thankYouProductIds,
    ]),
  ];
  let products: Array<{ id: string; title: string; imageUrl?: string }> = [];
  if (ids.length > 0) {
    try {
      const fetched = await fetchProductTitles(admin, ids);
      products = fetched.map((product) => ({
        id: product.id,
        title: product.title,
      }));
    } catch {
      products = [];
    }
  }
  const titleById = new Map(products.map((product) => [product.id, product.title]));
  const checkoutProducts = config.checkoutUpsell.productIds.map((id) => ({
    id,
    title: titleById.get(id) ?? id,
  }));
  const thankYouProducts = config.checkoutUpsell.thankYouProductIds.map((id) => ({
    id,
    title: titleById.get(id) ?? id,
  }));

  return {
    plan,
    planLabel: PLAN_LABELS[plan],
    allowed,
    config,
    checkoutProducts,
    thankYouProducts,
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const plan = await resolveShopAccessPlan(session.shop, billing);
  if (!planAllowsStorefrontCustomization(plan)) {
    return { error: "PRO_REQUIRED" as const, saved: false };
  }
  const formData = await request.formData();
  const rawConfig = String(formData.get("config") ?? "{}");
  let parsed: unknown = {};
  try {
    parsed = JSON.parse(rawConfig);
  } catch {
    parsed = {};
  }
  const config = await saveStorefrontConfig(session.shop, parsed);
  try {
    await syncStorefrontMetafields(admin, session.shop, config, plan);
  } catch {
    // Storefront config still saves locally if metafield sync is temporarily unavailable.
  }
  return { saved: true as const, error: null };
};

export default function StorefrontSettingsPage() {
  const { planLabel, allowed, config, checkoutProducts, thankYouProducts } =
    useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const { t } = useI18n();
  const isSaving = navigation.state === "submitting";

  if (!allowed) {
    return (
      <SPage heading={t("storefront.title")}>
        <s-banner tone="warning">
          <s-stack direction="block" gap="base">
            <s-text>
              {t("storefront.proRequired", { current: planLabel })}
            </s-text>
            <SButton variant="primary" href="/app/billing">
              {t("common.upgradeToPro")}
            </SButton>
          </s-stack>
        </s-banner>
      </SPage>
    );
  }

  return (
    <SPage heading={t("storefront.title")}>
      <Form method="post" className={styles.offerPage}>
        {actionData?.saved ? (
          <s-banner tone="success">
            <s-text>{t("storefront.saved")}</s-text>
          </s-banner>
        ) : null}
        {actionData?.error ? (
          <s-banner tone="critical">
            <s-text>{t("storefront.proRequired", { current: planLabel })}</s-text>
          </s-banner>
        ) : null}
        <StorefrontSettingsForm
          initialConfig={config}
          checkoutProducts={checkoutProducts}
          thankYouProducts={thankYouProducts}
          isSaving={isSaving}
        />
      </Form>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
