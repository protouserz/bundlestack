/** Load Shopify's exit-iframe handoff route inside the app frame. */
export function openBillingHandoff(path) {
  window.location.assign(new URL(path, window.location.href).toString());
}
