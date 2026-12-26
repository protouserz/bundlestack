import { Link } from "react-router";
import {
  isCatalogOffer,
  offerDiscountSummary,
  offerTargeting,
} from "../../models/offer";
import type { listOffers, OfferThumbnail } from "../../models/bundle.server";
import { useI18n } from "../../i18n/I18nProvider";
import styles from "./dashboard.module.css";

type Offer = Awaited<ReturnType<typeof listOffers>>[number];

type TopOffersListProps = {
  offers: Offer[];
  thumbnails?: Record<string, OfferThumbnail>;
};

export function TopOffersList({
  offers,
  thumbnails = {},
}: TopOffersListProps) {
  const { t, plural } = useI18n();
  const topOffers = [...offers]
    .sort((a, b) => (b.discountUses ?? 0) - (a.discountUses ?? 0))
    .slice(0, 3);

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>{t("top.title")}</h2>

      {topOffers.length === 0 ? (
        <p className={styles.metricSubtext}>{t("top.empty")}</p>
      ) : (
        <ul className={styles.topList}>
          {topOffers.map((offer) => {
            const thumb = thumbnails[offer.id];
            return (
              <li key={offer.id} className={styles.topItem}>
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
                <div className={styles.topMeta}>
                  <p className={styles.topName}>{offer.title}</p>
                  <p className={styles.topDetail}>
                    {isCatalogOffer(offer.productIds, offer.collectionIds)
                      ? t("offers.allProducts")
                      : offerTargeting(offer.productIds, offer.collectionIds) ===
                          "collections"
                        ? plural(
                            "offers.collectionCount",
                            offer.collectionIds.length,
                          )
                        : plural("offers.productCount", offer.productIds.length)}{" "}
                    · {offerDiscountSummary(offer)}
                  </p>
                </div>
                <span className={styles.topRevenue}>
                  {t("top.uses", { count: offer.discountUses ?? 0 })}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <div className={styles.panelFooter}>
        <Link className={styles.panelLink} to="/app/offers">
          {t("table.viewAll")}
        </Link>
      </div>
    </div>
  );
}
