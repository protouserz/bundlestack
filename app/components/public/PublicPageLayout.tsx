import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import type { AppLocale } from "../../i18n";
import { appStoreUrl, localizedPath, type MarketingCopy } from "../../marketing";
import { LocaleSwitcher } from "../LocaleSwitcher";
import { RichText } from "../RichText";
import styles from "./public.module.css";

type PublicPageLayoutProps = {
  title: string;
  subtitle?: string;
  locale: AppLocale;
  copy: MarketingCopy;
  children: ReactNode;
};

export function PublicPageLayout({
  title,
  subtitle,
  locale,
  copy,
  children,
}: PublicPageLayoutProps) {
  const location = useLocation();
  const homeHref = localizedPath("/", locale);
  const privacyHref = localizedPath("/privacy", locale);
  const supportHref = localizedPath("/support", locale);

  const navClass = (path: string) =>
    location.pathname === path
      ? `${styles.navLink} ${styles.navLinkActive}`
      : styles.navLink;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={homeHref} className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">
              B
            </span>
            <span className={styles.brandName}>BundleStack</span>
          </Link>
          <nav className={styles.nav} aria-label={copy.public.navAria}>
            <a href={appStoreUrl(locale)} className={styles.navLink}>
              {copy.public.appStore}
            </a>
            <Link to={privacyHref} className={navClass("/privacy")}>
              {copy.public.privacy}
            </Link>
            <Link to={supportHref} className={navClass("/support")}>
              {copy.public.support}
            </Link>
            <LocaleSwitcher locale={locale} label={copy.languageLabel} />
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        <div className={styles.content}>{children}</div>
      </main>

      <footer className={styles.footer}>
        <p>
          <RichText text={copy.public.footerLine} />
        </p>
        <p>
          <a href={appStoreUrl(locale)} className={styles.footerLink}>
            {copy.public.appStore}
          </a>
          {" · "}
          <Link to={homeHref} className={styles.footerLink}>
            {copy.public.home}
          </Link>
          {" · "}
          <Link to={privacyHref} className={styles.footerLink}>
            {copy.public.privacy}
          </Link>
          {" · "}
          <Link to={supportHref} className={styles.footerLink}>
            {copy.public.support}
          </Link>
        </p>
      </footer>
    </div>
  );
}
