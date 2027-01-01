import { useEffect, useState } from "react";
import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import {
  redirect,
  useFetcher,
  useLoaderData,
  useNavigation,
} from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { StatCard } from "../components/StatCard";
import { toShopifyAdminProtocol } from "../components/AdminLink";
import { SButton, SPage } from "../components/polaris";
import { useI18n } from "../i18n/I18nProvider";
import styles from "../components/ui.module.css";
import {
  billingReturnUrl,
  buildExitIframePath,
  createBillingConfirmationUrl,
  formatBillingError,
  getShopifyAppPricingUrl,
  isManagedPricingBillingError,
  usesShopifyAppPricingSubscriptions,
  resolveBillingTestMode,
} from "../billing-session.server";
import { openBillingHandoff } from "../billing-client";
import {
  getBillingPeriodForShopifyPlan,
  getShopifyPlanForTier,
  getTierForShopifyPlan,
  SHOPIFY_BILLING_PLANS,
} from "../billing.shopify";
import {
  formatPlanPrice,
  normalizeBillingPlan,
  PLAN_ORDER,
  PLAN_TRIAL_DAYS,
  type BillingPeriod,
  type BillingPlan,
  type PaidBillingPlan,
} from "../billing.plans";
import { getBillingSummary, isBillingPlan } from "../billing.server";
import {
  clearPendingBillingPlan,
  getShopSettings,
  getShopStats,
  resolveCurrentBillingPlan,
  resolvePendingBillingPeriod,
  resolvePendingBillingPlan,
  setPendingBillingPlan,
  setShopBillingPlan,
} from "../models/bundle.server";

type BillingContext = Awaited<ReturnType<typeof authenticate.admin>>;

function parseBillingPeriod(value: FormDataEntryValue | null): BillingPeriod {
  return value === "annual" ? "annual" : "monthly";
}

async function requestPaidPlan(
  { admin, session }: BillingContext,
  request: Request,
  plan: PaidBillingPlan,
  period: BillingPeriod,
  activeSubscriptionNames: string[],
) {
  const shopifyPlan = getShopifyPlanForTier(plan, period);
  if (!shopifyPlan) {
    throw new Error("Invalid billing plan selected.");
  }

  const isTest = await resolveBillingTestMode(admin);
  const returnUrl = billingReturnUrl(request);
  const hasActiveSubscription = activeSubscriptionNames.length > 0;
  const confirmationUrl = await createBillingConfirmationUrl(
    admin,
    shopifyPlan,
    returnUrl,
    isTest,
    hasActiveSubscription
      ? { replacementBehavior: "APPLY_IMMEDIATELY" }
      : { trialDays: PLAN_TRIAL_DAYS },
  );

  await setPendingBillingPlan(session.shop, plan, period);

  return {
    exitIframePath: buildExitIframePath(request, session.shop, confirmationUrl),
  };
}

async function loadBillingPage(request: Request, billingContext: BillingContext) {
  const { session, billing, admin } = billingContext;
  const requestUrl = new URL(request.url);

  const [stats, settings, billingTestMode] = await Promise.all([
    getShopStats(session.shop),
    getShopSettings(session.shop),
    resolveBillingTestMode(admin),
  ]);

  const billingCheck = await billing.check();
  const activeSubscriptions = billingCheck.appSubscriptions.filter(
    (subscription) => subscription.status === "ACTIVE",
  );
  const activeSubscriptionNames = activeSubscriptions.map(
    (subscription) => subscription.name,
  );

  const planHandle = requestUrl.searchParams.get("plan_handle");
  const chargeId = requestUrl.searchParams.get("charge_id");
  const storedPlan = normalizeBillingPlan(settings.billingPlan);

  const currentPlan = resolveCurrentBillingPlan({
    activeSubscriptionNames,
    planHandle,
    chargeId,
    storedPlan,
  });
  const pendingPlan = resolvePendingBillingPlan(settings.pendingBillingPlan);
  const pendingPeriod = resolvePendingBillingPeriod(settings.pendingBillingPlan);
  const currentBillingPeriod: BillingPeriod = activeSubscriptionNames.some(
    (name) => getBillingPeriodForShopifyPlan(name) === "annual",
  )
    ? "annual"
    : "monthly";

  if (currentPlan !== settings.billingPlan) {
    await setShopBillingPlan(session.shop, currentPlan);
  }

  if (chargeId || (activeSubscriptionNames.length > 0 && settings.pendingBillingPlan)) {
    await clearPendingBillingPlan(session.shop);
  }

  const billingSummary = getBillingSummary(
    currentPlan,
    stats.totalDiscountUses,
  );
  const shopHandle = session.shop.replace(".myshopify.com", "");
  const pendingShopifyPlan = pendingPlan
    ? getShopifyPlanForTier(pendingPlan, pendingPeriod)
    : null;
  const hasActiveShopifySubscription = activeSubscriptions.length > 0;
  const needsSubscriptionApproval =
    pendingPlan !== null &&
    pendingShopifyPlan !== null &&
    !activeSubscriptionNames.includes(pendingShopifyPlan);
  const billingError = requestUrl.searchParams.get("billing_error");
  const usesShopifyAppPricing =
    usesShopifyAppPricingSubscriptions(activeSubscriptionNames);
  const shopifyPricingUrl = getShopifyAppPricingUrl(session.shop);

  return {
    billing: billingSummary,
    pendingPlan,
    pendingPeriod,
    currentBillingPeriod,
    activeSubscriptions,
    activeSubscriptionNames,
    hasActiveShopifySubscription,
    needsSubscriptionApproval,
    pendingShopifyPlan,
    billingTestMode,
    billingError,
    usesShopifyAppPricing,
    shopifyPricingUrl,
    themeEditorUrl: `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`,
  };
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const billingContext = await authenticate.admin(request);
  const requestUrl = new URL(request.url);

  if (requestUrl.searchParams.has("subscribe")) {
    const params = new URLSearchParams(requestUrl.searchParams);
    params.delete("subscribe");
    const query = params.toString();
    throw redirect(query ? `/app/billing?${query}` : "/app/billing");
  }

  const page = await loadBillingPage(request, billingContext);

  if (
    requestUrl.searchParams.has("plan_handle") ||
    requestUrl.searchParams.has("charge_id")
  ) {
    const params = new URLSearchParams(requestUrl.searchParams);
    params.delete("plan_handle");
    params.delete("charge_id");
    const query = params.toString();
    throw redirect(query ? `/app/billing?${query}` : "/app/billing");
  }

  return page;
};

async function cancelActiveSubscriptions(
  billing: BillingContext["billing"],
  isTest: boolean,
) {
  const billingCheck = await billing.check();

  for (const subscription of billingCheck.appSubscriptions) {
    if (subscription.status !== "ACTIVE") continue;
    await billing.cancel({
      subscriptionId: subscription.id,
      isTest,
      prorate: true,
    });
  }
}

export const action = async ({ request }: ActionFunctionArgs) => {
  const billingContext = await authenticate.admin(request);
  const { billing, session, admin, redirect: shopifyRedirect } = billingContext;
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "");
  const isTest = await resolveBillingTestMode(admin);

  const redirectToShopifyPricing = () => {
    throw shopifyRedirect(getShopifyAppPricingUrl(session.shop), {
      target: "_top",
    });
  };

  if (intent === "cancel") {
    await cancelActiveSubscriptions(billing, isTest);
    await setShopBillingPlan(session.shop, "free");
    await clearPendingBillingPlan(session.shop);
    return redirect("/app/billing");
  }

  if (intent === "subscribe") {
    const planValue = String(formData.get("plan") ?? "");
    if (!isBillingPlan(planValue)) {
      return { error: "Invalid billing plan selected." };
    }

    const plan = planValue as BillingPlan;
    const period = parseBillingPeriod(formData.get("period"));

    if (plan === "free") {
      await cancelActiveSubscriptions(billing, isTest);
      await setShopBillingPlan(session.shop, "free");
      await clearPendingBillingPlan(session.shop);
      return redirect("/app/billing");
    }

    const billingCheck = await billing.check();
    const activeSubscriptionNames = billingCheck.appSubscriptions
      .filter((subscription) => subscription.status === "ACTIVE")
      .map((subscription) => subscription.name);

    if (usesShopifyAppPricingSubscriptions(activeSubscriptionNames)) {
      redirectToShopifyPricing();
    }

    try {
      return await requestPaidPlan(
        billingContext,
        request,
        plan,
        period,
        activeSubscriptionNames,
      );
    } catch (error) {
      if (isManagedPricingBillingError(error)) {
        redirectToShopifyPricing();
      }
      return { error: formatBillingError(error) };
    }
  }

  const legacyPlan = formData.get("plan");
  const allowedPlans = new Set<string>(Object.values(SHOPIFY_BILLING_PLANS));
  if (typeof legacyPlan === "string" && allowedPlans.has(legacyPlan)) {
    const tier = getTierForShopifyPlan(legacyPlan);
    if (tier && tier !== "free") {
      const period = parseBillingPeriod(formData.get("period"));
      const billingCheck = await billing.check();
      const activeSubscriptionNames = billingCheck.appSubscriptions
        .filter((subscription) => subscription.status === "ACTIVE")
        .map((subscription) => subscription.name);
      try {
        return await requestPaidPlan(
          billingContext,
          request,
          tier,
          period,
          activeSubscriptionNames,
        );
      } catch (error) {
        if (isManagedPricingBillingError(error)) {
          redirectToShopifyPricing();
        }
        return { error: formatBillingError(error) };
      }
    }
  }

  return { error: "Invalid billing action." };
};

function PlanCard({
  plan,
  period,
  currentPlan,
  currentPeriod,
  hasActiveSubscription,
  usesShopifyAppPricing,
  subscribeFetcher,
}: {
  plan: BillingPlan;
  period: BillingPeriod;
  currentPlan: BillingPlan;
  currentPeriod: BillingPeriod;
  hasActiveSubscription: boolean;
  usesShopifyAppPricing: boolean;
  subscribeFetcher: ReturnType<typeof useFetcher<typeof action>>;
}) {
  const navigation = useNavigation();
  const { t } = useI18n();
  const featureKeys =
    plan === "free"
      ? ([
          "billing.freeF0",
          "billing.freeF1",
          "billing.freeF2",
          "billing.freeF3",
          "billing.freeF4",
          "billing.freeF5",
        ] as const)
      : plan === "scale"
        ? ([
            "billing.scaleF0",
            "billing.scaleF1",
            "billing.scaleF2",
            "billing.scaleF3",
            "billing.scaleF4",
          ] as const)
        : ([
            "billing.proF0",
            "billing.proF1",
            "billing.proF2",
            "billing.proF3",
            "billing.proF4",
            "billing.proF5",
          ] as const);
  const features = featureKeys.map((key) => t(key));
  const planLabel =
    plan === "free"
      ? t("common.free")
      : plan === "scale"
        ? t("common.scale")
        : t("common.pro");
  const isCurrentPlan =
    plan === currentPlan &&
    (plan === "free" || hasActiveSubscription);
  const isPeriodSwitch =
    isCurrentPlan && plan !== "free" && period !== currentPeriod;
  const isCurrent = isCurrentPlan && !isPeriodSwitch;
  const planIndex = PLAN_ORDER.indexOf(plan);
  const currentIndex = PLAN_ORDER.indexOf(currentPlan);
  const isUpgrade =
    planIndex > currentIndex ||
    (planIndex === currentIndex && period === "annual" && currentPeriod === "monthly");
  const isBusy =
    navigation.state !== "idle" || subscribeFetcher.state !== "idle";

  const buttonLabel =
    plan === "free"
      ? t("billing.switchFree")
      : usesShopifyAppPricing
        ? t("billing.changeInShopify", { plan: planLabel })
        : isUpgrade
          ? t("billing.upgradeTo", { plan: planLabel })
          : t("billing.downgradeTo", { plan: planLabel });

  const capText =
    plan === "free"
      ? t("billing.freeCap")
      : plan === "scale"
        ? t("billing.scaleCap")
        : t("billing.proCap");

  return (
    <s-box
      padding="large"
      borderWidth="base"
      borderRadius="base"
      background={isCurrent ? "subdued" : undefined}
    >
      <s-stack direction="block" gap="large">
        <s-stack direction="block" gap="base">
          <s-stack direction="inline" gap="base">
            <s-heading>{planLabel}</s-heading>
            {isCurrent && (
              <s-badge tone="success">{t("common.currentPlan")}</s-badge>
            )}
          </s-stack>
          <s-stack direction="inline" gap="base">
            <span className={styles.priceLarge}>
              {formatPlanPrice(plan, period)}
            </span>
            <s-text tone="neutral">
              {period === "annual" && plan !== "free"
                ? t("billing.perYear")
                : t("billing.perMonth")}
            </s-text>
          </s-stack>
          {period === "annual" && plan !== "free" ? (
            <s-badge tone="success">{t("billing.annualNote")}</s-badge>
          ) : null}
          <s-text tone="neutral">{capText}</s-text>
        </s-stack>

        <s-stack direction="block" gap="base">
          {features.map((feature) => (
            <s-text key={feature}>✓ {feature}</s-text>
          ))}
        </s-stack>

        {!isCurrent && plan === "free" && (
          <subscribeFetcher.Form method="post">
            <input type="hidden" name="intent" value="subscribe" />
            <input type="hidden" name="plan" value="free" />
            <SButton
              type="submit"
              variant="tertiary"
              {...(isBusy ? { loading: true } : {})}
            >
              {buttonLabel}
            </SButton>
          </subscribeFetcher.Form>
        )}

        {(!isCurrentPlan || isPeriodSwitch) && plan !== "free" && (
          <subscribeFetcher.Form method="post">
            <input type="hidden" name="intent" value="subscribe" />
            <input type="hidden" name="plan" value={plan} />
            <input type="hidden" name="period" value={period} />
            <SButton
              type="submit"
              variant={isUpgrade || isPeriodSwitch ? "primary" : "tertiary"}
              {...(isBusy ? { loading: true } : {})}
            >
              {buttonLabel}
            </SButton>
          </subscribeFetcher.Form>
        )}

        {isCurrent && plan !== "free" && hasActiveSubscription && (
          <subscribeFetcher.Form method="post">
            <input type="hidden" name="intent" value="cancel" />
            <SButton
              type="submit"
              variant="tertiary"
              {...(isBusy ? { loading: true } : {})}
            >
              {t("billing.cancelPaid")}
            </SButton>
          </subscribeFetcher.Form>
        )}
      </s-stack>
    </s-box>
  );
}

function PendingApprovalBanner({
  pendingPlan,
  pendingPeriod,
  currentPlanLabel,
  billingTestMode,
  subscribeFetcher,
}: {
  pendingPlan: BillingPlan;
  pendingPeriod: BillingPeriod;
  currentPlanLabel: string;
  billingTestMode: boolean;
  subscribeFetcher: ReturnType<typeof useFetcher<typeof action>>;
}) {
  const { t } = useI18n();
  const pendingLabel =
    pendingPlan === "free"
      ? t("common.free")
      : pendingPlan === "scale"
        ? t("common.scale")
        : t("common.pro");
  const periodLabel =
    pendingPeriod === "annual" ? t("billing.perYear") : t("billing.perMonth");
  return (
    <s-banner tone="warning">
      <s-stack direction="block" gap="base">
        <s-text>
          {t("billing.approvePendingPeriod", {
            plan: pendingLabel,
            price: `${formatPlanPrice(pendingPlan, pendingPeriod)} ${periodLabel}`,
            current: currentPlanLabel,
          })}
        </s-text>
        <subscribeFetcher.Form method="post">
          <input type="hidden" name="intent" value="subscribe" />
          <input type="hidden" name="plan" value={pendingPlan} />
          <input type="hidden" name="period" value={pendingPeriod} />
          <SButton type="submit" variant="primary">
            {t("billing.approveInShopify", { plan: pendingLabel })}
          </SButton>
        </subscribeFetcher.Form>
        {billingTestMode && (
          <s-text tone="neutral">{t("billing.testMode")}</s-text>
        )}
      </s-stack>
    </s-banner>
  );
}

export default function BillingPage() {
  const subscribeFetcher = useFetcher<typeof action>();
  const {
    billing,
    pendingPlan,
    pendingPeriod,
    currentBillingPeriod,
    activeSubscriptionNames,
    needsSubscriptionApproval,
    pendingShopifyPlan,
    billingTestMode,
    themeEditorUrl,
    activeSubscriptions,
    hasActiveShopifySubscription,
    billingError,
    usesShopifyAppPricing,
  } = useLoaderData<typeof loader>();
  const [billingPeriod, setBillingPeriod] =
    useState<BillingPeriod>(currentBillingPeriod);
  const fetcherData = subscribeFetcher.data;
  const errorMessage =
    (fetcherData && "error" in fetcherData ? fetcherData.error : undefined) ??
    billingError;

  useEffect(() => {
    if (!fetcherData || !("exitIframePath" in fetcherData)) return;
    if (!fetcherData.exitIframePath) return;
    openBillingHandoff(fetcherData.exitIframePath);
  }, [fetcherData]);

  const { t } = useI18n();
  const currentPlanLabel =
    billing.plan === "free"
      ? t("common.free")
      : billing.plan === "scale"
        ? t("common.scale")
        : t("common.pro");
  const currentPeriodLabel =
    currentBillingPeriod === "annual"
      ? t("billing.perYear")
      : t("billing.perMonth");

  return (
    <SPage heading={t("billing.title")}>
      <s-stack direction="block" gap="large">
        {errorMessage && (
          <s-banner tone="critical">{errorMessage}</s-banner>
        )}

        {usesShopifyAppPricing && (
          <s-banner tone="info">
            <s-text>{t("billing.hosted")}</s-text>
          </s-banner>
        )}

        <s-box padding="large" borderWidth="base" borderRadius="base" background="subdued">
          <s-text tone="neutral">{t("billing.intro")}</s-text>
        </s-box>

        {needsSubscriptionApproval && pendingPlan && pendingShopifyPlan && (
          <PendingApprovalBanner
            pendingPlan={pendingPlan}
            pendingPeriod={pendingPeriod}
            currentPlanLabel={currentPlanLabel}
            billingTestMode={billingTestMode}
            subscribeFetcher={subscribeFetcher}
          />
        )}

        <s-section heading={t("billing.current")}>
          <s-stack direction="block" gap="large">
            <div className={styles.gridStats}>
              <StatCard
                label={t("billing.plan")}
                value={currentPlanLabel}
              />
              <StatCard
                label={t("billing.price")}
                value={
                  billing.plan === "free"
                    ? "$0.00"
                    : `${formatPlanPrice(billing.plan, currentBillingPeriod)} ${currentPeriodLabel}`
                }
              />
              <StatCard
                label={t("billing.redemptions")}
                value={String(billing.discountRedemptions)}
              />
            </div>

            {activeSubscriptionNames.length > 0 && (
              <s-box padding="large" borderWidth="base" borderRadius="base">
                <s-stack direction="block" gap="base">
                  <s-heading>{t("billing.subscription")}</s-heading>
                  {activeSubscriptions.map((subscription) => (
                    <s-text key={subscription.id}>
                      {t("billing.active", { name: subscription.name })}
                    </s-text>
                  ))}
                </s-stack>
              </s-box>
            )}
          </s-stack>
        </s-section>

        <s-section heading={t("billing.plans")}>
          <s-stack direction="block" gap="large">
            <s-paragraph>{t("billing.plansIntro")}</s-paragraph>

            <s-stack direction="inline" gap="base">
              <div className={styles.periodToggle} role="group">
                <button
                  type="button"
                  className={`${styles.periodButton} ${
                    billingPeriod === "monthly" ? styles.periodButtonActive : ""
                  }`}
                  aria-pressed={billingPeriod === "monthly"}
                  onClick={() => setBillingPeriod("monthly")}
                >
                  {t("billing.monthlyBilling")}
                </button>
                <button
                  type="button"
                  className={`${styles.periodButton} ${
                    billingPeriod === "annual" ? styles.periodButtonActive : ""
                  }`}
                  aria-pressed={billingPeriod === "annual"}
                  onClick={() => setBillingPeriod("annual")}
                >
                  {t("billing.annualBilling")} · {t("billing.annualNote")}
                </button>
              </div>
              <s-text tone="neutral">{t("billing.trialNote")}</s-text>
            </s-stack>

            <div className={styles.gridCards}>
              {PLAN_ORDER.map((plan) => (
                <PlanCard
                  key={plan}
                  plan={plan}
                  period={billingPeriod}
                  currentPlan={billing.plan}
                  currentPeriod={currentBillingPeriod}
                  hasActiveSubscription={hasActiveShopifySubscription}
                  usesShopifyAppPricing={usesShopifyAppPricing}
                  subscribeFetcher={subscribeFetcher}
                />
              ))}
            </div>

            <s-box padding="large" borderWidth="base" borderRadius="base">
              <s-stack direction="block" gap="base">
                <s-heading>{t("billing.how")}</s-heading>
                <s-unordered-list>
                  <s-list-item>{t("billing.howFree")}</s-list-item>
                  <s-list-item>{t("billing.howPro")}</s-list-item>
                  <s-list-item>{t("billing.howReturn")}</s-list-item>
                  <s-list-item>{t("billing.howRedemptions")}</s-list-item>
                  <s-list-item>{t("billing.howUninstall")}</s-list-item>
                </s-unordered-list>
              </s-stack>
            </s-box>
          </s-stack>
        </s-section>

        <s-section heading={t("billing.uninstall")}>
          <s-stack direction="block" gap="large">
            <s-paragraph>{t("billing.uninstallBody")}</s-paragraph>

            <s-box padding="large" borderWidth="base" borderRadius="base" background="subdued">
              <s-stack direction="block" gap="base">
                <s-text>{t("billing.deleted")}</s-text>
                <s-text>{t("billing.erased")}</s-text>
                <s-text>
                  {t("billing.removeTheme")}{" "}
                  <a
                    href={toShopifyAdminProtocol(themeEditorUrl)}
                    target="_top"
                    rel="noreferrer"
                  >
                    {t("billing.openTheme")}
                  </a>
                </s-text>
              </s-stack>
            </s-box>
          </s-stack>
        </s-section>
      </s-stack>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
