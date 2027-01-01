import { Fragment } from "react";
import { useSubmit } from "react-router";
import { isBogoOffer, offerDiscountSummary, offerScheduleState } from "../models/offer";
import type { listOffers } from "../models/bundle.server";
import { useI18n } from "../i18n/I18nProvider";
import { SButton } from "./polaris";
import styles from "./promotions/promotions.module.css";

type Offer = Awaited<ReturnType<typeof listOffers>>[number];

type OfferCardProps = {
  offer: Offer;
  showTiers?: boolean;
  showDelete?: boolean;
};

export function OfferCard({
  offer,
  showTiers = false,
  showDelete = false,
}: OfferCardProps) {
  const submit = useSubmit();
  const { t } = useI18n();
  const schedule = offerScheduleState(offer);
  const live = schedule === "live";
  const statusLabel =
    schedule === "live"
      ? t("status.active")
      : schedule === "scheduled"
        ? t("offers.scheduled")
        : schedule === "expired"
          ? t("offers.expired")
          : schedule === "paused"
            ? t("status.paused")
            : t("status.draft");
  const synced = offer.discountIds.length > 0;
  const typeLabel = isBogoOffer(offer.offerType)
    ? t("offers.bogo")
    : t("offers.quantityBreak");

  const handleDelete = () => {
    const confirmed = window.confirm(
      t("offers.deleteConfirm", { title: offer.title }),
    );
    if (!confirmed) return;

    void submit(
      { intent: "delete", offerId: offer.id },
      { method: "post" },
    );
  };

  return (
    <article className={styles.row}>
      <div>
        <div className={styles.rowTitleRow}>
          <h3 className={styles.rowTitle}>{offer.title}</h3>
          <span className={`${styles.badge}${live ? ` ${styles.badgeLive}` : ""}`}>
            {statusLabel}
          </span>
          <span className={styles.badge}>{typeLabel}</span>
        </div>
        <p className={styles.rowMeta}>
          {showTiers ? (
            isBogoOffer(offer.offerType) ? (
              <span className={styles.ticket}>{offerDiscountSummary(offer)}</span>
            ) : (
              offer.tiers.map((tier) => (
                <Fragment key={tier.minQty}>
                  <span className={styles.ticket}>
                    {t("offers.buyQty", { qty: tier.minQty })}
                  </span>
                  <span>
                    {tier.discountType === "percentage"
                      ? t("offers.pctOff", { value: tier.discountValue })
                      : t("offers.amtOff", { value: tier.discountValue })}
                  </span>
                </Fragment>
              ))
            )
          ) : (
            <span>
              {t("offers.tiersRedemptions", {
                tiers: offer.tiers.length,
                uses: offer.discountUses ?? 0,
              })}
            </span>
          )}
          {showTiers ? (
            <span>
              {t("offers.redemptionsCount", {
                count: offer.discountUses ?? 0,
              })}
            </span>
          ) : null}
          <span>
            {synced ? t("offers.synced") : t("offers.notSynced")}
          </span>
        </p>
      </div>
      <div className={styles.rowActions}>
        <SButton variant="secondary" href={`/app/offers/${offer.id}`}>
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
