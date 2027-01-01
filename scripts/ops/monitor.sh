#!/usr/bin/env bash
set -uo pipefail

ENV_FILE="${OPS_ENV_FILE:-/etc/bundlestack/ops.env}"
if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi
ALERT_FILE="${ALERT_ENV_FILE:-/etc/bundlestack/alert.env}"
if [[ -f "$ALERT_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ALERT_FILE"
fi

APP_URL="${APP_URL:-https://bundlestack.jitechnologysolutions.com}"
PG_CONTAINER="${PG_CONTAINER:-}"
STATE_DIR="${MONITOR_STATE_DIR:-/var/lib/bundlestack-monitor}"
COOLDOWN="${ALERT_COOLDOWN_SECONDS:-3600}"
DISK_THRESHOLD="${DISK_ALERT_PERCENT:-80}"
INODE_THRESHOLD="${INODE_ALERT_PERCENT:-80}"
MEM_MIN_PCT="${MEM_AVAILABLE_MIN_PERCENT:-8}"
LOAD_THRESHOLD="${LOAD_ALERT_5MIN:-8.0}"
CPU_THRESHOLD="${CPU_ALERT_PERCENT:-90}"

mkdir -p "$STATE_DIR"

log() {
  printf '%s [monitor] %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"
}

notify() {
  local subject="$1"
  local body="$2"
  log "ALERT ${subject}: ${body}"
  if [[ -n "${ALERT_WEBHOOK_URL:-}" ]]; then
    local payload
    payload="$(python3 - "$subject" "$body" <<'PY'
import json, sys
text = f"{sys.argv[1]}: {sys.argv[2]}"
print(json.dumps({"text": text, "content": text, "message": text, "subject": sys.argv[1], "body": sys.argv[2]}))
PY
)"
    curl -fsS -m 10 -H 'Content-Type: application/json' -d "$payload" \
      "$ALERT_WEBHOOK_URL" >/dev/null 2>&1 || log "WARN webhook alert failed"
  fi
  if [[ -n "${ALERT_SMTP_URL:-}" && -n "${ALERT_EMAIL_TO:-}" && -n "${ALERT_EMAIL_FROM:-}" ]]; then
    printf 'From: %s\r\nTo: %s\r\nSubject: %s\r\n\r\n%s\r\n' \
      "$ALERT_EMAIL_FROM" "$ALERT_EMAIL_TO" "$subject" "$body" \
      | curl -fsS -m 15 --url "$ALERT_SMTP_URL" \
          --mail-from "$ALERT_EMAIL_FROM" --mail-rcpt "$ALERT_EMAIL_TO" \
          --upload-file - >/dev/null 2>&1 || log "WARN smtp alert failed"
  fi
  logger -t bundlestack-monitor "${subject}: ${body}" 2>/dev/null || true
}

check_fail() {
  local name="$1"
  local message="$2"
  local file="$STATE_DIR/${name}.alerted"
  local now last
  now="$(date +%s)"
  if [[ -f "$file" ]]; then
    last="$(cat "$file" 2>/dev/null || echo 0)"
    if (( now - last >= COOLDOWN )); then
      notify "BundleStack ${name} alert" "$message"
      echo "$now" > "$file"
    fi
  else
    notify "BundleStack ${name} alert" "$message"
    echo "$now" > "$file"
  fi
}

check_ok() {
  local name="$1"
  local file="$STATE_DIR/${name}.alerted"
  if [[ -f "$file" ]]; then
    notify "BundleStack ${name} recovered" "Check ${name} is healthy again on $(hostname)."
    rm -f "$file"
  fi
}

# Disk and inode utilization
disk_pct="$(df -P / | awk 'NR==2 {gsub("%", "", $5); print $5}')"
if [[ -n "$disk_pct" && "$disk_pct" -ge "$DISK_THRESHOLD" ]]; then
  check_fail disk "Root filesystem usage is ${disk_pct}% on $(hostname) (threshold ${DISK_THRESHOLD}%)."
else
  check_ok disk
fi

inode_pct="$(df -Pi / | awk 'NR==2 {gsub("%", "", $5); print $5}')"
if [[ -n "$inode_pct" && "$inode_pct" -ge "$INODE_THRESHOLD" ]]; then
  check_fail inodes "Root filesystem inode usage is ${inode_pct}% on $(hostname) (threshold ${INODE_THRESHOLD}%)."
else
  check_ok inodes
fi

# Memory available percentage
mem_avail_pct="$(awk '/MemAvailable/ {a=$2} /MemTotal/ {t=$2} END { if (t > 0) printf "%d", (a * 100) / t; else print 100 }' /proc/meminfo)"
if [[ -z "$mem_avail_pct" || "$mem_avail_pct" -lt "$MEM_MIN_PCT" ]]; then
  check_fail memory "Available memory is ${mem_avail_pct}% on $(hostname) (threshold ${MEM_MIN_PCT}%)."
else
  check_ok memory
fi

# 5-minute load average
load5="$(awk '{print $2}' /proc/loadavg)"
if awk -v load_val="$load5" -v limit="$LOAD_THRESHOLD" 'BEGIN { exit !(load_val > limit) }'; then
  check_fail load "5-minute load average is ${load5} on $(hostname) (threshold ${LOAD_THRESHOLD})."
else
  check_ok load
fi

# CPU busy percentage over a 1-second sample
read_cpu() {
  awk '/^cpu / { idle = $5 + $6; total = 0; for (i = 2; i <= NF; i++) total += $i; print idle, total }' /proc/stat
}
read -r idle1 total1 <<< "$(read_cpu)"
sleep 1
read -r idle2 total2 <<< "$(read_cpu)"
cpu_pct="$(awk -v i1="$idle1" -v t1="$total1" -v i2="$idle2" -v t2="$total2" 'BEGIN { dt = t2 - t1; if (dt <= 0) { print 0 } else { printf "%d", 100 * ((dt - (i2 - i1)) / dt) } }')"
if [[ -n "$cpu_pct" && "$cpu_pct" -ge "$CPU_THRESHOLD" ]]; then
  check_fail cpu "CPU usage is ${cpu_pct}% on $(hostname) (threshold ${CPU_THRESHOLD}%)."
else
  check_ok cpu
fi

# Application and database health endpoint
health_body="$(curl -fsS -m 10 "${APP_URL}/health" 2>/dev/null || true)"
if [[ -n "$health_body" ]] && printf '%s' "$health_body" | python3 -c \
  'import json, sys; data = json.load(sys.stdin); sys.exit(0 if data.get("ok") is True and data.get("database") == "ok" else 1)' \
  >/dev/null 2>&1; then
  check_ok health
  health_state="ok"
else
  check_fail health "Health endpoint ${APP_URL}/health failed: ${health_body:-no response}"
  health_state="FAILED"
fi

# PostgreSQL container readiness
pg_state="skipped"
if [[ -n "$PG_CONTAINER" ]]; then
  if docker exec "$PG_CONTAINER" sh -c 'pg_isready -q -U "$POSTGRES_USER"' >/dev/null 2>&1; then
    check_ok postgres
    pg_state="ok"
  else
    check_fail postgres "PostgreSQL container ${PG_CONTAINER} is not accepting connections."
    pg_state="FAILED"
  fi
fi

log "disk=${disk_pct}% inodes=${inode_pct}% mem_available=${mem_avail_pct}% cpu=${cpu_pct}% load5=${load5} health=${health_state} postgres=${pg_state}"
