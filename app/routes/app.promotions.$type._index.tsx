import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { redirect, useLoaderData, useParams, useSubmit } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  deletePromotion,
  deletePromotionsByType,
  listPromotions,
  removePromotionRecord,
} from "../models/promotion.server";
import { deletePromotionDiscounts } from "../models/promotion-sync.server";
import { assertPromotionPlanAccess } from "../models/promotion-access.server";
import { syncStorefrontMetafieldsForShop } from "../models/storefront.server";
import { promotionTypeFromSlug } from "../models/promotion-routes";
import { PROMOTION_TYPE_META } from "../models/promotion.types";
import { PLAN_LABELS } from "../billing.plans";
import { SButton, SPage } from "../components/polaris";
import { PromotionCard } from "../components/PromotionCard";
import { useI18n } from "../i18n/I18nProvider";
import type { MessageKey } from "../i18n";
import type { PromotionType } from "../models/promotion.types";
import styles from "../components/promotions/promotions.module.css";

const TYPE_LABEL: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogo",
  free_gift: "promotions.gifts",
  progressive_gifts: "promotions.progressiveGifts",
  mix_match: "promotions.mix",
  bundle_builder: "promotions.builder",
  fbt: "promotions.fbt",
  ai_recommendation: "promotions.ai_recommendation",
  add_on: "promotions.add_on",
  free_shipping: "promotions.free_shipping",
};

const TYPE_SHORT: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogoShort",
  free_gift: "promotions.giftsShort",
  progressive_gifts: "promotions.progressiveGiftsShort",
  mix_match: "promotions.mixShort",
  bundle_builder: "promotions.builderShort",
  fbt: "promotions.fbtShort",
  ai_recommendation: "promotions.aiRecommendationShort",
  add_on: "promotions.addOnShort",
  free_shipping: "promotions.freeShippingShort",
};

const TYPE_DESC: Record<PromotionType, MessageKey> = {
  bogo: "promotions.bogoDesc",
  free_gift: "promotions.giftsDesc",
  progressive_gifts: "promotions.progressiveGiftsDesc",
  mix_match: "promotions.mixDesc",
  bundle_builder: "promotions.builderDesc",
  fbt: "promotions.fbtDesc",
  ai_recommendation: "promotions.aiRecommendationDesc",
  add_on: "promotions.addOnDesc",
  free_shipping: "promotions.freeShippingDesc",
};

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
  const { session, billing } = await authenticate.admin(request);
  const promotionType = promotionTypeFromSlug(params.type);
  if (!promotionType) {
    throw new Response("Not found", { status: 404 });
  }

  const access = await assertPromotionPlanAccess(
    session.shop,
    promotionType,
    billing,
  );

  if (!access.allowed) {
    return {
      promotions: [] as Awaited<ReturnType<typeof listPromotions>>,
      promotionType,
      access: {
        ...access,
        planLabel: PLAN_LABELS[access.plan],
      },
    };
  }

  const promotions = await listPromotions(session.shop, promotionType);
  return {
    promotions,
    promotionType,
    access: {
      ...access,
      planLabel: PLAN_LABELS[access.plan],
    },
  };
};

export const action = async ({ request, params }: ActionFunctionArgs) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const promotionType = promotionTypeFromSlug(params.type);
  if (!promotionType) {
    throw new Response("Not found", { status: 404 });
  }

  const access = await assertPromotionPlanAccess(
    session.shop,
    promotionType,
    billing,
  );
  if (!access.allowed) {
    return redirect("/app/billing");
  }

  const formData = await request.formData();
  const intent = formData.get("intent");
  const listPath = PROMOTION_TYPE_META[promotionType].href;

  if (intent === "delete") {
    const promotionId = String(formData.get("promotionId") ?? "");
    if (!promotionId) {
      throw new Response("Missing promotion ID", { status: 400 });
    }

    const promotion = await deletePromotion(session.shop, promotionId);
    await deletePromotionDiscounts(admin, promotion);
    await removePromotionRecord(session.shop, promotionId);
    try {
      await syncStorefrontMetafieldsForShop(admin, session.shop);
    } catch {
      // Checkout upsell metafields refresh best-effort.
    }
    return redirect(listPath);
  }

  if (intent === "delete-all") {
    const promotions = await listPromotions(session.shop, promotionType);
    for (const promotion of promotions) {
      await deletePromotionDiscounts(admin, promotion);
    }
    await deletePromotionsByType(session.shop, promotionType);
    try {
      await syncStorefrontMetafieldsForShop(admin, session.shop);
    } catch {
      // Checkout upsell metafields refresh best-effort.
    }
    return redirect(listPath);
  }

  throw new Response("Unknown action", { status: 400 });
};

export default function PromotionTypeIndex() {
  const { promotions, promotionType, access } = useLoaderData<typeof loader>();
  const params = useParams();
  const submit = useSubmit();
  const { t } = useI18n();
  const meta = PROMOTION_TYPE_META[promotionType];
  const label = t(TYPE_LABEL[promotionType]);
  const shortLabel = t(TYPE_SHORT[promotionType]);
  const description = t(TYPE_DESC[promotionType]);

  if (!access.allowed) {
    return (
      <SPage heading={label}>
        <s-banner tone="warning">
          <s-stack direction="block" gap="base">
            <s-text>
              {t("promotions.locked", {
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

  return (
    <SPage heading={label}>
      <SButton
        slot="primary-action"
        variant="primary"
        href={`${meta.href}/new`}
      >
        {t("promotions.createTitle", { label: shortLabel })}
      </SButton>

      <div className={styles.page}>
        <a className={styles.backLink} href="/app/promotions">
          {t("promotions.allPromotions")}
        </a>

        <div className={styles.intro}>
          <p className={styles.introCopy}>{description}</p>
          {promotions.length > 0 ? (
            <SButton
              variant="tertiary"
              tone="critical"
              command="--show"
              commandFor="delete-all-promotions-modal"
            >
              {t("common.deleteAll")}
            </SButton>
          ) : (
            <span className={styles.introCount}>
              {t("promotions.live", { count: 0 })}
            </span>
          )}
        </div>

        {promotions.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>
              {t("promotions.emptyTitle", { label })}
            </p>
            <p className={styles.emptyBody}>{description}</p>
            <SButton variant="primary" href={`${meta.href}/new`}>
              {t("promotions.createTitle", { label: shortLabel })}
            </SButton>
          </div>
        ) : (
          <div className={styles.list}>
            {promotions.map((promotion) => (
              <PromotionCard
                key={promotion.id}
                promotion={promotion}
                showDelete
              />
            ))}
          </div>
        )}
      </div>

      {promotions.length > 0 ? (
        <s-modal
          id="delete-all-promotions-modal"
          heading={t("promotions.deleteAllTitle", { label })}
          accessibilityLabel={t("promotions.deleteAllA11y", { label })}
        >
          <s-stack direction="block" gap="base">
            <s-paragraph>
              {t("promotions.deleteAllBody", { count: promotions.length })}
            </s-paragraph>
          </s-stack>
          <SButton
            slot="secondary-actions"
            variant="secondary"
            commandFor="delete-all-promotions-modal"
            command="--hide"
          >
            {t("common.cancel")}
          </SButton>
          <SButton
            slot="primary-action"
            variant="primary"
            tone="critical"
            onClick={() =>
              submit({ intent: "delete-all" }, { method: "post" })
            }
          >
            {t("common.deleteAll")}
          </SButton>
        </s-modal>
      ) : null}

      <span hidden>{params.type}</span>
    </SPage>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
