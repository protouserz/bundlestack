import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_BOGO_TIERS,
  DEFAULT_BOGO_TITLE,
  DEFAULT_OFFER_TITLE,
  DEFAULT_SUBSCRIPTION,
  DEFAULT_WIDGET_LOOK,
  bogoLabel,
  isBogoOffer,
} from "../../models/offer";
import { useLeaveWithSaveBar } from "../AdminLink";
import { ProductPickerField } from "../ProductPickerField";
import { SButton } from "../polaris";
import { useI18n } from "../../i18n/I18nProvider";
import { WidgetLookCard } from "./WidgetLookCard";
import styles from "./offer-form.module.css";

function toDateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 16);
}

export const DEFAULT_TIERS = [
  {
    minQty: 2,
    discountType: "percentage",
    discountValue: 10,
    label: "Save 10%",
  },
  {
    minQty: 3,
    discountType: "percentage",
    discountValue: 15,
    label: "Save 15%",
  },
];

export function OfferForm({
  mode,
  defaultTitle = "",
  defaultStatus = "active",
  defaultOfferType = "quantity_break",
  defaultAllProducts,
  initialProducts = [],
  initialCollections = [],
  initialTiers = DEFAULT_TIERS,
  defaultWidgetLook,
  defaultStartsAt = null,
  defaultEndsAt = null,
  error,
  discountUses,
  discountCount,
  defaultExperimentEnabled = false,
  defaultExperimentSplit = 50,
  defaultVariantBLabel = "Variant B",
  defaultVariantBTiers,
  deleteButton,
  isSaving = false,
}) {
  const [tiers, setTiers] = useState(initialTiers);
  const [experimentEnabled, setExperimentEnabled] = useState(
    Boolean(defaultExperimentEnabled),
  );
  const [experimentSplit, setExperimentSplit] = useState(
    Math.min(95, Math.max(5, Math.round(defaultExperimentSplit || 50))),
  );
  const [variantBLabel, setVariantBLabel] = useState(
    defaultVariantBLabel || "Variant B",
  );
  const [variantBTiers, setVariantBTiers] = useState(
    defaultVariantBTiers && defaultVariantBTiers.length > 0
      ? defaultVariantBTiers
      : DEFAULT_TIERS,
  );
  const [title, setTitle] = useState(defaultTitle);
  const [status, setStatus] = useState(defaultStatus);
  const [startsAt, setStartsAt] = useState(toDateInputValue(defaultStartsAt));
  const [endsAt, setEndsAt] = useState(toDateInputValue(defaultEndsAt));
  const [offerType, setOfferType] = useState(defaultOfferType);
  const [targeting, setTargeting] = useState(
    initialCollections.length > 0
      ? "collections"
      : (defaultAllProducts ??
          (mode === "create" || initialProducts.length === 0))
        ? "all"
        : "products",
  );
  const [productCount, setProductCount] = useState(initialProducts.length);
  const [collectionCount, setCollectionCount] = useState(
    initialCollections.length,
  );
  const [widgetLook, setWidgetLook] = useState(
    defaultWidgetLook ?? DEFAULT_WIDGET_LOOK,
  );
  const [subscription, setSubscription] = useState(
    defaultWidgetLook?.subscription ?? DEFAULT_SUBSCRIPTION,
  );
  const tiersInputRef = useRef(null);

  useEffect(() => {
    const input = tiersInputRef.current;

    if (!input) return;
    const value = JSON.stringify(tiers);

    if (input.value !== value) {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, [tiers]);

  const updateTier = (index, field, value) => {
    setTiers((current) =>
      current.map((tier, i) => {
        if (i !== index) return tier;

        if (field === "minQty" || field === "discountValue") {
          const numeric = Number(value) || 0;
          const next = { ...tier, [field]: numeric };

          if (field === "discountValue") {
            next.label = `Save ${numeric}%`;
          }

          return next;
        }

        if (field === "badge") {
          return { ...tier, badge: value.trim().slice(0, 40) };
        }

        return { ...tier, [field]: value };
      }),
    );
  };

  const handleOfferTypeChange = (value) => {
    setOfferType(value);

    if (value === "bogo") {
      setExperimentEnabled(false);
      setTiers((current) =>
        current.length === 1 && (current[0].getQty ?? 0) > 0
          ? current
          : DEFAULT_BOGO_TIERS,
      );

      if (
        mode === "create" &&
        (title === defaultTitle ||
          title === DEFAULT_OFFER_TITLE ||
          title === "Volume Discount Offer")
      ) {
        setTitle(DEFAULT_BOGO_TITLE);
      }

      return;
    }

    setTiers((current) =>
      current.some((tier) => (tier.getQty ?? 0) > 0) ? DEFAULT_TIERS : current,
    );

    if (mode === "create" && title === DEFAULT_BOGO_TITLE) {
      setTitle(defaultTitle || "Volume Discount Offer");
    }
  };

  const updateBogoQty = (field, value) => {
    const numeric = Math.max(1, Math.min(10, Number(value) || 1));

    setTiers((current) => {
      const buyQty = field === "minQty" ? numeric : (current[0]?.minQty ?? 1);
      const getQty = field === "getQty" ? numeric : (current[0]?.getQty ?? 1);

      return [
        {
          minQty: buyQty,
          getQty,
          discountType: "percentage",
          discountValue: 100,
          label: bogoLabel(buyQty, getQty),
        },
      ];
    });
  };

  const addTier = () => {
    setTiers((current) => {
      const nextQty = (current.at(-1)?.minQty ?? 1) + 1;
      const nextDiscount = Math.min(
        (current.at(-1)?.discountValue ?? 10) + 5,
        50,
      );

      return [
        ...current,
        {
          minQty: nextQty,
          discountType: "percentage",
          discountValue: nextDiscount,
          label: `Save ${nextDiscount}%`,
        },
      ];
    });
  };

  const removeTier = (index) => {
    setTiers((current) => current.filter((_, i) => i !== index));
  };

  const updateVariantBTier = (index, field, value) => {
    setVariantBTiers((current) =>
      current.map((tier, i) => {
        if (i !== index) return tier;

        if (field === "minQty" || field === "discountValue") {
          const numeric = Number(value) || 0;
          const next = { ...tier, [field]: numeric };

          if (field === "discountValue") {
            next.label = `Save ${numeric}%`;
          }

          return next;
        }

        if (field === "badge") {
          return { ...tier, badge: value.trim().slice(0, 40) };
        }

        return { ...tier, [field]: value };
      }),
    );
  };

  const addVariantBTier = () => {
    setVariantBTiers((current) => {
      const last = current.at(-1);
      const nextQty = (last?.minQty ?? 1) + 1;
      const nextDiscount = Math.min((last?.discountValue ?? 10) + 5, 50);

      return [
        ...current,
        {
          minQty: nextQty,
          discountType: "percentage",
          discountValue: nextDiscount,
          label: `Save ${nextDiscount}%`,
        },
      ];
    });
  };

  const removeVariantBTier = (index) => {
    setVariantBTiers((current) => current.filter((_, i) => i !== index));
  };

  const handleProductsChange = useCallback((count) => {
    setProductCount(count);
  }, []);
  const handleCollectionsChange = useCallback((count) => {
    setCollectionCount(count);
  }, []);
  const leaveWithSaveBar = useLeaveWithSaveBar();
  const { t, plural } = useI18n();
  const offerTypes = [
    { value: "quantity_break", label: t("offers.typeQuantity") },
    { value: "bogo", label: t("offers.typeBogo") },
  ];
  const statusOptions = [
    {
      value: "active",
      label: t("status.active"),
      help: t("status.activeHelpOffer"),
    },
    {
      value: "draft",
      label: t("status.draft"),
      help: t("status.draftHelpOffer"),
    },
    {
      value: "paused",
      label: t("status.paused"),
      help: t("status.pausedHelpOffer"),
    },
  ];
  const offerTypeLabel = (value) =>
    offerTypes.find((type) => type.value === value)?.label ??
    t("offers.typeQuantity");
  const statusHelp =
    statusOptions.find((option) => option.value === status)?.help ?? "";

  return (
    <>
      <div className={styles.pageHeader}>
        <SButton
          variant="tertiary"
          type="button"
          onClick={() => {
            void leaveWithSaveBar("/app/offers");
          }}
        >
          {t("offers.back")}
        </SButton>
        <div className={styles.formActions}>
          <SButton
            variant="secondary"
            type="button"
            onClick={() => {
              void leaveWithSaveBar("/app/offers");
            }}
          >
            {t("common.cancel")}
          </SButton>
          <SButton variant="primary" type="submit" disabled={isSaving}>
            {isSaving
              ? t("common.saving")
              : mode === "create"
                ? t("offers.create")
                : t("common.save")}
          </SButton>
        </div>
      </div>

      {error && (
        <div className={styles.errorBanner}>
          <s-banner tone="critical">{error}</s-banner>
        </div>
      )}

      <input
        ref={tiersInputRef}
        type="hidden"
        name="tiers"
        defaultValue={JSON.stringify(tiers)}
      />
      <input
        type="hidden"
        name="subscription"
        value={JSON.stringify(subscription)}
      />
      <input type="hidden" name="offerType" value={offerType} />
      <input
        type="hidden"
        name="experimentSplit"
        value={experimentSplit}
        readOnly
      />
      <input
        type="hidden"
        name="variantBLabel"
        value={variantBLabel}
        readOnly
      />
      <input
        type="hidden"
        name="variantBTiers"
        value={JSON.stringify(variantBTiers)}
        readOnly
      />
      <input type="hidden" name="targeting" value={targeting} />
      {targeting === "all" ? (
        <input type="hidden" name="allProducts" value="true" />
      ) : null}

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("offers.details")}</h2>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("offers.name")}</span>
                <input
                  className={styles.input}
                  name="title"
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder={t("offers.namePlaceholder")}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>{t("offers.type")}</span>
                <select
                  className={styles.select}
                  value={offerType}
                  onChange={(event) =>
                    handleOfferTypeChange(event.target.value)
                  }
                >
                  {offerTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("offers.products")}</h2>
            <p className={styles.cardDescription}>{t("offers.productsHelp")}</p>
            <div
              className={styles.choiceList}
              role="radiogroup"
              aria-label={t("offers.products")}
            >
              <label className={styles.checkboxRow}>
                <input
                  type="radio"
                  name="targetingChoice"
                  value="all"
                  checked={targeting === "all"}
                  onChange={() => setTargeting("all")}
                />
                <span>{t("offers.allProducts")}</span>
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="radio"
                  name="targetingChoice"
                  value="products"
                  checked={targeting === "products"}
                  onChange={() => setTargeting("products")}
                />
                <span>{t("offers.specificProducts")}</span>
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="radio"
                  name="targetingChoice"
                  value="collections"
                  checked={targeting === "collections"}
                  onChange={() => setTargeting("collections")}
                />
                <span>{t("offers.collections")}</span>
              </label>
            </div>
            {targeting === "all" ? (
              <p className={styles.cardDescription}>
                {isBogoOffer(offerType)
                  ? t("offers.allProductsBogo")
                  : t("offers.allProductsQty")}
              </p>
            ) : targeting === "collections" ? (
              <>
                <p className={styles.cardDescription}>
                  {t("offers.collectionsHelp")}
                </p>
                <ProductPickerField
                  name="collectionIds"
                  resourceType="collection"
                  initialProducts={initialCollections}
                  onProductsChange={handleCollectionsChange}
                  browseLabel={t("offers.browseCollections")}
                  required
                />
              </>
            ) : (
              <ProductPickerField
                initialProducts={initialProducts}
                onProductsChange={handleProductsChange}
                browseLabel={t("offers.browse")}
                required
              />
            )}
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {isBogoOffer(offerType)
                ? t("offers.bogoSection")
                : t("offers.tiersSection")}
            </h2>
            <p className={styles.cardDescription}>
              {isBogoOffer(offerType)
                ? t("offers.bogoHelp")
                : t("offers.tiersHelp")}
            </p>
            {isBogoOffer(offerType) ? (
              <div className={styles.fieldGrid}>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>{t("offers.buy")}</span>
                  <input
                    className={styles.input}
                    type="number"
                    min={1}
                    max={10}
                    value={tiers[0]?.minQty ?? 1}
                    onChange={(event) =>
                      updateBogoQty("minQty", event.target.value)
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    {t("offers.getFree")}
                  </span>
                  <input
                    className={styles.input}
                    type="number"
                    min={1}
                    max={10}
                    value={tiers[0]?.getQty ?? 1}
                    onChange={(event) =>
                      updateBogoQty("getQty", event.target.value)
                    }
                  />
                </label>
              </div>
            ) : (
              <>
                <table className={styles.tierTable}>
                  <thead>
                    <tr>
                      <th>{t("offers.minQty")}</th>
                      <th>{t("offers.discount")}</th>
                      <th>{t("offers.tierBadge")}</th>
                      <th aria-label={t("common.actions")} />
                    </tr>
                  </thead>
                  <tbody>
                    {tiers.map((tier, index) => (
                      <tr key={index}>
                        <td>
                          <input
                            className={styles.tierInput}
                            type="number"
                            min={2}
                            value={tier.minQty}
                            onChange={(event) =>
                              updateTier(index, "minQty", event.target.value)
                            }
                          />
                        </td>
                        <td>
                          <select
                            className={styles.tierSelect}
                            value={tier.discountValue}
                            onChange={(event) =>
                              updateTier(
                                index,
                                "discountValue",
                                event.target.value,
                              )
                            }
                          >
                            {Array.from(
                              new Set([
                                5,
                                10,
                                15,
                                20,
                                25,
                                30,
                                35,
                                40,
                                50,
                                tier.discountValue,
                              ]),
                            )
                              .sort((a, b) => a - b)
                              .map((value) => (
                                <option key={value} value={value}>
                                  {value}%
                                </option>
                              ))}
                          </select>
                        </td>
                        <td>
                          <input
                            className={styles.tierInput}
                            list="bs-tier-badge-presets"
                            maxLength={40}
                            value={tier.badge ?? ""}
                            placeholder={t("offers.tierBadgePh")}
                            onChange={(event) =>
                              updateTier(index, "badge", event.target.value)
                            }
                          />
                        </td>
                        <td>
                          {tiers.length > 1 && (
                            <SButton
                              type="button"
                              variant="tertiary"
                              tone="critical"
                              onClick={() => removeTier(index)}
                              accessibilityLabel={t("offers.removeTier", {
                                n: index + 1,
                              })}
                            >
                              {t("offers.remove")}
                            </SButton>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <datalist id="bs-tier-badge-presets">
                  <option value="Most popular 🔥" />
                  <option value="Best Seller" />
                  <option value="Trending ✨" />
                  <option value="Best value" />
                </datalist>
                <p className={styles.cardDescription}>
                  {t("offers.tierBadgeHelp")}
                </p>
                <div className={styles.addTierButton}>
                  <SButton type="button" variant="secondary" onClick={addTier}>
                    {t("offers.addTier")}
                  </SButton>
                </div>
              </>
            )}
          </section>

          {!isBogoOffer(offerType) ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("offers.abTitle")}</h2>
              <p className={styles.cardDescription}>{t("offers.abHelp")}</p>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  name="experimentEnabled"
                  value="on"
                  checked={experimentEnabled}
                  onChange={(event) => {
                    const next = event.target.checked;

                    setExperimentEnabled(next);

                    if (next && variantBTiers.length === 0) {
                      setVariantBTiers(tiers.map((tier) => ({ ...tier })));
                    }
                  }}
                />
                <span>{t("offers.abEnable")}</span>
              </label>
              {experimentEnabled ? (
                <>
                  <div className={styles.fieldGrid}>
                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>
                        {t("offers.abSplit")}
                      </span>
                      <input
                        className={styles.input}
                        type="number"
                        min={5}
                        max={95}
                        value={experimentSplit}
                        onChange={(event) => {
                          const next = Math.round(Number(event.target.value));

                          setExperimentSplit(
                            Number.isFinite(next)
                              ? Math.min(95, Math.max(5, next))
                              : 50,
                          );
                        }}
                      />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>
                        {t("offers.abVariantBLabel")}
                      </span>
                      <input
                        className={styles.input}
                        maxLength={40}
                        value={variantBLabel}
                        placeholder={t("offers.abVariantBLabelPh")}
                        onChange={(event) =>
                          setVariantBLabel(event.target.value.slice(0, 40))
                        }
                      />
                    </label>
                  </div>
                  <p className={styles.cardDescription}>
                    {t("offers.abSplitHelp")}
                  </p>
                  <p className={styles.fieldLabel}>
                    {t("offers.abVariantBTiers")}
                  </p>
                  <table className={styles.tierTable}>
                    <thead>
                      <tr>
                        <th>{t("offers.minQty")}</th>
                        <th>{t("offers.discount")}</th>
                        <th>{t("offers.abTierBadge")}</th>
                        <th aria-label={t("common.actions")} />
                      </tr>
                    </thead>
                    <tbody>
                      {variantBTiers.map((tier, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              className={styles.tierInput}
                              type="number"
                              min={2}
                              value={tier.minQty}
                              onChange={(event) =>
                                updateVariantBTier(
                                  index,
                                  "minQty",
                                  event.target.value,
                                )
                              }
                            />
                          </td>
                          <td>
                            <select
                              className={styles.tierSelect}
                              value={tier.discountValue}
                              onChange={(event) =>
                                updateVariantBTier(
                                  index,
                                  "discountValue",
                                  event.target.value,
                                )
                              }
                            >
                              {Array.from(
                                new Set([
                                  5,
                                  10,
                                  15,
                                  20,
                                  25,
                                  30,
                                  35,
                                  40,
                                  50,
                                  tier.discountValue,
                                ]),
                              )
                                .sort((a, b) => a - b)
                                .map((value) => (
                                  <option key={value} value={value}>
                                    {value}%
                                  </option>
                                ))}
                            </select>
                          </td>
                          <td>
                            <input
                              className={styles.tierInput}
                              list="bs-tier-badge-presets"
                              maxLength={40}
                              value={tier.badge ?? ""}
                              placeholder={t("offers.tierBadgePh")}
                              onChange={(event) =>
                                updateVariantBTier(
                                  index,
                                  "badge",
                                  event.target.value,
                                )
                              }
                            />
                          </td>
                          <td>
                            {variantBTiers.length > 1 && (
                              <SButton
                                type="button"
                                variant="tertiary"
                                tone="critical"
                                onClick={() => removeVariantBTier(index)}
                                accessibilityLabel={t("offers.removeTier", {
                                  n: index + 1,
                                })}
                              >
                                {t("offers.remove")}
                              </SButton>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className={styles.addTierButton}>
                    <SButton
                      type="button"
                      variant="secondary"
                      onClick={addVariantBTier}
                    >
                      {t("offers.abAddTier")}
                    </SButton>
                  </div>
                </>
              ) : null}
            </section>
          ) : null}

          {!isBogoOffer(offerType) ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("offers.subscribe")}</h2>
              <p className={styles.cardDescription}>
                {t("offers.subscribeHelp")}
              </p>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={subscription.enabled}
                  onChange={(event) =>
                    setSubscription((current) => ({
                      ...current,
                      enabled: event.target.checked,
                    }))
                  }
                />
                <span>{t("offers.subscribeEnable")}</span>
              </label>
              {subscription.enabled ? (
                <div className={styles.fieldGrid}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      {t("offers.subscribeDiscount")}
                    </span>
                    <input
                      className={styles.input}
                      type="number"
                      min={1}
                      max={50}
                      value={subscription.discountValue}
                      onChange={(event) => {
                        const next = Number(event.target.value);

                        setSubscription((current) => ({
                          ...current,
                          discountValue: Number.isFinite(next)
                            ? Math.min(50, Math.max(1, Math.round(next)))
                            : current.discountValue,
                        }));
                      }}
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      {t("offers.subscribeBadge")}
                    </span>
                    <input
                      className={styles.input}
                      maxLength={40}
                      value={subscription.badge}
                      placeholder={t("offers.subscribeBadgePh")}
                      onChange={(event) =>
                        setSubscription((current) => ({
                          ...current,
                          badge: event.target.value.slice(0, 40),
                        }))
                      }
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      {t("offers.subscribeIntervals")}
                    </span>
                    <textarea
                      className={styles.textarea}
                      rows={3}
                      value={subscription.intervals.join("\n")}
                      onChange={(event) =>
                        setSubscription((current) => ({
                          ...current,
                          intervals: event.target.value
                            .split("\n")
                            .map((value) => value.trim())
                            .filter(Boolean)
                            .slice(0, 8),
                        }))
                      }
                    />
                  </label>
                </div>
              ) : null}
            </section>
          ) : null}

          <WidgetLookCard
            look={widgetLook}
            onChange={setWidgetLook}
            offerType={offerType}
            tiers={tiers}
            subscription={subscription}
          />
        </div>

        <aside className={styles.sidebar}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("offers.summary")}</h2>
            <ul className={styles.summaryList}>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>{t("offers.type")}</span>
                <span className={styles.summaryValue}>
                  {offerTypeLabel(offerType)}
                </span>
              </li>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>
                  {t("offers.products")}
                </span>
                <span className={styles.summaryValue}>
                  {targeting === "all"
                    ? t("offers.allProducts")
                    : targeting === "collections"
                      ? plural("offers.collectionCount", collectionCount)
                      : plural("offers.productCount", productCount)}
                </span>
              </li>
              <li className={styles.summaryItem}>
                <span className={styles.summaryLabel}>
                  {isBogoOffer(offerType)
                    ? t("offers.deal")
                    : t("offers.tiersSection")}
                </span>
                <span className={styles.summaryValue}>
                  {isBogoOffer(offerType)
                    ? bogoLabel(tiers[0]?.minQty ?? 1, tiers[0]?.getQty ?? 1)
                    : plural("offers.tierCount", tiers.length)}
                </span>
              </li>
              {mode === "edit" && (
                <>
                  <li className={styles.summaryItem}>
                    <span className={styles.summaryLabel}>
                      {t("offers.redemptions")}
                    </span>
                    <span className={styles.summaryValue}>
                      {discountUses ?? 0}
                    </span>
                  </li>
                  <li className={styles.summaryItem}>
                    <span className={styles.summaryLabel}>
                      {t("offers.discountsSynced")}
                    </span>
                    <span className={styles.summaryValue}>
                      {discountCount ?? 0}
                    </span>
                  </li>
                </>
              )}
            </ul>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("offers.status")}</h2>
            <label className={styles.field}>
              <select
                className={styles.select}
                name="status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <p className={styles.statusHelp}>{statusHelp}</p>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>{t("offers.starts")}</span>
              <input
                className={styles.input}
                name="startsAt"
                type="datetime-local"
                value={startsAt}
                onChange={(event) => setStartsAt(event.target.value)}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>{t("offers.ends")}</span>
              <input
                className={styles.input}
                name="endsAt"
                type="datetime-local"
                value={endsAt}
                onChange={(event) => setEndsAt(event.target.value)}
              />
            </label>
            <p className={styles.statusHelp}>{t("offers.scheduleHelp")}</p>
          </section>

          {deleteButton && (
            <section className={`${styles.card} ${styles.dangerCard}`}>
              <h2 className={styles.cardTitle}>{t("offers.danger")}</h2>
              <p className={styles.dangerText}>{t("offers.dangerBody")}</p>
              {deleteButton}
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
