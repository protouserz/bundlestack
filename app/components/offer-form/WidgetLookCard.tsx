import {
  DEFAULT_WIDGET_LOOK,
  PREVIEW_EXAMPLE_AMOUNT,
  WIDGET_LOOK_PRESETS,
  isThemeLook,
  parseLayout,
  parseMixStyle,
  widgetLayoutClass,
  widgetMixClass,
  type DiscountTier,
  type SubscriptionConfig,
  type WidgetLook,
} from "../../models/offer";
import { useI18n } from "../../i18n/I18nProvider";
import {
  tierBadgeCopy,
  tierLabelCopy,
  widgetHeadingCopy,
} from "../../i18n/storefrontCopy";
import "../../../extensions/bundlestack-widget/assets/bundlestack-widget.css";
import styles from "./offer-form.module.css";

type WidgetLookCardProps = {
  look: WidgetLook;
  onChange: (look: WidgetLook) => void;
  offerType: string;
  tiers: DiscountTier[];
  subscription?: SubscriptionConfig;
};

function presetSelected(
  preset: (typeof WIDGET_LOOK_PRESETS)[number],
  look: WidgetLook,
) {
  if (preset.id === "theme") return isThemeLook(look);
  if (isThemeLook(look)) return false;
  return (
    preset.look.accent === look.accent &&
    preset.look.background === look.background &&
    preset.look.textColor === look.textColor &&
    preset.look.selectedBackground === look.selectedBackground
  );
}

export function WidgetLookCard({
  look,
  onChange,
  offerType,
  tiers,
  subscription,
}: WidgetLookCardProps) {
  const { t } = useI18n();
  const rows = tiers;
  const selectedIndex = Math.min(1, Math.max(0, rows.length - 1));
  const matchingTheme = isThemeLook(look);
  const layout = parseLayout(look.layout);
  const placement = look.placement || "theme";
  const mixStyle = parseMixStyle(look.mixStyle);
  const layoutClass = [widgetLayoutClass(layout), widgetMixClass(mixStyle)]
    .filter(Boolean)
    .join(" ");
  const previewPrice = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
  }).format(PREVIEW_EXAMPLE_AMOUNT);
  const presetLabel = (id: string, fallback: string) => {
    if (id === "theme") return t("widget.matchTheme");
    if (id === "emerald") return t("widget.emerald");
    if (id === "navy") return t("widget.navy");
    return fallback;
  };

  const setField = <K extends keyof WidgetLook>(field: K, value: WidgetLook[K]) => {
    onChange({ ...look, matchTheme: false, [field]: value });
  };

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>{t("widget.look")}</h2>
      <p className={styles.cardDescription}>
        {t("widget.lookHelp")}
      </p>

      <div className={styles.lookPresets} role="group" aria-label={t("widget.presets")}>
        {WIDGET_LOOK_PRESETS.map((preset) => {
          const selected = presetSelected(preset, look);
          return (
            <button
              key={preset.id}
              type="button"
              className={
                selected ? styles.lookPresetSelected : styles.lookPreset
              }
              aria-pressed={selected}
              onClick={() =>
                onChange({
                  ...preset.look,
                  heading: look.heading || preset.look.heading,
                  layout,
                  placement,
                  mixStyle,
                  ...(look.subscription
                    ? { subscription: look.subscription }
                    : {}),
                })
              }
            >
              {presetLabel(preset.id, preset.label)}
            </button>
          );
        })}
      </div>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("widget.heading")}</span>
        <input
          className={styles.input}
          name="widgetHeading"
          maxLength={80}
          value={look.heading}
          onChange={(event) =>
            onChange({ ...look, heading: event.target.value })
          }
        />
      </label>

      <input
        type="hidden"
        name="widgetMatchTheme"
        value={matchingTheme ? "true" : "false"}
      />
      <input type="hidden" name="widgetLayout" value={layout} />
      <input type="hidden" name="widgetPlacement" value={placement} />
      <input type="hidden" name="widgetMixStyle" value={mixStyle} />

      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("widget.mixStyle")}</span>
        <select
          className={styles.select}
          value={mixStyle}
          onChange={(event) =>
            onChange({
              ...look,
              mixStyle: parseMixStyle(event.target.value),
            })
          }
        >
          <option value="classic">{t("widget.mixStyleClassic")}</option>
          <option value="detailed">{t("widget.mixStyleDetailed")}</option>
        </select>
        <span className={styles.cardDescription}>{t("widget.mixStyleHelp")}</span>
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("widget.layout")}</span>
        <select
          className={styles.select}
          value={layout}
          onChange={(event) =>
            onChange({
              ...look,
              layout: parseLayout(event.target.value),
            })
          }
        >
          <option value="stack">{t("widget.layoutStack")}</option>
          <option value="row">{t("widget.layoutRow")}</option>
          <option value="wrap">{t("widget.layoutWrap")}</option>
        </select>
        <span className={styles.cardDescription}>{t("widget.layoutHelp")}</span>
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("widget.placement")}</span>
        <select
          className={styles.select}
          value={placement}
          onChange={(event) => {
            const value = event.target.value;
            onChange({
              ...look,
              placement:
                value === "after_price" || value === "before_atc"
                  ? value
                  : "theme",
            });
          }}
        >
          <option value="theme">{t("widget.placementTheme")}</option>
          <option value="after_price">{t("widget.placementAfterPrice")}</option>
          <option value="before_atc">{t("widget.placementBeforeAtc")}</option>
        </select>
        <span className={styles.cardDescription}>{t("widget.placementHelp")}</span>
      </label>

      {matchingTheme ? (
        <p className={styles.cardDescription}>
          {t("widget.liveTheme")}
        </p>
      ) : (
        <div className={styles.lookColors}>
          {(
            [
              ["accent", t("widget.accent"), look.accent],
              ["background", t("widget.background"), look.background],
              ["textColor", t("widget.text"), look.textColor],
              ["selectedBackground", t("widget.selectedRow"), look.selectedBackground],
            ] as const
          ).map(([field, label, value]) => (
            <label key={field} className={styles.colorField}>
              <span className={styles.fieldLabel}>{label}</span>
              <span className={styles.colorRow}>
                <input
                  type="color"
                  value={value}
                  aria-label={t("widget.colorAria", { label })}
                  onChange={(event) => setField(field, event.target.value)}
                />
                <input
                  className={styles.input}
                  name={
                    field === "textColor"
                      ? "widgetTextColor"
                      : field === "selectedBackground"
                        ? "widgetSelectedBackground"
                        : field === "background"
                          ? "widgetBackground"
                          : "widgetAccent"
                  }
                  value={value}
                  onChange={(event) => setField(field, event.target.value)}
                />
              </span>
            </label>
          ))}
        </div>
      )}

      <p className={styles.cardDescription}>{t("widget.preview")}</p>
      <div className={styles.lookPreviewPage} data-placement={placement}>
        <p className={styles.lookPreviewPrice}>{previewPrice}</p>
        {placement === "after_price" ? (
          <WidgetPreview
            look={look}
            layoutClass={layoutClass}
            offerType={offerType}
            rows={rows}
            selectedIndex={selectedIndex}
            mixStyle={mixStyle}
            subscription={subscription}
          />
        ) : null}
        <label className={styles.lookPreviewQty}>
          <span>{t("widget.previewQty")}</span>
          <input type="number" value={1} readOnly tabIndex={-1} />
        </label>
        {placement !== "after_price" ? (
          <WidgetPreview
            look={look}
            layoutClass={layoutClass}
            offerType={offerType}
            rows={rows}
            selectedIndex={selectedIndex}
            mixStyle={mixStyle}
            subscription={subscription}
          />
        ) : null}
        <button type="button" className={styles.lookPreviewAtc} tabIndex={-1}>
          {t("widget.previewAtc")}
        </button>
      </div>
    </section>
  );
}

function WidgetPreview({
  look,
  layoutClass,
  offerType,
  rows,
  selectedIndex,
  mixStyle,
  subscription,
}: {
  look: WidgetLook;
  layoutClass: string;
  offerType: string;
  rows: DiscountTier[];
  selectedIndex: number;
  mixStyle: WidgetLook["mixStyle"];
  subscription?: SubscriptionConfig;
}) {
  const { t } = useI18n();
  const detailed = mixStyle === "detailed";
  const selectedTier = rows[selectedIndex];
  const pieceCount = Math.max(2, Math.min(3, selectedTier?.minQty || 2));
  const unit = PREVIEW_EXAMPLE_AMOUNT;
  const saveRate =
    selectedTier?.discountType === "percentage"
      ? (selectedTier.discountValue || 0) / 100
      : 0;
  const subtotal = unit * pieceCount;
  const save =
    selectedTier?.discountType === "fixed"
      ? Math.min(subtotal, selectedTier.discountValue || 0)
      : subtotal * saveRate;
  const money = (amount: number) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
    }).format(amount);
  return (
    <div
      className={
        layoutClass ? `bundlestack-widget ${layoutClass}` : "bundlestack-widget"
      }
      style={{
        ["--bs-navy" as string]: look.textColor,
        ["--bs-surface" as string]: look.background,
        ["--bs-emerald" as string]: look.accent,
        ["--bs-emerald-soft" as string]: look.selectedBackground,
        ["--bs-emerald-border" as string]: look.accent,
        margin: 0,
      }}
    >
      <div className="bundlestack-widget__header">
        <p className="bundlestack-widget__title">
          {widgetHeadingCopy(look.heading || DEFAULT_WIDGET_LOOK.heading, t)}
        </p>
      </div>
      <div className="bundlestack-widget__tiers" role="group">
        {rows.map((tier, index) => {
          const selected = index === selectedIndex;
          return (
            <div key={`${tier.minQty}-${index}`} style={{ display: "contents" }}>
              <div
                className={
                  selected
                    ? "bundlestack-widget__tier bundlestack-widget__tier--selected"
                    : "bundlestack-widget__tier"
                }
                aria-pressed={selected}
              >
                <span className="bundlestack-widget__tier-radio" aria-hidden="true" />
                <span className="bundlestack-widget__tier-label">
                  {tierLabelCopy(tier, offerType, t)}
                </span>
                <span className="bundlestack-widget__tier-meta">
                  {tier.badge?.trim() ? (
                    <span className="bundlestack-widget__tier-ribbon">
                      {tier.badge.trim().slice(0, 40)}
                    </span>
                  ) : null}
                  <span className="bundlestack-widget__tier-badge">
                    {tierBadgeCopy(tier, offerType, t)}
                  </span>
                </span>
              </div>
              {detailed && selected ? (
                <div className="bundlestack-widget__mix bundlestack-widget__mix--in-tier">
                  <div className="bundlestack-widget__mix-slots">
                    {Array.from({ length: pieceCount }, (_, pieceIndex) => (
                      <div
                        key={pieceIndex}
                        className="bundlestack-widget__mix-piece"
                      >
                        <div
                          className="bundlestack-widget__mix-piece-photo"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="bundlestack-widget__mix-piece-label">
                            {t("widget.previewPiece", { n: pieceIndex + 1 })}
                          </p>
                          <p className="bundlestack-widget__mix-piece-title">
                            {t("widget.previewPiece", { n: pieceIndex + 1 })}
                          </p>
                          <div className="bundlestack-widget__mix-pickers">
                            <select disabled aria-label={t("widget.previewPiece", { n: pieceIndex + 1 })}>
                              <option>{t("widget.previewPiece", { n: pieceIndex + 1 })}</option>
                            </select>
                            <select disabled aria-label={t("widget.layout")}>
                              <option>Default</option>
                            </select>
                          </div>
                        </div>
                        <span className="bundlestack-widget__mix-price">
                          {money(unit)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bundlestack-widget__gift">
                    <div
                      className="bundlestack-widget__mix-piece-photo"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="bundlestack-widget__gift-kicker">
                        {t("widget.freeGift")}
                      </p>
                      <p className="bundlestack-widget__gift-title">
                        {t("widget.previewGift")}
                      </p>
                    </div>
                    <span className="bundlestack-widget__gift-free">
                      {t("storefront.free")}
                    </span>
                  </div>
                  <div className="bundlestack-widget__mix-totals">
                    <p className="bundlestack-widget__mix-save">
                      {t("widget.youSave", { amount: money(save) })}
                    </p>
                    <p className="bundlestack-widget__mix-total">
                      {t("widget.bundleTotal")}
                      <strong>{money(subtotal - save)}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="bundlestack-widget__mix-add"
                    tabIndex={-1}
                  >
                    {t("widget.previewAtc")}
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      {subscription?.enabled && offerType !== "bogo" ? (
        <div className="bundlestack-widget__subscribe">
          <div className="bundlestack-widget__subscribe-head">
            <p className="bundlestack-widget__subscribe-title">
              {t("offers.subscribeSave", {
                value: subscription.discountValue,
              })}
            </p>
            {subscription.badge.trim() ? (
              <span className="bundlestack-widget__subscribe-badge">
                {subscription.badge.trim()}
              </span>
            ) : null}
          </div>
          <span className="bundlestack-widget__subscribe-option">
            <input type="radio" checked readOnly tabIndex={-1} />
            <span>{t("offers.subscribe")}</span>
            <span className="bundlestack-widget__subscribe-save">
              −{subscription.discountValue}%
            </span>
          </span>
          <span className="bundlestack-widget__subscribe-option bundlestack-widget__subscribe-freq">
            <span>{t("offers.deliverEvery")}</span>
            <select disabled tabIndex={-1}>
              {subscription.intervals.map((interval) => (
                <option key={interval}>{interval}</option>
              ))}
            </select>
          </span>
          <span className="bundlestack-widget__subscribe-option">
            <input type="radio" readOnly tabIndex={-1} />
            <span>{t("offers.oneTimePurchase")}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}
