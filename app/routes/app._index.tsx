import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { useEffect, useRef } from "react";
import {
  Link,
  redirect,
  useFetcher,
  useLoaderData,
} from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { getBillingSummary, isBillingPlan } from "../billing.server";
import { DashboardMetrics } from "../components/dashboard/DashboardMetrics";
import { OffersTable } from "../components/dashboard/OffersTable";
import { RevenueChart } from "../components/dashboard/RevenueChart";
import { SetupGuide } from "../components/dashboard/SetupGuide";
import { ThemeWidgetStatus } from "../components/dashboard/ThemeWidgetStatus";
import { TopOffersList } from "../components/dashboard/TopOffersList";
import styles from "../components/dashboard/dashboard.module.css";
import { toShopifyAdminProtocol, themeEmbedActivateUrl } from "../components/AdminLink";
import {
  claimReviewPrompt,
  ensureShopSettings,
  fetchOfferThumbnails,
  fetchPreviewProduct,
  getShopStats,
  listOffers,
  resolveCurrentBillingPlan,
  setOnboardingDone,
  setShopBillingPlan,
} from "../models/bundle.server";
import { isOfferLive } from "../models/offer";
import {
  getShopHealth,
  syncAllActiveOfferDiscounts,
  type HealthFixAction,
  type ShopHealth,
} from "../models/health.server";
import { syncDiscountUsesForShop } from "../models/usage.server";
import {
  shouldPromptForReview,
  withReviewPrompt,
} from "../utils/review-prompt";
import { SButton, SPage } from "../components/polaris";
import { useI18n } from "../i18n/I18nProvider";
import { toBcp47, type MessageKey } from "../i18n";

function themeEditorUrlForShop(shop: string) {
  const shopHandle = shop.replace(".myshopify.com", "");
  return `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`;
}

type FixResult = {
  success: boolean;
  message: string;
};

function buildSyncFixResult(
  synced: number,
  failed: string[],
  skipped: string[],
  healthAfterSync: Awaited<ReturnType<typeof getShopHealth>>,
): FixResult {
  const discountChecks = healthAfterSync.checks.filter(
    (check) => check.id === "discount-exists" || check.id === "discount-sync",
  );
  const discountIssues = discountChecks
    .filter((check) => check.status === "error")
    .map((check) => check.message);

  if (failed.length > 0 || synced === 0) {
    const parts = [
      ...failed,
      ...skipped,
      synced === 0 && failed.length === 0
        ? "No offers were synchronized."
        : null,
    ].filter(Boolean);

    return {
      success: false,
      message:
        synced > 0
          ? `Synced ${synced} offer(s). Issues: ${parts.join("; ")}`
          : parts.join("; "),
    };
  }

  if (discountIssues.length > 0) {
    return {
      success: false,
      message: `Synced ${synced} offer(s), but verification still failed: ${discountIssues.join(" ")}`,
    };
  }

  const skippedNote =
    skipped.length > 0 ? ` Skipped: ${skipped.join("; ")}.` : "";

  return {
    success: true,
    message: `Synced discounts for ${synced} active offer(s).${skippedNote}`,
  };
}

function redirectWithSyncFeedback(request: Request, fixResult: FixResult) {
  const url = new URL(request.url);
  const params = new URLSearchParams(url.searchParams);
  params.set("syncStatus", fixResult.success ? "ok" : "error");
  params.set("syncMessage", fixResult.message);
  return redirect(`${url.pathname}?${params.toString()}`);
}

function readSyncFeedback(request: Request): FixResult | null {
  const url = new URL(request.url);
  const message = url.searchParams.get("syncMessage");
  if (!message) return null;

  return {
    message,
    success: url.searchParams.get("syncStatus") === "ok",
  };
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const shop = session.shop;

  const settings = await ensureShopSettings(shop);
  const firstRun = !settings.onboardingDone;
  const requestUrl = new URL(request.url);

  // Ask for a review once, after the first successful discounted checkout
  // (an order has actually redeemed one of the shop's app discounts).
  let syncedDiscountUses = 0;
  if (!settings.reviewPrompted) {
    try {
      syncedDiscountUses = await syncDiscountUsesForShop(admin, shop);
    } catch {
      // Never block the dashboard if usage sync fails.
    }
  }

  const offers = await listOffers(shop);
  const storedDiscountUses = offers.reduce(
    (sum, offer) => sum + (offer.discountUses ?? 0),
    0,
  );
  if (
    shouldPromptForReview(
      settings.reviewPrompted,
      Math.max(syncedDiscountUses, storedDiscountUses),
    ) &&
    (await claimReviewPrompt(shop))
  ) {
    throw redirect(
      withReviewPrompt(`${requestUrl.pathname}${requestUrl.search}`),
    );
  }

  const previewOffer =
    offers.find((offer) => isOfferLive(offer)) ?? offers[0] ?? null;

  // Skip health GraphQL on first run so the live-at-checkout screen paints
  // before merchants bounce. Streaming these requests left Suspense pending.
  const [stats, health, offerThumbnails, previewProduct] = await Promise.all([
    getShopStats(shop, offers),
    firstRun
      ? Promise.resolve({
          checks: [],
          overall: "healthy" as const,
          themeEditorUrl: themeEditorUrlForShop(shop),
        })
      : getShopHealth(admin, shop, offers),
    firstRun ? Promise.resolve({}) : fetchOfferThumbnails(admin, offers),
    fetchPreviewProduct(
      admin,
      shop,
      previewOffer?.productIds ?? [],
      previewOffer?.collectionIds ?? [],
    ),
  ]);

  const hasBillingCallback =
    requestUrl.searchParams.has("plan_handle") ||
    requestUrl.searchParams.has("charge_id");
  const storedPlan = isBillingPlan(settings.billingPlan)
    ? settings.billingPlan
    : "free";
  let currentPlan = storedPlan;

  if (hasBillingCallback) {
    const billingCheck = await billing.check();
    const activeSubscriptionNames = billingCheck.appSubscriptions
      .filter((subscription) => subscription.status === "ACTIVE")
      .map((subscription) => subscription.name);

    currentPlan = resolveCurrentBillingPlan({
      activeSubscriptionNames,
      planHandle: requestUrl.searchParams.get("plan_handle"),
      chargeId: requestUrl.searchParams.get("charge_id"),
      storedPlan,
    });

    if (currentPlan !== settings.billingPlan) {
      await setShopBillingPlan(shop, currentPlan);
    }

    if (activeSubscriptionNames.length > 0 && settings.pendingBillingPlan) {
      const { clearPendingBillingPlan } = await import("../models/bundle.server");
      await clearPendingBillingPlan(shop);
    }
  }

  const billingSummary = getBillingSummary(
    currentPlan,
    stats.totalDiscountUses,
  );
  const apiKey = process.env.SHOPIFY_API_KEY || "";

  return {
    stats,
    billing: billingSummary,
    health,
    offers,
    offerThumbnails,
    previewProduct,
    onboardingDone: settings.onboardingDone,
    themeEditorUrl: apiKey
      ? themeEmbedActivateUrl(shop, apiKey, previewProduct?.handle)
      : themeEditorUrlForShop(shop),
    syncFeedback: readSyncFeedback(request),
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "sync-discounts") {
    const { synced, failed, skipped } = await syncAllActiveOfferDiscounts(
      admin,
      session.shop,
    );
    const offers = await listOffers(session.shop);
    const healthAfterSync = await getShopHealth(admin, session.shop, offers);

    return redirectWithSyncFeedback(
      request,
      buildSyncFixResult(synced, failed, skipped, healthAfterSync),
    );
  }

  if (intent === "refresh-stats") {
    await syncDiscountUsesForShop(admin, session.shop);
    return redirect("/app");
  }

  if (intent === "dismiss-onboarding") {
    await setOnboardingDone(session.shop, true);
    return redirect("/app");
  }

  return null;
};

function HealthCheckFixButton({
  fix,
  fetcher,
}: {
  fix: HealthFixAction;
  fetcher: ReturnType<typeof useFetcher<typeof action>>;
}) {
  const isLoading = fetcher.state !== "idle";
  const { t } = useI18n();

  if (fix.href) {
    const href = fix.external
      ? toShopifyAdminProtocol(fix.href)
      : fix.href;
    return (
      <SButton href={href} target={fix.external ? "_top" : undefined}>
        {t("common.tryToFix")}
      </SButton>
    );
  }

  return (
    <fetcher.Form method="post">
      <input type="hidden" name="intent" value={fix.intent} />
      <button
        type="submit"
        className={styles.fixButton}
        disabled={isLoading}
      >
        {isLoading ? t("common.fixing") : t("common.tryToFix")}
      </button>
    </fetcher.Form>
  );
}

function formatDateRange(locale: string) {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 29);

  const formatter = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return `${formatter.format(start)} – ${formatter.format(end)}`;
}

function translateHealthCheck(
  t: (key: MessageKey, vars?: Record<string, string | number>) => string,
  check: ShopHealth["checks"][number],
) {
  const count = check.count ?? 0;
  if (check.id === "active-offers") {
    return {
      label: t("health.activeOffers"),
      message:
        check.status === "ok"
          ? t("health.activeOffersOk", { count })
          : t("health.activeOffersNone"),
    };
  }
  if (check.id === "discount-sync") {
    return {
      label: t("health.shopifyDiscounts"),
      message:
        check.status === "ok"
          ? t("health.discountsOk")
          : t("health.discountsMissing", { count }),
    };
  }
  if (check.id === "discount-exists") {
    return {
      label: t("health.verification"),
      message:
        check.status === "ok"
          ? t("health.verificationOk")
          : t("health.verificationMissing", { count }),
    };
  }
  if (check.id === "app-proxy") {
    return {
      label: t("health.storefrontApi"),
      message: t("health.storefrontOk"),
    };
  }
  return { label: check.label, message: check.message };
}

function HealthChecksPanel({
  health,
  fixFetcher,
}: {
  health: ShopHealth;
  fixFetcher: ReturnType<typeof useFetcher<typeof action>>;
}) {
  const { t } = useI18n();
  return (
    <s-section heading={t("dashboard.systemChecks")}>
      <div className={styles.healthChecks}>
        {health.checks.map((check) => {
          const copy = translateHealthCheck(t, check);
          return (
          <div key={check.id} className={styles.healthCheckRow}>
            <div className={styles.healthCheckMeta}>
              <p className={styles.healthCheckLabel}>{copy.label}</p>
              <p className={styles.healthCheckMessage}>{copy.message}</p>
            </div>
            <s-stack direction="inline" gap="base">
              <s-badge
                tone={
                  check.status === "ok"
                    ? "success"
                    : check.status === "warning"
                      ? "warning"
                      : "critical"
                }
              >
                {check.status === "ok"
                  ? t("health.ok")
                  : check.status === "warning"
                    ? t("health.warning")
                    : t("health.error")}
              </s-badge>
              {check.fix ? (
                <HealthCheckFixButton fix={check.fix} fetcher={fixFetcher} />
              ) : null}
            </s-stack>
          </div>
          );
        })}
      </div>
    </s-section>
  );
}

export default function Dashboard() {
  const {
    stats,
    billing,
    health,
    offers,
    offerThumbnails,
    previewProduct,
    onboardingDone,
    themeEditorUrl,
    syncFeedback,
  } = useLoaderData<typeof loader>();
  const fixFetcher = useFetcher<typeof action>();
  const onboardingFetcher = useFetcher<typeof action>();
  const statsFetcher = useFetcher<typeof action>();
  const shopify = useAppBridge();
  const { t, locale } = useI18n();
  const lastToastKey = useRef<string | null>(null);
  const fixResult = syncFeedback;
  const showSetupGuide = !onboardingDone;
  const seededOffer =
    offers.find((offer) => isOfferLive(offer)) ?? offers[0] ?? null;
  const customizeOfferHref = seededOffer
    ? `/app/offers/${seededOffer.id}`
    : "/app/offers/new";

  useEffect(() => {
    if (!fixResult) return;

    const toastKey = `${fixResult.success}:${fixResult.message}`;
    if (lastToastKey.current === toastKey) return;
    lastToastKey.current = toastKey;

    shopify.toast.show(fixResult.message, { isError: !fixResult.success });

    if (!syncFeedback) return;

    const url = new URL(window.location.href);
    if (
      !url.searchParams.has("syncMessage") &&
      !url.searchParams.has("syncStatus")
    ) {
      return;
    }

    url.searchParams.delete("syncMessage");
    url.searchParams.delete("syncStatus");
    window.history.replaceState({}, "", url.toString());
  }, [fixResult, shopify, syncFeedback]);

  return (
    <SPage heading={showSetupGuide ? t("dashboard.offerLive") : t("dashboard.title")}>
      {showSetupGuide ? (
        <>
          <SButton
            slot="primary-action"
            variant="primary"
            href={customizeOfferHref}
          >
            {seededOffer ? t("dashboard.customizeOffer") : t("dashboard.createOffer")}
          </SButton>
          <SButton
            slot="secondary-actions"
            variant="secondary"
            href={toShopifyAdminProtocol(themeEditorUrl)}
            target="_top"
          >
            {t("dashboard.showOnProductPages")}
          </SButton>
        </>
      ) : (
        <>
          <SButton slot="primary-action" variant="primary" href="/app/offers/new">
            {t("dashboard.createOffer")}
          </SButton>
          <SButton slot="secondary-actions" variant="secondary" href="/app/promotions">
            {t("nav.promotions")}
          </SButton>
          <SButton slot="secondary-actions" variant="secondary" href="/app/coupons">
            {t("nav.coupons")}
          </SButton>
        </>
      )}

      <div className={styles.dashboard}>
        {fixResult ? (
          <div className={styles.healthFixBanner}>
            <s-banner tone={fixResult.success ? "success" : "critical"}>
              {fixResult.message}
            </s-banner>
          </div>
        ) : null}

        {showSetupGuide ? null : (
          <s-text tone="neutral">
            {t("dashboard.reportingPeriod", {
              range: formatDateRange(toBcp47(locale)),
            })}
          </s-text>
        )}

        <ThemeWidgetStatus
          themeEditorUrl={themeEditorUrl}
          customizeOfferHref={customizeOfferHref}
          previewOffer={seededOffer}
          previewProduct={previewProduct}
        />

        {showSetupGuide && (
          <SetupGuide
            hasOffers={stats.totalOffers > 0}
            customizeOfferHref={customizeOfferHref}
            themeEditorUrl={themeEditorUrl}
            storefrontProductUrl={previewProduct?.storefrontUrl}
            productTitle={previewProduct?.title}
            dismissFetcher={onboardingFetcher}
          />
        )}

        {showSetupGuide ? null : (
          <>
            <DashboardMetrics
              activeOffers={stats.activeOffers}
              totalOffers={stats.totalOffers}
              discountUses={stats.totalDiscountUses}
              health={health}
            />

            <s-section heading={t("dashboard.promotionsAndCoupons")}>
              <s-stack direction="block" gap="base">
                <s-paragraph>
                  {t("dashboard.promotionsFree")}
                </s-paragraph>
                <s-stack direction="inline" gap="base">
                  <SButton href="/app/promotions" variant="primary">
                    {t("nav.promotions")}
                  </SButton>
                  <SButton href="/app/coupons" variant="secondary">
                    {t("nav.coupons")}
                  </SButton>
                </s-stack>
              </s-stack>
            </s-section>
          </>
        )}

        {stats.totalDiscountUses > 0 ? (
          <>
            <statsFetcher.Form method="post">
              <input type="hidden" name="intent" value="refresh-stats" />
              <SButton
                type="submit"
                variant="tertiary"
                {...(statsFetcher.state !== "idle" ? { loading: true } : {})}
              >
                {t("dashboard.refreshStats")}
              </SButton>
            </statsFetcher.Form>
            <div className={styles.midRow}>
              <RevenueChart offers={offers} />
              <TopOffersList offers={offers} thumbnails={offerThumbnails} />
            </div>
          </>
        ) : null}

        <OffersTable offers={offers} thumbnails={offerThumbnails} />

        {showSetupGuide ? null : (
          <>
            <HealthChecksPanel health={health} fixFetcher={fixFetcher} />

            <p className={styles.metricSubtext}>
              {t("dashboard.planLine")}
              <strong>{billing.planLabel}</strong>
              {billing.monthlyPrice > 0
                ? t("dashboard.perMonth", {
                    price: billing.monthlyPrice.toFixed(2),
                  })
                : t("dashboard.freeTier")}
              {" · "}
              <Link className={styles.panelLink} to="/app/billing">
                {t("dashboard.viewBilling")}
              </Link>
            </p>
          </>
        )}
      </div>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
