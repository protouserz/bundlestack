#!/usr/bin/env bash
# Quick checks before App Store submission
set -euo pipefail

PRODUCTION_URL="https://bundlestack.jitechnologysolutions.com"
APP_URL="${SHOPIFY_APP_URL:-$PRODUCTION_URL}"

# A tunnel URL left over from `shopify app dev` is not the deployed app.
case "$APP_URL" in
  *trycloudflare.com*|*ngrok*|*loca.lt*|*localhost*|*127.0.0.1*)
    echo "Warning: SHOPIFY_APP_URL points at a local tunnel ($APP_URL)."
    echo "Checking $PRODUCTION_URL instead. Unset SHOPIFY_APP_URL or set it to your deployed app URL to override."
    APP_URL="$PRODUCTION_URL"
    ;;
esac

PASS=0
FAIL=0

check() {
  local label="$1"
  local cmd="$2"
  if eval "$cmd" >/dev/null 2>&1; then
    echo "✓ $label"
    PASS=$((PASS + 1))
  else
    echo "✗ $label"
    FAIL=$((FAIL + 1))
  fi
}

# Fetch the body first so grep can exit early without SIGPIPE failing the
# pipeline under `set -o pipefail`.
url_contains() {
  local url="$1"
  local pattern="$2"
  local body
  body="$(curl -sf --max-time 15 "$url")" || return 1
  grep -qi -- "$pattern" <<<"$body"
}

echo "BundleStack App Store readiness"
echo "Production URL: $APP_URL"
echo ""

check "Homepage responds" "test \"\$(curl -sf -o /dev/null -w '%{http_code}' --max-time 15 '$APP_URL')\" = 200"
check "Privacy policy" "url_contains '$APP_URL/privacy' 'Privacy Policy'"
check "Support page" "url_contains '$APP_URL/support' 'Support'"
check "No read_orders in shopify.app.toml" "! grep -q read_orders shopify.app.toml"
check "Compliance webhook routes exist" "test -f app/routes/webhooks.compliance.tsx"
check "Compliance topics in shopify.app.toml" "grep -q 'compliance_topics' shopify.app.toml"
check "App icon present" "test -f docs/app-store/icon.png"
check "Billing config in shopify.server" "grep -q shopifyBillingConfig app/shopify.server.ts"
check "Health includes database check" "url_contains '$APP_URL/health' '\"database\":\"ok\"'"

echo ""
echo "Passed: $PASS  Failed: $FAIL"

if [ "$FAIL" -gt 0 ]; then
  echo "Fix failures above before submitting."
  exit 1
fi

echo "Ready for Partners Dashboard listing + review submission."
