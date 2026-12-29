import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { redirect, useLoaderData, useSubmit } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { CouponCard } from "../components/CouponCard";
import { PLAN_LABELS } from "../billing.plans";
import { assertCouponsPlanAccess } from "../models/coupon-access.server";
import {
  deleteAllCoupons,
  deleteCoupon,
  listCoupons,
  removeCouponRecord,
} from "../models/coupon.server";
import { deleteShopifyDiscountCodes } from "../models/discount-code.server";
import { SButton, SPage } from "../components/polaris";
import { useI18n } from "../i18n/I18nProvider";
import styles from "../components/promotions/promotions.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const access = await assertCouponsPlanAccess(session.shop, billing);

  if (!access.allowed) {
    return {
      coupons: [] as Awaited<ReturnType<typeof listCoupons>>,
      access: {
        ...access,
        planLabel: PLAN_LABELS[access.plan],
      },
    };
  }

  const coupons = await listCoupons(session.shop);
  return {
    coupons,
    access: {
      ...access,
      planLabel: PLAN_LABELS[access.plan],
    },
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const access = await assertCouponsPlanAccess(session.shop, billing);
  if (!access.allowed) {
    return redirect("/app/billing");
  }

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "delete") {
    const couponId = String(formData.get("couponId") ?? "");
    if (!couponId) {
      throw new Response("Missing coupon ID", { status: 400 });
    }

    const coupon = await deleteCoupon(session.shop, couponId);
    if (coupon.discountId) {
      await deleteShopifyDiscountCodes(admin, [coupon.discountId]);
    }
    await removeCouponRecord(session.shop, couponId);
    return redirect("/app/coupons");
  }

  if (intent === "delete-all") {
    const coupons = await deleteAllCoupons(session.shop);
    const discountIds = coupons
      .map((coupon) => coupon.discountId)
      .filter((id): id is string => Boolean(id));
    await deleteShopifyDiscountCodes(admin, discountIds);
    return redirect("/app/coupons");
  }

  throw new Response("Unknown action", { status: 400 });
};

export default function CouponsIndex() {
  const { coupons, access } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const { t } = useI18n();

  if (!access.allowed) {
    return (
      <SPage heading={t("coupons.title")}>
        <s-banner tone="warning">
          <s-stack direction="block" gap="base">
            <s-text>
              {t("coupons.lockedBanner", {
                plan: t("common.pro"),
                current:
                  access.plan === "free" ? t("common.free") : t("common.pro"),
              })}
            </s-text>
            <SButton variant="primary" href="/app/billing">
              {t("common.upgradeToPro")}
            </SButton>
          </s-stack>
        </s-banner>
      </SPage>
    );
  }

  const handleDeleteAll = () => {
    submit({ intent: "delete-all" }, { method: "post" });
  };

  return (
    <SPage heading={t("coupons.title")}>
      <SButton slot="primary-action" variant="primary" href="/app/coupons/new">
        {t("coupons.create")}
      </SButton>

      <div className={styles.page}>
        <div className={styles.intro}>
          <p className={styles.introCopy}>{t("coupons.intro")}</p>
          {coupons.length > 0 ? (
            <SButton
              variant="tertiary"
              tone="critical"
              command="--show"
              commandFor="delete-all-coupons-modal"
            >
              {t("common.deleteAll")}
            </SButton>
          ) : (
            <span className={styles.introCount}>{t("coupons.noCodes")}</span>
          )}
        </div>

        {coupons.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>{t("coupons.emptyTitle")}</p>
            <p className={styles.emptyBody}>{t("coupons.emptyBody")}</p>
            <span className={styles.ticket}>SAVE10</span>
            <SButton variant="primary" href="/app/coupons/new">
              {t("coupons.create")}
            </SButton>
          </div>
        ) : (
          <div className={styles.list}>
            {coupons.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} showDelete />
            ))}
          </div>
        )}
      </div>

      {coupons.length > 0 ? (
        <s-modal
          id="delete-all-coupons-modal"
          heading={t("coupons.deleteAllTitle")}
          accessibilityLabel={t("coupons.deleteAllA11y")}
        >
          <s-stack direction="block" gap="base">
            <s-paragraph>
              {t("coupons.deleteAllBody", { count: coupons.length })}
            </s-paragraph>
          </s-stack>

          <SButton
            slot="secondary-actions"
            variant="secondary"
            commandFor="delete-all-coupons-modal"
            command="--hide"
          >
            {t("common.cancel")}
          </SButton>
          <SButton
            slot="primary-action"
            variant="primary"
            tone="critical"
            onClick={handleDeleteAll}
          >
            {t("common.deleteAll")}
          </SButton>
        </s-modal>
      ) : null}
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
