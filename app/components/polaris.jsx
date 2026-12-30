import { createElement } from "react";

/** Polaris web components can add inline styles before React hydrates. */
export function SButton({ children, ...props }) {
  return createElement(
    "s-button",
    { ...props, suppressHydrationWarning: true },
    children,
  );
}

export function SPage({ children, ...props }) {
  return createElement(
    "s-page",
    { ...props, suppressHydrationWarning: true },
    children,
  );
}

/** App Bridge admin nav (BFS 4.1.4). Not in polaris-types yet. */
export function SAppNav({ children }) {
  return createElement(
    "s-app-nav",
    { suppressHydrationWarning: true },
    children,
  );
}

/** App nav item. `rel="home"` is an App Bridge attribute, not a Polaris s-link prop. */
export function SNavLink({ href, rel, children }) {
  return createElement(
    "s-link",
    { href, rel, suppressHydrationWarning: true },
    children,
  );
}
