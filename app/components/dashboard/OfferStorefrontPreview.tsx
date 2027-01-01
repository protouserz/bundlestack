import { useState } from "react";
import {
  DEFAULT_QUANTITY_TIERS,
  DEFAULT_WIDGET_LOOK,
  OFFER_TYPE_QUANTITY_BREAK,
  PREVIEW_EXAMPLE_AMOUNT,
  isThemeLook,
  parseLayout,
  parseMixStyle,
  storefrontPreviewModel,
  type DiscountTier,
  type StorefrontPreviewProduct,
  type WidgetLook,
} from "../../models/offer";
import { useI18n } from "../../i18n/I18nProvider";
import {
  overlayCopy,
  tierBadgeCopy,
  tierLabelCopy,
  widgetHeadingCopy,
} from "../../i18n/storefrontCopy";
import "../../../extensions/bundlestack-widget/assets/bundlestack-widget.css";
import styles from "./dashboard.module.css";

type PreviewOffer = {
  offerType: string;
  title?: string;
  tiers: DiscountTier[];
  widgetLook?: WidgetLook;
};

export function OfferStorefrontPreview({
  offer,
  product,
}: {
  offer?: PreviewOffer | null;
  product?: StorefrontPreviewProduct | null;
}) {
  const { t, locale } = useI18n();
  const source = offer?.tiers?.length
    ? offer
    : {
        offerType: OFFER_TYPE_QUANTITY_BREAK,
        tiers: DEFAULT_QUANTITY_TIERS,
      };
  const model = storefrontPreviewModel(offer, {
    exampleAmount: product?.exampleAmount,
    currencyCode: product?.currencyCode,
    locale,
  });
  const look = offer?.widgetLook ?? DEFAULT_WIDGET_LOOK;
  const matchingTheme = isThemeLook(look);
  const layout = parseLayout(look.layout);
  const placement = look.placement || "theme";
  const mixStyle = parseMixStyle(look.mixStyle);
  const detailed = mixStyle === "detailed";
  const defaultKey =
    model.rows.find((row) => row.defaultSelected)?.key ?? null;
  const [selectedKey, setSelectedKey] = useState<string | null>(defaultKey);
  const heading = widgetHeadingCopy(look.heading || model.title, t);
  const overlay = overlayCopy(source, t);
  const previewAmount =
    product?.exampleAmount && product.exampleAmount > 0
      ? product.exampleAmount
      : PREVIEW_EXAMPLE_AMOUNT;
  const selectedRow = model.rows.find((row) => row.key === selectedKey);
  const selectedTier = selectedRow
    ? source.tiers[model.rows.findIndex((row) => row.key === selectedRow.key)]
    : undefined;
  const pieceCount = Math.max(2, Math.min(3, selectedTier?.minQty || 2));
  const money = (amount: number) => {
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: product?.currencyCode?.trim() || "USD",
      }).format(amount);
    } catch {
      return `$${amount.toFixed(2)}`;
    }
  };
  const saveRate =
    selectedTier?.discountType === "percentage"
      ? (selectedTier.discountValue || 0) / 100
      : 0;
  const subtotal = previewAmount * pieceCount;
  const save =
    selectedTier?.discountType === "fixed"
      ? Math.min(subtotal, selectedTier.discountValue || 0)
      : subtotal * saveRate;
  let previewPrice = `$${previewAmount.toFixed(2)}`;
  try {
    previewPrice = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: product?.currencyCode?.trim() || "USD",
    }).format(previewAmount);
  } catch {
    previewPrice = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(previewAmount);
  }

  const widget = (
    <div className={styles.storefrontPreviewWidget}>
      <p className={styles.storefrontPreviewWidgetTitle}>{heading}</p>
      {matchingTheme ? (
        <p className={styles.storefrontPreviewThemeNote}>
          {t("widget.themeNote")}
        </p>
      ) : null}
      <div
        className={
          layout === "row"
            ? `${styles.storefrontPreviewTiers} ${styles.storefrontPreviewTiersRow}`
            : layout === "wrap"
              ? `${styles.storefrontPreviewTiers} ${styles.storefrontPreviewTiersWrap}`
              : styles.storefrontPreviewTiers
        }
        role="group"
        aria-label={t("theme.previewAria")}
      >
        {model.rows.map((row, index) => {
          const selected = selectedKey === row.key;
          const tier = source.tiers[index];
          return (
            <button
              key={row.key}
              type="button"
              className={
                selected
                  ? styles.storefrontPreviewTierSelected
                  : styles.storefrontPreviewTier
              }
              aria-pressed={selected}
              onClick={() =>
                setSelectedKey((current) =>
                  current === row.key ? null : row.key,
                )
              }
            >
              <span
                className={styles.storefrontPreviewRadio}
                aria-hidden="true"
              />
              <span className={styles.storefrontPreviewTierLabel}>
                {tier
                  ? tierLabelCopy(tier, source.offerType, t)
                  : row.label}
              </span>
              <span className={styles.storefrontPreviewTierMeta}>
                {row.ribbon ? (
                  <span className={styles.storefrontPreviewTierRibbon}>
                    {row.ribbon}
                  </span>
                ) : null}
                <span className={styles.storefrontPreviewTierBadge}>
                  {tier
                    ? tierBadgeCopy(tier, source.offerType, t)
                    : row.badge}
                </span>
                <span className={styles.storefrontPreviewPrice}>
                  {t("storefront.unitEach", { price: row.unitPrice })}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {look.subscription?.enabled && source.offerType !== "bogo" ? (
        <div className={styles.storefrontPreviewSubscribe}>
          <div className={styles.storefrontPreviewSubscribeHead}>
            <span className={styles.storefrontPreviewSubscribeTitle}>
              {t("offers.subscribeSave", {
                value: look.subscription.discountValue,
              })}
            </span>
            {look.subscription.badge.trim() ? (
              <span className={styles.storefrontPreviewSubscribeBadge}>
                {look.subscription.badge.trim()}
              </span>
            ) : null}
          </div>
          <span className={styles.storefrontPreviewSubscribeOption}>
            <span>{t("offers.subscribe")}</span>
            <strong>−{look.subscription.discountValue}%</strong>
          </span>
          <span className={styles.storefrontPreviewSubscribeOption}>
            <span>{t("offers.deliverEvery")}</span>
            <span>{look.subscription.intervals[0]}</span>
          </span>
          <span className={styles.storefrontPreviewSubscribeOption}>
            <span>{t("offers.oneTimePurchase")}</span>
          </span>
        </div>
      ) : null}
      {detailed && selectedTier ? (
        <div
          className="bundlestack-widget bundlestack-widget--mix-detailed"
          style={{
            ["--bs-navy" as string]: look.textColor,
            ["--bs-surface" as string]: look.background,
            ["--bs-emerald" as string]: look.accent,
            ["--bs-emerald-soft" as string]: look.selectedBackground,
            ["--bs-emerald-border" as string]: look.accent,
            margin: "0.75rem 0 0",
            padding: 0,
            border: "none",
          }}
        >
          <div className="bundlestack-widget__mix">
            <div className="bundlestack-widget__mix-slots">
              {Array.from({ length: pieceCount }, (_, pieceIndex) => (
                <div key={pieceIndex} className="bundlestack-widget__mix-piece">
                  {product?.imageUrl ? (
                    <img alt="" src={product.imageUrl} />
                  ) : (
                    <div
                      className="bundlestack-widget__mix-piece-photo"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="bundlestack-widget__mix-piece-label">
                      {t("widget.previewPiece", { n: pieceIndex + 1 })}
                    </p>
                    <p className="bundlestack-widget__mix-piece-title">
                      {product?.title || t("widget.previewPiece", { n: pieceIndex + 1 })}
                    </p>
                    <div className="bundlestack-widget__mix-pickers">
                      <select
                        disabled
                        aria-label={t("widget.previewPiece", { n: pieceIndex + 1 })}
                      >
                        <option>
                          {product?.title || t("widget.previewPiece", { n: pieceIndex + 1 })}
                        </option>
                      </select>
                    </div>
                  </div>
                  <span className="bundlestack-widget__mix-price">
                    {money(previewAmount)}
                  </span>
                </div>
              ))}
            </div>
            <div className="bundlestack-widget__gift">
              {product?.imageUrl ? (
                <img alt="" src={product.imageUrl} />
              ) : (
                <div
                  className="bundlestack-widget__mix-piece-photo"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="bundlestack-widget__gift-kicker">{t("widget.freeGift")}</p>
                <p className="bundlestack-widget__gift-title">{t("widget.previewGift")}</p>
              </div>
              <span className="bundlestack-widget__gift-free">{t("storefront.free")}</span>
            </div>
            <div className="bundlestack-widget__mix-totals">
              <p className="bundlestack-widget__mix-save">
                {t("widget.youSave", { amount: money(save) })}
              </p>
              <p className="bundlestack-widget__mix-total">
                {t("widget.bundleTotal")}
                <strong>{money(Math.max(0, subtotal - save))}</strong>
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );

  return (
    <div
      className={styles.storefrontPreview}
      data-placement={placement}
      style={{
        ["--preview-accent" as string]: look.accent,
        ["--preview-soft" as string]: look.selectedBackground,
        ["--preview-surface" as string]: look.background,
        ["--preview-text" as string]: look.textColor,
      }}
    >
      <div className={styles.storefrontPreviewCard}>
        <span className={styles.storefrontPreviewBadge}>{overlay}</span>
        {product?.imageUrl ? (
          <img
            className={styles.storefrontPreviewPhoto}
            src={product.imageUrl}
            alt={product.imageAlt || product.title}
          />
        ) : (
          <div className={styles.storefrontPreviewImage} aria-hidden="true" />
        )}
        {product?.title ? (
          <span className={styles.storefrontPreviewProductName}>
            {product.title}
          </span>
        ) : null}
      </div>

      <div className={styles.storefrontPreviewDetails}>
        {product?.title ? (
          <p className={styles.storefrontPreviewProductTitle}>{product.title}</p>
        ) : null}
        <p className={styles.storefrontPreviewProductPrice}>{previewPrice}</p>
        {placement === "after_price" ? widget : null}
        <label className={styles.storefrontPreviewQty}>
          <span>{t("widget.previewQty")}</span>
          <input type="number" value={1} readOnly tabIndex={-1} />
        </label>
        {placement !== "after_price" ? widget : null}
        <button
          type="button"
          className={styles.storefrontPreviewAtc}
          tabIndex={-1}
        >
          {t("widget.previewAtc")}
        </button>
      </div>
    </div>
  );
}
