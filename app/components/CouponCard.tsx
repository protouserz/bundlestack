import { useSubmit } from "react-router";
import type { CouponRecord } from "../models/coupon.types";
import { SButton } from "./polaris";
import { useI18n } from "../i18n/I18nProvider";
import styles from "./promotions/promotions.module.css";

type CouponCardProps = {
  coupon: CouponRecord;
  showDelete?: boolean;
};

export function CouponCard({ coupon, showDelete = false }: CouponCardProps) {
  const submit = useSubmit();
  const { t } = useI18n();
  const live = coupon.status === "active";
  const statusKey =
    coupon.status === "active"
      ? "status.active"
      : coupon.status === "paused"
        ? "status.paused"
        : "status.draft";

  const handleDelete = () => {
    const confirmed = window.confirm(
      t("coupons.deleteConfirm", { title: coupon.title, code: coupon.code }),
    );
    if (!confirmed) return;

    void submit(
      { intent: "delete", couponId: coupon.id },
      { method: "post" },
    );
  };

  return (
    <article className={styles.row}>
      <div>
        <div className={styles.rowTitleRow}>
          <h3 className={styles.rowTitle}>{coupon.title}</h3>
          <span className={`${styles.badge}${live ? ` ${styles.badgeLive}` : ""}`}>
            {t(statusKey)}
          </span>
        </div>
        <p className={styles.rowMeta}>
          <span className={styles.ticket}>{coupon.code}</span>
          <span>
            {coupon.discountType === "percentage"
              ? t("offers.pctOff", { value: coupon.discountValue })
              : t("offers.amtOff", {
                  value: coupon.discountValue.toFixed(2),
                })}
          </span>
          <span>
            {coupon.discountId ? t("coupons.synced") : t("coupons.notSynced")}
          </span>
        </p>
      </div>
      <div className={styles.rowActions}>
        <SButton variant="secondary" href={`/app/coupons/${coupon.id}`}>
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
