import type {
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  planAllowsAdvancedAnalytics,
  resolveShopAccessPlan,
} from "../models/plan-access.server";
import {
  getFunnelReport,
  getOptimizationSuggestions,
  getRecommendationPerformance,
} from "../models/offer-reporting.server";
import { PLAN_LABELS } from "../billing.plans";
import { SButton, SPage } from "../components/polaris";
import { AnalyticsDashboard } from "../components/analytics/AnalyticsDashboard";
import { useI18n } from "../i18n/I18nProvider";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const plan = await resolveShopAccessPlan(session.shop, billing);
  const allowed = planAllowsAdvancedAnalytics(plan);
  const planLabel = PLAN_LABELS[plan];
  if (!allowed) {
    return {
      allowed,
      planLabel,
      funnel: null,
      recommendations: null,
      suggestions: [] as Awaited<ReturnType<typeof getOptimizationSuggestions>>,
    };
  }
  const [funnel, recommendations, suggestions] = await Promise.all([
    getFunnelReport(session.shop),
    getRecommendationPerformance(session.shop),
    getOptimizationSuggestions(session.shop),
  ]);
  return { allowed, planLabel, funnel, recommendations, suggestions };
};

export default function AnalyticsPage() {
  const { allowed, planLabel, funnel, recommendations, suggestions } =
    useLoaderData<typeof loader>();
  const { t } = useI18n();

  if (!allowed || !funnel || !recommendations) {
    return (
      <SPage heading={t("analytics.title")}>
        <s-banner tone="warning">
          <s-stack direction="block" gap="base">
            <s-text>{t("analytics.proRequired", { current: planLabel })}</s-text>
            <SButton variant="primary" href="/app/billing">
              {t("common.upgradeToPro")}
            </SButton>
          </s-stack>
        </s-banner>
      </SPage>
    );
  }

  return (
    <SPage heading={t("analytics.title")}>
      <AnalyticsDashboard
        funnel={funnel}
        recommendations={recommendations}
        suggestions={suggestions}
      />
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
