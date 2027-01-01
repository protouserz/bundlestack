import { useSubmit } from "react-router";
import {
  PROMOTION_TYPE_META,
  summarizePromotionConfig,
  type PromotionRecord,
  type PromotionType,
} from "../models/promotion.types";
import { SButton } from "./polaris";
import { PromotionTypeMark } from "./promotions/PromotionTypeMark";
import { useI18n } from "../i18n/I18nProvider";
import type { MessageKey } from "../i18n";
import styles from "./promotions/promotions.module.css";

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

type PromotionCardProps = {
  promotion: PromotionRecord;
  showDelete?: boolean;
};

export function PromotionCard({
  promotion,
  showDelete = false,
}: PromotionCardProps) {
  const submit = useSubmit();
  const { t } = useI18n();
  const meta = PROMOTION_TYPE_META[promotion.promotionType];
  const live = promotion.status === "active";
  const statusKey =
    promotion.status === "active"
      ? "status.active"
      : promotion.status === "paused"
        ? "status.paused"
        : "status.draft";

  const handleDelete = () => {
    const confirmed = window.confirm(
      t("promotions.deleteConfirm", { title: promotion.title }),
    );
    if (!confirmed) return;

    void submit(
      { intent: "delete", promotionId: promotion.id },
      { method: "post" },
    );
  };

  return (
    <article className={styles.row}>
      <div>
        <div className={styles.rowTitleRow}>
          <PromotionTypeMark type={promotion.promotionType} />
          <h3 className={styles.rowTitle}>{promotion.title}</h3>
          <span className={`${styles.badge}${live ? ` ${styles.badgeLive}` : ""}`}>
            {t(statusKey)}
          </span>
          <span className={styles.badge}>
            {t(TYPE_SHORT[promotion.promotionType])}
          </span>
        </div>
        <p className={styles.rowMeta}>
          {summarizePromotionConfig(promotion.promotionType, promotion.config)}
          {promotion.discountIds.length > 0
            ? t("promotions.synced")
            : t("promotions.pending")}
        </p>
      </div>
      <div className={styles.rowActions}>
        <SButton variant="secondary" href={`${meta.href}/${promotion.id}`}>
          {t("common.edit")}
        </SButton>
        {showDelete ? (
          <SButton
            type="button"
            tone="critical"
            variant="tertiary"
            onClick={handleDelete}
          >
            {t("common.delete")}
          </SButton>
        ) : null}
      </div>
    </article>
  );
}
