import { Link } from "react-router";
import { isCatalogOffer, offerScheduleState, offerTargeting } from "../../models/offer";
import type { listOffers, OfferThumbnail } from "../../models/bundle.server";
import { useI18n } from "../../i18n/I18nProvider";
import styles from "./dashboard.module.css";

type Offer = Awaited<ReturnType<typeof listOffers>>[number];

type OffersTableProps = {
  offers: Offer[];
  thumbnails?: Record<string, OfferThumbnail>;
};

function discountTypeLabel(
  offer: Offer,
  t: ReturnType<typeof useI18n>["t"],
) {
  if (offer.offerType === "bogo") return t("offers.bogo");
  const types = new Set(offer.tiers.map((tier) => tier.discountType));
  if (types.size > 1) return t("offers.mixed");
  return types.has("fixed") ? t("offers.fixedAmount") : t("offers.percentage");
}

function formatDate(value: string | Date) {
  return new Date(value).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function OffersTable({
  offers,
  thumbnails = {},
}: OffersTableProps) {
  const { t, plural } = useI18n();
  const recentOffers = [...offers]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 5);

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>{t("table.recent")}</h2>

      {recentOffers.length === 0 ? (
        <p className={styles.metricSubtext}>
          {t("table.empty")}
          <Link className={styles.panelLink} to="/app/offers/new">
            {t("table.createFirst")}
          </Link>
        </p>
      ) : (
        <>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t("table.offerName")}</th>
                  <th>{t("table.status")}</th>
                  <th>{t("table.products")}</th>
                  <th>{t("table.discountType")}</th>
                  <th>{t("table.created")}</th>
                  <th>{t("table.redemptions")}</th>
                  <th aria-label={t("common.actions")} />
                </tr>
              </thead>
              <tbody>
                {recentOffers.map((offer) => {
                  const thumb = thumbnails[offer.id];
                  return (
                    <tr key={offer.id}>
                      <td>
                        <div className={styles.offerCell}>
                          <div className={styles.topThumb} aria-hidden="true">
                            {thumb ? (
                              <img
                                className={styles.topThumbImage}
                                src={thumb.imageUrl}
                                alt=""
                                width={40}
                                height={40}
                                loading="lazy"
                              />
                            ) : null}
                          </div>
                          <span>{offer.title}</span>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`${styles.statusBadge} ${
                            offerScheduleState(offer) === "live"
                              ? styles.statusActive
                              : styles.statusDraft
                          }`}
                        >
                          {offerScheduleState(offer) === "live"
                            ? t("status.active")
                            : offerScheduleState(offer) === "scheduled"
                              ? t("offers.scheduled")
                              : offerScheduleState(offer) === "expired"
                                ? t("offers.expired")
                                : offer.status === "paused"
                                  ? t("status.paused")
                                  : t("status.draft")}
                        </span>
                      </td>
                      <td>
                        {isCatalogOffer(
                          offer.productIds,
                          offer.collectionIds,
                        )
                          ? t("offers.allProducts")
                          : offerTargeting(
                                offer.productIds,
                                offer.collectionIds,
                              ) === "collections"
                            ? plural(
                                "offers.collectionCount",
                                offer.collectionIds.length,
                              )
                            : offer.productIds.length}
                      </td>
                      <td>{discountTypeLabel(offer, t)}</td>
                      <td>{formatDate(offer.createdAt)}</td>
                      <td>{offer.discountUses ?? 0}</td>
                      <td>
                        <Link
                          className={styles.panelLink}
                          to={`/app/offers/${offer.id}`}
                        >
                          {t("table.edit")}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className={styles.panelFooter}>
            <Link className={styles.panelLink} to="/app/offers">
              {t("table.viewAll")}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
