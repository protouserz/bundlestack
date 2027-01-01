import type {
  FunnelBreakdownRow,
  FunnelReport,
} from "../../models/offer-reporting.server";
import type { OptimizationSuggestion } from "../../models/offer-reporting.server";
import { useI18n } from "../../i18n/I18nProvider";
import type { MessageKey } from "../../i18n";
import styles from "./analytics.module.css";

type AnalyticsDashboardProps = {
  funnel: FunnelReport;
  recommendations: { days: number; rows: FunnelBreakdownRow[] };
  suggestions: OptimizationSuggestion[];
};

function formatPercent(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "0%";
  const percent = value * 100;
  return percent < 10 ? `${percent.toFixed(1)}%` : `${Math.round(percent)}%`;
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function AnalyticsDashboard({
  funnel,
  recommendations,
  suggestions,
}: AnalyticsDashboardProps) {
  const { t } = useI18n();
  const maxFunnel = Math.max(...funnel.steps.map((step) => step.count), 1);
  const stepLabels: Record<string, MessageKey> = {
    impressions: "analytics.impressions",
    clicks: "analytics.clicks",
    addToCarts: "analytics.addToCarts",
    checkouts: "analytics.checkouts",
    redemptions: "analytics.redemptions",
  };

  return (
    <div className={styles.page}>
      <s-banner tone="info">
        <s-text>{t("analytics.subtitle")}</s-text>
      </s-banner>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{t("analytics.funnelTitle")}</h2>
        <p className={styles.cardDescription}>
          {t("analytics.funnelSubtitle")} · {t("analytics.days", { days: funnel.days })}
        </p>
        <div className={styles.metrics}>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>{t("analytics.impressions")}</span>
            <strong className={styles.metricValue}>{funnel.totals.impressions}</strong>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>{t("analytics.clicks")}</span>
            <strong className={styles.metricValue}>{funnel.totals.clicks}</strong>
            <span className={styles.metricHint}>
              {t("analytics.ctr")}: {formatPercent(funnel.totals.ctr)}
            </span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>{t("analytics.addToCarts")}</span>
            <strong className={styles.metricValue}>{funnel.totals.addToCarts}</strong>
            <span className={styles.metricHint}>
              {t("analytics.atcRate")}: {formatPercent(funnel.totals.atcRate)}
            </span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>{t("analytics.checkouts")}</span>
            <strong className={styles.metricValue}>{funnel.totals.checkouts}</strong>
            <span className={styles.metricHint}>
              {t("analytics.checkoutRate")}: {formatPercent(funnel.totals.checkoutRate)}
            </span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>{t("analytics.redemptions")}</span>
            <strong className={styles.metricValue}>{funnel.totals.redemptions}</strong>
            <span className={styles.metricHint}>
              {t("analytics.conversionRate")}: {formatPercent(funnel.totals.conversionRate)}
            </span>
          </div>
        </div>

        {funnel.totals.impressions === 0 &&
        funnel.totals.clicks === 0 &&
        funnel.totals.addToCarts === 0 &&
        funnel.totals.redemptions === 0 ? (
          <p className={styles.empty}>{t("analytics.funnelEmpty")}</p>
        ) : (
          <div className={styles.funnel}>
            {funnel.steps.map((step) => (
              <div key={step.key} className={styles.funnelRow}>
                <span>{t(stepLabels[step.key] ?? "analytics.impressions")}</span>
                <div className={styles.funnelTrack}>
                  <div
                    className={styles.funnelBar}
                    style={{
                      width: `${Math.max(2, Math.round((step.count / maxFunnel) * 100))}%`,
                    }}
                  />
                </div>
                <strong>{step.count}</strong>
                <span>{formatPercent(step.rate)}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{t("analytics.recommendationTitle")}</h2>
        <p className={styles.cardDescription}>
          {t("analytics.recommendationSubtitle")}
        </p>
        {recommendations.rows.length === 0 ? (
          <p className={styles.empty}>{t("analytics.recommendationEmpty")}</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t("analytics.type")}</th>
                  <th>{t("analytics.impressions")}</th>
                  <th>{t("analytics.clicks")}</th>
                  <th>{t("analytics.addToCarts")}</th>
                  <th>{t("analytics.checkouts")}</th>
                  <th>{t("analytics.redemptions")}</th>
                  <th>{t("analytics.ctr")}</th>
                  <th>{t("analytics.conversionRate")}</th>
                  <th>{t("analytics.revenue")}</th>
                </tr>
              </thead>
              <tbody>
                {recommendations.rows.map((row) => (
                  <tr key={`${row.source}-${row.key}`}>
                    <td>{row.label}</td>
                    <td>{row.impressions}</td>
                    <td>{row.clicks}</td>
                    <td>{row.addToCarts}</td>
                    <td>{row.checkouts}</td>
                    <td>{row.redemptions}</td>
                    <td>{formatPercent(row.ctr)}</td>
                    <td>{formatPercent(row.conversionRate)}</td>
                    <td>{formatMoney(row.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{t("analytics.funnelTitle")} · {t("analytics.type")}</h2>
        <p className={styles.cardDescription}>
          {t("analytics.suggestionsSubtitle")}
        </p>
        {funnel.byType.length === 0 ? (
          <p className={styles.empty}>{t("analytics.funnelEmpty")}</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t("analytics.type")}</th>
                  <th>{t("analytics.source")}</th>
                  <th>{t("analytics.impressions")}</th>
                  <th>{t("analytics.clicks")}</th>
                  <th>{t("analytics.addToCarts")}</th>
                  <th>{t("analytics.checkouts")}</th>
                  <th>{t("analytics.redemptions")}</th>
                  <th>{t("analytics.ctr")}</th>
                  <th>{t("analytics.atcRate")}</th>
                  <th>{t("analytics.conversionRate")}</th>
                </tr>
              </thead>
              <tbody>
                {funnel.byType.map((row) => (
                  <tr key={`${row.source}-${row.key}`}>
                    <td>{row.label}</td>
                    <td>{row.source}</td>
                    <td>{row.impressions}</td>
                    <td>{row.clicks}</td>
                    <td>{row.addToCarts}</td>
                    <td>{row.checkouts}</td>
                    <td>{row.redemptions}</td>
                    <td>{formatPercent(row.ctr)}</td>
                    <td>{formatPercent(row.atcRate)}</td>
                    <td>{formatPercent(row.conversionRate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{t("analytics.suggestionsTitle")}</h2>
        <p className={styles.cardDescription}>
          {t("analytics.suggestionsSubtitle")}
        </p>
        {suggestions.length === 0 ? (
          <p className={styles.empty}>{t("analytics.suggestionsEmpty")}</p>
        ) : (
          <div className={styles.suggestions}>
            {suggestions.map((suggestion) => (
              <article key={suggestion.id} className={styles.suggestion}>
                <div className={styles.suggestionHeader}>
                  <span
                    className={`${styles.severity} ${styles[suggestion.severity]}`}
                  >
                    {t(`analytics.severity.${suggestion.severity}` as MessageKey)}
                  </span>
                  <h3 className={styles.suggestionTitle}>
                    {t(suggestion.titleKey as MessageKey)}
                  </h3>
                </div>
                <p className={styles.suggestionBody}>
                  {t(suggestion.detailKey as MessageKey, suggestion.detailVars)}
                </p>
                <a className={styles.actionLink} href={suggestion.actionHref}>
                  {t(suggestion.actionKey as MessageKey)} →
                </a>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
