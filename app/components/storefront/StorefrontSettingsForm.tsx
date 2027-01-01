import { useState } from "react";
import { SButton } from "../polaris";
import { ProductPickerField, type SelectedProduct } from "../ProductPickerField";
import type {
  StorefrontConfig,
  StorefrontRule,
  RuleCondition,
  RuleFeature,
  RuleOperator,
} from "../../models/storefront-config";
import { useI18n } from "../../i18n/I18nProvider";
import styles from "../offer-form/offer-form.module.css";

type StorefrontSettingsFormProps = {
  initialConfig: StorefrontConfig;
  checkoutProducts: SelectedProduct[];
  thankYouProducts: SelectedProduct[];
  isSaving: boolean;
};

function linesToTranslations(value: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of value.split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx <= 0) continue;
    const locale = line.slice(0, idx).trim();
    const text = line.slice(idx + 1).trim();
    if (locale && text) out[locale] = text;
  }
  return out;
}

function translationsToLines(value: Record<string, string>): string {
  return Object.entries(value)
    .map(([locale, text]) => `${locale}: ${text}`)
    .join("\n");
}

export function StorefrontSettingsForm({
  initialConfig,
  checkoutProducts,
  thankYouProducts,
  isSaving,
}: StorefrontSettingsFormProps) {
  const { t } = useI18n();
  const [config, setConfig] = useState<StorefrontConfig>(initialConfig);
  const [translationLines, setTranslationLines] = useState(
    translationsToLines(initialConfig.announcementBar.translations),
  );

  const patch = <K extends keyof StorefrontConfig>(
    section: K,
    update: Partial<StorefrontConfig[K]>,
  ) => {
    setConfig((current) => ({
      ...current,
      [section]: { ...current[section], ...update },
    }));
  };

  const updateRule = (id: string, update: Partial<StorefrontRule>) => {
    const nextRules = config.customRules.rules.map((rule) =>
      rule.id === id ? { ...rule, ...update } : rule,
    );
    patch("customRules", { rules: nextRules });
  };

  const addRule = () => {
    patch("customRules", {
      rules: [
        ...config.customRules.rules,
        {
          id: `rule-${Date.now()}`,
          feature: "announcementBar",
          condition: "cart_total",
          operator: "gte",
          value: "50",
        },
      ],
    });
  };

  const removeRule = (id: string) => {
    patch("customRules", {
      rules: config.customRules.rules.filter((rule) => rule.id !== id),
    });
  };

  const featureOptions: RuleFeature[] = [
    "announcementBar",
    "progressBar",
    "cartDrawer",
    "popup",
    "stickyCart",
    "checkoutUpsell",
  ];
  const conditionOptions: RuleCondition[] = [
    "cart_total",
    "cart_quantity",
    "url_contains",
    "product_id",
    "locale",
    "currency",
  ];
  const operatorOptions: RuleOperator[] = ["gte", "lte", "eq", "neq", "contains"];

  return (
    <>
      <input type="hidden" name="config" value={JSON.stringify(config)} />

      <s-banner tone="info">
        <s-text>{t("storefront.intro")}</s-text>
      </s-banner>

      <div className={styles.pageHeader}>
        <p className={styles.cardDescription} style={{ margin: 0 }}>
          {t("storefront.previewNote")}
        </p>
        <div className={styles.formActions}>
          <button type="submit" className={styles.saveButton} disabled={isSaving}>
            {isSaving ? t("common.saving") : t("storefront.save")}
          </button>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {t("storefront.announcementBar.title")}
            </h2>
            <p className={styles.cardDescription}>
              {t("storefront.announcementBar.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.announcementBar.enabled}
                onChange={(event) =>
                  patch("announcementBar", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.text")}
                </span>
                <input
                  className={styles.input}
                  value={config.announcementBar.text}
                  onChange={(event) =>
                    patch("announcementBar", { text: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.showOn")}
                </span>
                <select
                  className={styles.select}
                  value={config.announcementBar.showOn}
                  onChange={(event) =>
                    patch("announcementBar", {
                      showOn: event.target.value as StorefrontConfig["announcementBar"]["showOn"],
                    })
                  }
                >
                  <option value="all">{t("storefront.announcementBar.showAll")}</option>
                  <option value="home">{t("storefront.announcementBar.showHome")}</option>
                  <option value="product">{t("storefront.announcementBar.showProduct")}</option>
                  <option value="cart">{t("storefront.announcementBar.showCart")}</option>
                </select>
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.linkText")}
                </span>
                <input
                  className={styles.input}
                  value={config.announcementBar.linkText}
                  onChange={(event) =>
                    patch("announcementBar", { linkText: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.linkUrl")}
                </span>
                <input
                  className={styles.input}
                  value={config.announcementBar.linkUrl}
                  onChange={(event) =>
                    patch("announcementBar", { linkUrl: event.target.value })
                  }
                  placeholder="/collections/all"
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.backgroundColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.announcementBar.backgroundColor}
                  onChange={(event) =>
                    patch("announcementBar", {
                      backgroundColor: event.target.value,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.textColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.announcementBar.textColor}
                  onChange={(event) =>
                    patch("announcementBar", { textColor: event.target.value })
                  }
                />
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={config.announcementBar.dismissible}
                  onChange={(event) =>
                    patch("announcementBar", { dismissible: event.target.checked })
                  }
                />
                <span>{t("storefront.announcementBar.dismissible")}</span>
              </label>
            </div>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("storefront.announcementBar.translations")}
              </span>
              <textarea
                className={styles.textarea}
                rows={3}
                value={translationLines}
                onChange={(event) => {
                  setTranslationLines(event.target.value);
                  patch("announcementBar", {
                    translations: linesToTranslations(event.target.value),
                  });
                }}
                placeholder="fr: Livraison gratuite dès 50 €"
              />
              <span className={styles.cardDescription}>
                {t("storefront.announcementBar.translationsHelp")}
              </span>
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.progressBar.title")}</h2>
            <p className={styles.cardDescription}>
              {t("storefront.progressBar.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.progressBar.enabled}
                onChange={(event) =>
                  patch("progressBar", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.progressBar.targetType")}
                </span>
                <select
                  className={styles.select}
                  value={config.progressBar.targetType}
                  onChange={(event) =>
                    patch("progressBar", {
                      targetType: event.target.value as "spend" | "quantity",
                    })
                  }
                >
                  <option value="spend">{t("storefront.progressBar.spend")}</option>
                  <option value="quantity">{t("storefront.progressBar.quantity")}</option>
                </select>
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.progressBar.threshold")}
                </span>
                <input
                  className={styles.input}
                  type="number"
                  min={1}
                  value={config.progressBar.threshold}
                  onChange={(event) =>
                    patch("progressBar", {
                      threshold: Number(event.target.value) || 1,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.progressBar.message")}
                </span>
                <input
                  className={styles.input}
                  value={config.progressBar.message}
                  onChange={(event) =>
                    patch("progressBar", { message: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.progressBar.achievedMessage")}
                </span>
                <input
                  className={styles.input}
                  value={config.progressBar.achievedMessage}
                  onChange={(event) =>
                    patch("progressBar", { achievedMessage: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.backgroundColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.progressBar.backgroundColor}
                  onChange={(event) =>
                    patch("progressBar", { backgroundColor: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.textColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.progressBar.textColor}
                  onChange={(event) =>
                    patch("progressBar", { textColor: event.target.value })
                  }
                />
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={config.progressBar.showPercentage}
                  onChange={(event) =>
                    patch("progressBar", { showPercentage: event.target.checked })
                  }
                />
                <span>{t("storefront.progressBar.showPercentage")}</span>
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.cartDrawer.title")}</h2>
            <p className={styles.cardDescription}>{t("storefront.cartDrawer.desc")}</p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.cartDrawer.enabled}
                onChange={(event) =>
                  patch("cartDrawer", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.cartDrawer.heading")}
                </span>
                <input
                  className={styles.input}
                  value={config.cartDrawer.title}
                  onChange={(event) =>
                    patch("cartDrawer", { title: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.cartDrawer.subtitle")}
                </span>
                <input
                  className={styles.input}
                  value={config.cartDrawer.subtitle}
                  onChange={(event) =>
                    patch("cartDrawer", { subtitle: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.cartDrawer.upsellTitle")}
                </span>
                <input
                  className={styles.input}
                  value={config.cartDrawer.upsellTitle}
                  onChange={(event) =>
                    patch("cartDrawer", { upsellTitle: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.cartDrawer.progressThreshold")}
                </span>
                <input
                  className={styles.input}
                  type="number"
                  min={1}
                  value={config.cartDrawer.progressThreshold}
                  onChange={(event) =>
                    patch("cartDrawer", {
                      progressThreshold: Number(event.target.value) || 1,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.cartDrawer.emptyText")}
                </span>
                <input
                  className={styles.input}
                  value={config.cartDrawer.emptyText}
                  onChange={(event) =>
                    patch("cartDrawer", { emptyText: event.target.value })
                  }
                />
              </label>
              <div className={styles.field}>
                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={config.cartDrawer.showProgress}
                    onChange={(event) =>
                      patch("cartDrawer", {
                        showProgress: event.target.checked,
                      })
                    }
                  />
                  <span>{t("storefront.cartDrawer.showProgress")}</span>
                </label>
                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={config.cartDrawer.openOnAdd}
                    onChange={(event) =>
                      patch("cartDrawer", { openOnAdd: event.target.checked })
                    }
                  />
                  <span>{t("storefront.cartDrawer.openOnAdd")}</span>
                </label>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.checkoutUpsell.title")}</h2>
            <p className={styles.cardDescription}>
              {t("storefront.checkoutUpsell.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.checkoutUpsell.enabled}
                onChange={(event) =>
                  patch("checkoutUpsell", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.checkoutUpsell.heading")}
                </span>
                <input
                  className={styles.input}
                  value={config.checkoutUpsell.title}
                  onChange={(event) =>
                    patch("checkoutUpsell", { title: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.checkoutUpsell.description")}
                </span>
                <input
                  className={styles.input}
                  value={config.checkoutUpsell.description}
                  onChange={(event) =>
                    patch("checkoutUpsell", { description: event.target.value })
                  }
                />
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={config.checkoutUpsell.showInCheckout}
                  onChange={(event) =>
                    patch("checkoutUpsell", {
                      showInCheckout: event.target.checked,
                    })
                  }
                />
                <span>{t("storefront.checkoutUpsell.showInCheckout")}</span>
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={config.checkoutUpsell.showOnThankYou}
                  onChange={(event) =>
                    patch("checkoutUpsell", {
                      showOnThankYou: event.target.checked,
                    })
                  }
                />
                <span>{t("storefront.checkoutUpsell.showOnThankYou")}</span>
              </label>
            </div>
            <p className={styles.cardDescription} style={{ marginTop: "1rem" }}>
              {t("storefront.checkoutUpsell.productIdsHelp")}
            </p>
            <ProductPickerField
              name="checkoutProductIds"
              initialProducts={checkoutProducts}
              required={false}
              onSelectionChange={(products) =>
                patch("checkoutUpsell", {
                  productIds: products.map((product) => product.id),
                })
              }
            />
            <div className={styles.fieldGrid} style={{ marginTop: "1.25rem" }}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.checkoutUpsell.thankYouTitle")}
                </span>
                <input
                  className={styles.input}
                  value={config.checkoutUpsell.thankYouTitle}
                  onChange={(event) =>
                    patch("checkoutUpsell", {
                      thankYouTitle: event.target.value,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.checkoutUpsell.thankYouDescription")}
                </span>
                <input
                  className={styles.input}
                  value={config.checkoutUpsell.thankYouDescription}
                  onChange={(event) =>
                    patch("checkoutUpsell", {
                      thankYouDescription: event.target.value,
                    })
                  }
                />
              </label>
            </div>
            <p className={styles.cardDescription} style={{ marginTop: "1rem" }}>
              {t("storefront.checkoutUpsell.thankYouProductIdsHelp")}
            </p>
            <ProductPickerField
              name="thankYouProductIds"
              initialProducts={thankYouProducts}
              required={false}
              onSelectionChange={(products) =>
                patch("checkoutUpsell", {
                  thankYouProductIds: products.map((product) => product.id),
                })
              }
            />
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.popup.title")}</h2>
            <p className={styles.cardDescription}>{t("storefront.popup.desc")}</p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.popup.enabled}
                onChange={(event) =>
                  patch("popup", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.heading")}
                </span>
                <input
                  className={styles.input}
                  value={config.popup.title}
                  onChange={(event) =>
                    patch("popup", { title: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.body")}
                </span>
                <input
                  className={styles.input}
                  value={config.popup.body}
                  onChange={(event) =>
                    patch("popup", { body: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.buttonText")}
                </span>
                <input
                  className={styles.input}
                  value={config.popup.buttonText}
                  onChange={(event) =>
                    patch("popup", { buttonText: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.buttonUrl")}
                </span>
                <input
                  className={styles.input}
                  value={config.popup.buttonUrl}
                  onChange={(event) =>
                    patch("popup", { buttonUrl: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.delaySeconds")}
                </span>
                <input
                  className={styles.input}
                  type="number"
                  min={0}
                  max={120}
                  value={config.popup.delaySeconds}
                  onChange={(event) =>
                    patch("popup", {
                      delaySeconds: Number(event.target.value) || 0,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.popup.frequency")}
                </span>
                <select
                  className={styles.select}
                  value={config.popup.frequency}
                  onChange={(event) =>
                    patch("popup", {
                      frequency: event.target.value as StorefrontConfig["popup"]["frequency"],
                    })
                  }
                >
                  <option value="session">{t("storefront.popup.session")}</option>
                  <option value="once">{t("storefront.popup.once")}</option>
                  <option value="always">{t("storefront.popup.always")}</option>
                </select>
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.stickyCart.title")}</h2>
            <p className={styles.cardDescription}>
              {t("storefront.stickyCart.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.stickyCart.enabled}
                onChange={(event) =>
                  patch("stickyCart", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.stickyCart.text")}
                </span>
                <input
                  className={styles.input}
                  value={config.stickyCart.text}
                  onChange={(event) =>
                    patch("stickyCart", { text: event.target.value })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.backgroundColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.stickyCart.backgroundColor}
                  onChange={(event) =>
                    patch("stickyCart", {
                      backgroundColor: event.target.value,
                    })
                  }
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t("storefront.announcementBar.textColor")}
                </span>
                <input
                  className={styles.input}
                  type="color"
                  value={config.stickyCart.textColor}
                  onChange={(event) =>
                    patch("stickyCart", { textColor: event.target.value })
                  }
                />
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {t("storefront.customRules.title")}
            </h2>
            <p className={styles.cardDescription}>
              {t("storefront.customRules.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.customRules.enabled}
                onChange={(event) =>
                  patch("customRules", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <p className={styles.cardDescription}>
              {t("storefront.customRules.ruleHelp")}
            </p>
            {config.customRules.rules.map((rule) => (
              <div
                key={rule.id}
                className={styles.fieldGrid}
                style={{ marginBottom: "0.75rem" }}
              >
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    {t("storefront.customRules.feature")}
                  </span>
                  <select
                    className={styles.select}
                    value={rule.feature}
                    onChange={(event) =>
                      updateRule(rule.id, {
                        feature: event.target.value as RuleFeature,
                      })
                    }
                  >
                    {featureOptions.map((feature) => (
                      <option key={feature} value={feature}>
                        {t(`storefront.customRules.feature.${feature}` as const)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    {t("storefront.customRules.condition")}
                  </span>
                  <select
                    className={styles.select}
                    value={rule.condition}
                    onChange={(event) =>
                      updateRule(rule.id, {
                        condition: event.target.value as RuleCondition,
                      })
                    }
                  >
                    {conditionOptions.map((condition) => (
                      <option key={condition} value={condition}>
                        {t(`storefront.customRules.condition.${condition}` as const)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    {t("storefront.customRules.operator")}
                  </span>
                  <select
                    className={styles.select}
                    value={rule.operator}
                    onChange={(event) =>
                      updateRule(rule.id, {
                        operator: event.target.value as RuleOperator,
                      })
                    }
                  >
                    {operatorOptions.map((operator) => (
                      <option key={operator} value={operator}>
                        {t(`storefront.customRules.operator.${operator}` as const)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span className={styles.fieldLabel}>
                    {t("storefront.customRules.value")}
                  </span>
                  <input
                    className={styles.input}
                    value={rule.value}
                    onChange={(event) =>
                      updateRule(rule.id, { value: event.target.value })
                    }
                  />
                </label>
                <div className={styles.field}>
                  <SButton
                    type="button"
                    variant="tertiary"
                    tone="critical"
                    onClick={() => removeRule(rule.id)}
                  >
                    {t("storefront.customRules.remove")}
                  </SButton>
                </div>
              </div>
            ))}
            <SButton type="button" variant="secondary" onClick={addRule}>
              {t("storefront.customRules.addRule")}
            </SButton>
          </section>
        </div>

        <aside className={styles.sidebar}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>{t("storefront.customCss.title")}</h2>
            <p className={styles.cardDescription}>
              {t("storefront.customCss.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.customCss.enabled}
                onChange={(event) =>
                  patch("customCss", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("storefront.customCss.code")}
              </span>
              <textarea
                className={styles.textarea}
                rows={6}
                value={config.customCss.css}
                onChange={(event) =>
                  patch("customCss", { css: event.target.value })
                }
                placeholder=".bundlestack-announcement { border-radius: 0; }"
              />
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {t("storefront.customHtml.title")}
            </h2>
            <p className={styles.cardDescription}>
              {t("storefront.customHtml.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.customHtml.enabled}
                onChange={(event) =>
                  patch("customHtml", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("storefront.customHtml.placement")}
              </span>
              <select
                className={styles.select}
                value={config.customHtml.placement}
                onChange={(event) =>
                  patch("customHtml", {
                    placement: event.target.value as StorefrontConfig["customHtml"]["placement"],
                  })
                }
              >
                <option value="top">{t("storefront.customHtml.top")}</option>
                <option value="afterAnnouncement">
                  {t("storefront.customHtml.afterAnnouncement")}
                </option>
                <option value="bottom">{t("storefront.customHtml.bottom")}</option>
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("storefront.customHtml.code")}
              </span>
              <textarea
                className={styles.textarea}
                rows={6}
                value={config.customHtml.html}
                onChange={(event) =>
                  patch("customHtml", { html: event.target.value })
                }
                placeholder="<div class='my-banner'>Trusted by 10,000 shoppers</div>"
              />
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {t("storefront.multiCurrency.title")}
            </h2>
            <p className={styles.cardDescription}>
              {t("storefront.multiCurrency.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.multiCurrency.enabled}
                onChange={(event) =>
                  patch("multiCurrency", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>
              {t("storefront.multiLanguage.title")}
            </h2>
            <p className={styles.cardDescription}>
              {t("storefront.multiLanguage.desc")}
            </p>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={config.multiLanguage.enabled}
                onChange={(event) =>
                  patch("multiLanguage", { enabled: event.target.checked })
                }
              />
              <span>{t("storefront.enable")}</span>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                {t("storefront.multiLanguage.locales")}
              </span>
              <input
                className={styles.input}
                value={config.multiLanguage.locales.join(", ")}
                onChange={(event) =>
                  patch("multiLanguage", {
                    locales: event.target.value
                      .split(",")
                      .map((entry) => entry.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="en, fr, de"
              />
              <span className={styles.cardDescription}>
                {t("storefront.multiLanguage.translationsHint")}
              </span>
            </label>
          </section>
        </aside>
      </div>
    </>
  );
}
