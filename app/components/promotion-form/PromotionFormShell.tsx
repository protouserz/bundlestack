import { useEffect, useRef, useState, type ReactNode } from "react";
import { SButton } from "../polaris";
import {
  ProductPickerField,
  type SelectedProduct,
} from "../ProductPickerField";
import styles from "../offer-form/offer-form.module.css";
import type {
  PromotionType,
  PromotionConfigMap,
  ProgressiveGiftsConfig,
} from "../../models/promotion.types";
import { defaultConfigForType } from "../../models/promotion.types";
import { useI18n } from "../../i18n/I18nProvider";
import type { MessageKey } from "../../i18n";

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

type PromotionFormProps = {
  mode: "create" | "edit";
  promotionType: PromotionType;
  listHref: string;
  defaultTitle?: string;
  defaultStatus?: string;
  defaultConfig?: PromotionConfigMap[PromotionType];
  defaultProductIds?: string[];
  defaultProducts?: SelectedProduct[];
  defaultGetProducts?: SelectedProduct[];
  defaultGiftProducts?: SelectedProduct[];
  defaultRecommendedProducts?: SelectedProduct[];
  defaultCollections?: SelectedProduct[];
  error?: string;
  isSaving?: boolean;
  deleteButton?: ReactNode;
  children?: ReactNode;
};

export function PromotionFormShell({
  mode,
  promotionType,
  listHref,
  defaultTitle = "",
  defaultStatus = "draft",
  defaultConfig,
  defaultProductIds = [],
  defaultProducts,
  defaultGetProducts = [],
  defaultGiftProducts = [],
  defaultRecommendedProducts = [],
  defaultCollections = [],
  error,
  isSaving = false,
  deleteButton,
  children,
}: PromotionFormProps) {
  const { t } = useI18n();
  const label = t(TYPE_LABEL[promotionType]);
  const shortLabel = t(TYPE_SHORT[promotionType]);
  const description = t(TYPE_DESC[promotionType]);
  const statusOptions = [
    {
      value: "active",
      label: t("status.active"),
      help: t("status.activeHelpPromo"),
    },
    {
      value: "draft",
      label: t("status.draft"),
      help: t("status.draftHelpPromo"),
    },
    {
      value: "paused",
      label: t("status.paused"),
      help: t("status.pausedHelpPromo"),
    },
  ] as const;
  const [title, setTitle] = useState(
    defaultTitle || t("promotions.newName", { label }),
  );
  const [status, setStatus] = useState(defaultStatus);
  const [config, setConfig] = useState<PromotionConfigMap[PromotionType]>(
    defaultConfig ?? defaultConfigForType(promotionType),
  );
  const [giftProducts, setGiftProducts] =
    useState<SelectedProduct[]>(defaultGiftProducts);
  const mixConfig =
    promotionType === "mix_match"
      ? ((defaultConfig ?? defaultConfigForType("mix_match")) as PromotionConfigMap["mix_match"])
      : null;
  const [mixTargeting, setMixTargeting] = useState<
    "products" | "any" | "collections"
  >(() => {
    if (promotionType !== "mix_match") return "products";
    if (defaultCollections.length > 0) return "collections";
    if (
      mode === "edit" &&
      mixConfig?.allowCollections &&
      (defaultProducts?.length ?? defaultProductIds.length) === 0
    ) {
      return "any";
    }
    return "products";
  });
  const configInputRef = useRef<HTMLInputElement>(null);

  const initialProducts =
    defaultProducts ??
    defaultProductIds.map((id) => ({ id, title: id }));

  useEffect(() => {
    const input = configInputRef.current;
    if (!input) return;
    const value = JSON.stringify(config);
    if (input.value !== value) {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, [config]);

  const statusHelp =
    statusOptions.find((option) => option.value === status)?.help ?? "";

  return (
    <>
      <div className={styles.pageHeader}>
        <SButton variant="tertiary" href={listHref}>
          {t("promotions.backTo", { label })}
        </SButton>
        <div className={styles.formActions}>
          <SButton variant="secondary" href={listHref}>
            {t("common.cancel")}
          </SButton>
          <button
            type="submit"
            className={styles.saveButton}
            disabled={isSaving}
          >
            {isSaving
              ? t("common.saving")
              : mode === "create"
                ? t("promotions.createTitle", { label: shortLabel })
                : t("common.save")}
          </button>
        </div>
      </div>

      {error ? (
        <div className={styles.errorBanner}>
          <s-banner tone="critical">{error}</s-banner>
        </div>
      ) : null}

      <s-banner tone="info">
        <s-text>
          {t("promotions.syncHelp", { label, description })}
        </s-text>
      </s-banner>

      <input
        ref={configInputRef}
        type="hidden"
        name="config"
        defaultValue={JSON.stringify(config)}
      />
      {promotionType === "mix_match" ? (
        <>
          <input type="hidden" name="mixTargeting" value={mixTargeting} />
          {mixTargeting !== "collections" ? (
            <input type="hidden" name="collectionIds" value="[]" />
          ) : null}
          {mixTargeting !== "products" ? (
            <input type="hidden" name="productIds" value="" />
          ) : null}
        </>
      ) : (
        <input type="hidden" name="collectionIds" value="[]" />
      )}

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("promotions.details")}</h2>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>{t("promotions.name")}</span>
              <input
                className={styles.input}
                name="title"
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={label}
              />
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {promotionType === "fbt" ||
              promotionType === "ai_recommendation"
                ? t("promotions.anchorProducts")
                : promotionType === "mix_match"
                  ? t("promotions.mixTargeting")
                  : t("offers.products")}
            </h2>
            {promotionType === "mix_match" ? (
              <>
                <p className={styles.cardDescription}>
                  {t("promotions.mixTargetingHelp")}
                </p>
                <div className={styles.choiceList}>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "products"}
                      onChange={() => {
                        setMixTargeting("products");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: false,
                        }));
                      }}
                    />
                    <span>{t("offers.specificProducts")}</span>
                  </label>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "any"}
                      onChange={() => {
                        setMixTargeting("any");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: true,
                        }));
                      }}
                    />
                    <span>{t("promotions.anyCollection")}</span>
                  </label>
                  <label className={styles.checkboxRow}>
                    <input
                      type="radio"
                      name="mixTargetingChoice"
                      checked={mixTargeting === "collections"}
                      onChange={() => {
                        setMixTargeting("collections");
                        setConfig((current) => ({
                          ...(current as PromotionConfigMap["mix_match"]),
                          allowCollections: true,
                        }));
                      }}
                    />
                    <span>{t("offers.collections")}</span>
                  </label>
                </div>
                {mixTargeting === "products" ? (
                  <ProductPickerField
                    name="productIds"
                    initialProducts={initialProducts}
                    required
                    browseLabel={t("offers.browse")}
                  />
                ) : mixTargeting === "collections" ? (
                  <ProductPickerField
                    name="collectionIds"
                    resourceType="collection"
                    initialProducts={defaultCollections}
                    required
                    browseLabel={t("offers.browseCollections")}
                  />
                ) : (
                  <p className={styles.cardDescription}>
                    {t("promotions.anyCollectionHelp")}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className={styles.cardDescription}>
                  {promotionType === "free_gift" ||
                  promotionType === "progressive_gifts"
                    ? t("promotions.productsHelpGift")
                    : promotionType === "fbt"
                      ? t("promotions.productsHelpFbt")
                      : promotionType === "ai_recommendation"
                        ? t("promotions.anchorProductsHelp")
                        : promotionType === "add_on"
                          ? t("promotions.addonHelper")
                          : promotionType === "free_shipping"
                            ? t("promotions.freeShippingProductsHelp")
                            : t("promotions.productsHelp")}
                </p>
                <ProductPickerField
                  name="productIds"
                  initialProducts={initialProducts}
                  required={
                    promotionType === "bogo" || promotionType === "fbt"
                  }
                  browseLabel={t("offers.browse")}
                />
              </>
            )}
          </section>

          {promotionType === "bogo" &&
          !(config as PromotionConfigMap["bogo"]).sameProduct ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.getProducts")}</h2>
              <p className={styles.cardDescription}>
                {t("promotions.getProductsHelp")}
              </p>
              <ProductPickerField
                name="getProductIds"
                initialProducts={defaultGetProducts}
                required
                browseLabel={t("promotions.browseGet")}
              />
            </section>
          ) : null}

          {promotionType === "free_gift" ||
          promotionType === "progressive_gifts" ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.giftProducts")}</h2>
              <p className={styles.cardDescription}>
                {t("promotions.giftProductsHelp")}
              </p>
              <ProductPickerField
                name="giftProductIds"
                initialProducts={defaultGiftProducts}
                required={false}
                browseLabel={t("promotions.browseGift")}
                onSelectionChange={setGiftProducts}
              />
            </section>
          ) : null}

          {promotionType === "fbt" ||
          promotionType === "ai_recommendation" ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>{t("promotions.recommended")}</h2>
              <p className={styles.cardDescription}>
                {promotionType === "ai_recommendation"
                  ? t("promotions.recommendedProductsHelp")
                  : t("promotions.recommendedHelp")}
              </p>
              <ProductPickerField
                name="recommendedProductIds"
                initialProducts={defaultRecommendedProducts}
                required
                browseLabel={t("promotions.browseRecommended")}
              />
            </section>
          ) : null}

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("promotions.rules")}</h2>
            <p className={styles.cardDescription}>{description}</p>
            {children ?? (
              <ConfigEditor
                promotionType={promotionType}
                config={config}
                giftProducts={giftProducts}
                onChange={setConfig}
              />
            )}
          </section>
        </div>

        <aside className={styles.sidebar}>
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
          </section>

          {deleteButton ? (
            <section className={`${styles.card} ${styles.dangerCard}`}>
              <h2 className={styles.cardTitle}>{t("offers.danger")}</h2>
              <p className={styles.dangerText}>
                {t("promotions.dangerBody", { label })}
              </p>
              {deleteButton}
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}

function ConfigEditor({
  promotionType,
  config,
  giftProducts,
  onChange,
}: {
  promotionType: PromotionType;
  config: PromotionConfigMap[PromotionType];
  giftProducts: SelectedProduct[];
  onChange: (next: PromotionConfigMap[PromotionType]) => void;
}) {
  const { t } = useI18n();
  if (promotionType === "bogo") {
    const c = config as PromotionConfigMap["bogo"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.buyQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.buyQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                buyQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.getQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.getQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                getQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.getDiscount")}</span>
          <select
            className={styles.select}
            value={c.getDiscountType}
            onChange={(event) =>
              onChange({
                ...c,
                getDiscountType: event.target.value as
                  | "percentage"
                  | "fixed"
                  | "free",
              })
            }
          >
            <option value="free">{t("promotions.free")}</option>
            <option value="percentage">{t("promotions.pctOff")}</option>
            <option value="fixed">{t("promotions.fixedOff")}</option>
          </select>
        </label>
        {c.getDiscountType !== "free" ? (
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
            <input
              className={styles.input}
              type="number"
              min={1}
              value={c.getDiscountValue}
              onChange={(event) =>
                onChange({
                  ...c,
                  getDiscountValue: Number(event.target.value) || 0,
                })
              }
            />
          </label>
        ) : null}
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.sameProduct")}</span>
          <select
            className={styles.select}
            value={c.sameProduct ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, sameProduct: event.target.value === "true" })
            }
          >
            <option value="true">{t("promotions.sameYes")}</option>
            <option value="false">{t("promotions.sameNo")}</option>
          </select>
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "free_gift") {
    const c = config as PromotionConfigMap["free_gift"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minSubtotal")}</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            value={c.minSubtotal ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minSubtotal: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
            placeholder="e.g. 50"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.minQuantity ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minQuantity: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
            placeholder="Optional"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.giftQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.giftQuantity}
            onChange={(event) =>
              onChange({
                ...c,
                giftQuantity: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.autoAdd")}</span>
          <select
            className={styles.select}
            value={c.autoAdd ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, autoAdd: event.target.value === "true" })
            }
          >
            <option value="false">{t("promotions.autoNo")}</option>
            <option value="true">{t("promotions.autoYes")}</option>
          </select>
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "progressive_gifts") {
    const c = config as ProgressiveGiftsConfig;
    const updateMilestone = (
      id: string,
      patch: Partial<ProgressiveGiftsConfig["milestones"][number]>,
    ) =>
      onChange({
        ...c,
        milestones: c.milestones.map((milestone) =>
          milestone.id === id ? { ...milestone, ...patch } : milestone,
        ),
      });
    const addMilestone = () => {
      const highest = c.milestones.reduce(
        (max, milestone) => Math.max(max, Number(milestone.threshold) || 0),
        0,
      );
      onChange({
        ...c,
        milestones: [
          ...c.milestones,
          {
            id: `milestone-${Date.now()}`,
            threshold: highest > 0 ? highest + 50 : 50,
            label: "Free gift unlocked",
            giftIndex: c.milestones.length,
            giftQuantity: 1,
          },
        ],
      });
    };
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.autoAdd")}</span>
          <select
            className={styles.select}
            value={c.autoAdd !== false ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, autoAdd: event.target.value === "true" })
            }
          >
            <option value="false">{t("promotions.autoNo")}</option>
            <option value="true">{t("promotions.autoYes")}</option>
          </select>
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
        <div className={styles.cardDescription}>
          {t("promotions.progressiveMilestonesHelp")}
        </div>
        {c.milestones.map((milestone) => (
          <div
            key={milestone.id}
            className={styles.fieldGrid}
            style={{ gridColumn: "1 / -1" }}
          >
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("promotions.milestoneThreshold")}
              </span>
              <input
                className={styles.input}
                type="number"
                min={1}
                value={milestone.threshold}
                onChange={(event) =>
                  updateMilestone(milestone.id, {
                    threshold: Number(event.target.value) || 0,
                  })
                }
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("promotions.milestoneLabel")}
              </span>
              <input
                className={styles.input}
                value={milestone.label ?? ""}
                onChange={(event) =>
                  updateMilestone(milestone.id, {
                    label: event.target.value,
                  })
                }
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("promotions.milestoneGiftProduct")}
              </span>
              <select
                className={styles.select}
                value={
                  milestone.giftIndex != null &&
                  milestone.giftIndex < giftProducts.length
                    ? String(milestone.giftIndex)
                    : ""
                }
                onChange={(event) => {
                  const nextIndex = Number(event.target.value);
                  const valid = event.target.value !== "" && Number.isInteger(nextIndex);
                  updateMilestone(milestone.id, {
                    giftIndex: valid ? nextIndex : 0,
                    giftProductId: valid
                      ? giftProducts[nextIndex]?.id
                      : undefined,
                  });
                }}
              >
                <option value="">{t("promotions.selectGift")}</option>
                {giftProducts.map((product, productIndex) => (
                  <option key={product.id} value={productIndex}>
                    {product.title}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>{t("promotions.giftQty")}</span>
              <input
                className={styles.input}
                type="number"
                min={1}
                value={milestone.giftQuantity}
                onChange={(event) =>
                  updateMilestone(milestone.id, {
                    giftQuantity: Number(event.target.value) || 1,
                  })
                }
              />
            </label>
            <div className={styles.field}>
              <SButton
                type="button"
                variant="tertiary"
                tone="critical"
                onClick={() =>
                  onChange({
                    ...c,
                    milestones: c.milestones.filter(
                      (item) => item.id !== milestone.id,
                    ),
                  })
                }
              >
                {t("common.remove")}
              </SButton>
            </div>
          </div>
        ))}
        <div className={styles.field}>
          <SButton type="button" variant="secondary" onClick={addMilestone}>
            {t("promotions.addMilestone")}
          </SButton>
        </div>
      </div>
    );
  }

  if (promotionType === "mix_match") {
    const c = config as PromotionConfigMap["mix_match"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minItems")}</span>
          <input
            className={styles.input}
            type="number"
            min={2}
            value={c.minItems}
            onChange={(event) =>
              onChange({
                ...c,
                minItems: Number(event.target.value) || 2,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.discountValue}
            onChange={(event) =>
              onChange({
                ...c,
                discountValue: Number(event.target.value) || 0,
              })
            }
          />
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "bundle_builder") {
    const c = config as PromotionConfigMap["bundle_builder"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.steps")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.steps.length}
            readOnly
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.bundleDiscountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.discountValue}
            onChange={(event) =>
              onChange({
                ...c,
                discountValue: Number(event.target.value) || 0,
              })
            }
          />
        </label>
        <p className={styles.cardDescription}>
          {t("promotions.defaultSteps")}
        </p>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "ai_recommendation") {
    const c = config as PromotionConfigMap["ai_recommendation"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.headline")}</span>
          <input
            className={styles.input}
            value={c.headline}
            onChange={(event) => onChange({ ...c, headline: event.target.value })}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.aiMode")}</span>
          <select
            className={styles.select}
            value={c.mode}
            onChange={(event) =>
              onChange({
                ...c,
                mode: event.target.value as PromotionConfigMap["ai_recommendation"]["mode"],
              })
            }
          >
            <option value="complementary">{t("promotions.aiModeComplementary")}</option>
            <option value="fbt">{t("promotions.aiModeFbt")}</option>
            <option value="trending">{t("promotions.aiModeTrending")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.placement")}</span>
          <select
            className={styles.select}
            value={c.placement}
            onChange={(event) =>
              onChange({
                ...c,
                placement: event.target.value as PromotionConfigMap["ai_recommendation"]["placement"],
              })
            }
          >
            <option value="product">{t("promotions.placementProduct")}</option>
            <option value="cart">{t("promotions.placementCart")}</option>
            <option value="checkout">{t("promotions.placementCheckout")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.maxRecommendations")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            max={12}
            value={c.maxRecommendations}
            onChange={(event) =>
              onChange({
                ...c,
                maxRecommendations: Number(event.target.value) || 1,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            value={c.discountValue}
            onChange={(event) =>
              onChange({ ...c, discountValue: Number(event.target.value) || 0 })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.requireAll")}</span>
          <select
            className={styles.select}
            value={c.requireAll ? "true" : "false"}
            onChange={(event) =>
              onChange({ ...c, requireAll: event.target.value === "true" })
            }
          >
            <option value="true">{t("common.yes")}</option>
            <option value="false">{t("common.no")}</option>
          </select>
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "add_on") {
    const c = config as PromotionConfigMap["add_on"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.addonType")}</span>
          <select
            className={styles.select}
            value={c.addonType}
            onChange={(event) =>
              onChange({
                ...c,
                addonType: event.target.value as PromotionConfigMap["add_on"]["addonType"],
              })
            }
          >
            <option value="gift_wrap">{t("promotions.addonGiftWrap")}</option>
            <option value="priority_processing">{t("promotions.addonPriorityProcessing")}</option>
            <option value="shipping_protection">{t("promotions.addonShippingProtection")}</option>
            <option value="warranty">{t("promotions.addonWarranty")}</option>
            <option value="subscription_upgrade">{t("promotions.addonSubscriptionUpgrade")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.addonHeadline")}</span>
          <input
            className={styles.input}
            value={c.headline}
            onChange={(event) => onChange({ ...c, headline: event.target.value })}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.addonDescription")}</span>
          <input
            className={styles.input}
            value={c.description}
            onChange={(event) =>
              onChange({ ...c, description: event.target.value })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
          <select
            className={styles.select}
            value={c.discountType}
            onChange={(event) =>
              onChange({
                ...c,
                discountType: event.target.value as "percentage" | "fixed",
              })
            }
          >
            <option value="percentage">{t("promotions.percentage")}</option>
            <option value="fixed">{t("promotions.fixedAmount")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            value={c.discountValue}
            onChange={(event) =>
              onChange({ ...c, discountValue: Number(event.target.value) || 0 })
            }
          />
        </label>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  if (promotionType === "free_shipping") {
    const c = config as PromotionConfigMap["free_shipping"];
    return (
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.freeShippingHeadline")}</span>
          <input
            className={styles.input}
            value={c.headline}
            onChange={(event) => onChange({ ...c, headline: event.target.value })}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minSubtotal")}</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            value={c.minSubtotal ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minSubtotal: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t("promotions.minQty")}</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={c.minQuantity ?? ""}
            onChange={(event) =>
              onChange({
                ...c,
                minQuantity: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
          />
        </label>
        <p className={styles.cardDescription}>
          {t("promotions.freeShippingThresholdHelp")}
        </p>
        <PromoBadgeField
          value={c.badge ?? ""}
          onChange={(badge) => onChange({ ...c, badge })}
        />
      </div>
    );
  }

  const c = config as PromotionConfigMap["fbt"];
  return (
    <div className={styles.fieldGrid}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.headline")}</span>
        <input
          className={styles.input}
          value={c.headline}
          onChange={(event) =>
            onChange({ ...c, headline: event.target.value })
          }
        />
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.discountType")}</span>
        <select
          className={styles.select}
          value={c.discountType}
          onChange={(event) =>
            onChange({
              ...c,
              discountType: event.target.value as "percentage" | "fixed",
            })
          }
        >
          <option value="percentage">{t("promotions.percentage")}</option>
          <option value="fixed">{t("promotions.fixedAmount")}</option>
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.discountValue")}</span>
        <input
          className={styles.input}
          type="number"
          min={1}
          value={c.discountValue}
          onChange={(event) =>
            onChange({
              ...c,
              discountValue: Number(event.target.value) || 0,
            })
          }
        />
      </label>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t("promotions.requireAll")}</span>
        <select
          className={styles.select}
          value={c.requireAll ? "true" : "false"}
          onChange={(event) =>
            onChange({ ...c, requireAll: event.target.value === "true" })
          }
        >
          <option value="true">{t("common.yes")}</option>
          <option value="false">{t("common.no")}</option>
        </select>
      </label>
      <PromoBadgeField
        value={c.badge ?? ""}
        onChange={(badge) => onChange({ ...c, badge })}
      />
    </div>
  );
}

function PromoBadgeField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useI18n();
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{t("promotions.badge")}</span>
      <input
        className={styles.input}
        value={value}
        maxLength={40}
        list="promotion-badge-presets"
        placeholder={t("promotions.badgePlaceholder")}
        onChange={(event) => onChange(event.target.value)}
      />
      <datalist id="promotion-badge-presets">
        <option value="Best Seller" />
        <option value="Trending ✨" />
        <option value="Most Popular 🔥" />
      </datalist>
    </label>
  );
}
