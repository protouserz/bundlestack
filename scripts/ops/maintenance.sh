#!/usr/bin/env bash
set -uo pipefail

ENV_FILE="${OPS_ENV_FILE:-/etc/bundlestack/ops.env}"
if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

log() {
  printf '%s [maintenance] %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"
}

if [[ -n "${MAINTENANCE_URL:-}" && -n "${CRON_SECRET:-}" ]]; then
  result="$(curl -fsS -m 30 -X POST -H "x-cron-secret: ${CRON_SECRET}" "$MAINTENANCE_URL" 2>&1 || true)"
  log "maintenance endpoint: ${result:-no response}"
else
  log "maintenance endpoint skipped (MAINTENANCE_URL/CRON_SECRET not set)"
fi

# Disk hygiene only: never remove running containers, volumes, or app images.
if docker image prune -f >/dev/null 2>&1; then
  log "pruned dangling docker images"
else
  log "WARN docker image prune failed"
fi
if docker builder prune -f --filter "until=${BUILD_CACHE_RETENTION:-72h}" >/dev/null 2>&1; then
  log "pruned docker build cache older than ${BUILD_CACHE_RETENTION:-72h}"
else
  log "WARN docker builder prune failed"
fi

log "disk: $(df -h / | awk 'NR==2 {print $3 "/" $2 " (" $5 ")"}')"
docker system df --format '{{.Type}}={{.Size}} reclaimable={{.Reclaimable}}' 2>/dev/null | while IFS= read -r line; do
  log "docker: ${line}"
done
