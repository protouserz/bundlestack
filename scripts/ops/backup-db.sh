#!/usr/bin/env bash
set -euo pipefail
umask 077

ENV_FILE="${OPS_ENV_FILE:-/etc/bundlestack/ops.env}"
if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

PG_CONTAINER="${PG_CONTAINER:?PG_CONTAINER is required}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/bundlestack}"
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-14}"
BACKUP_DATABASES="${BACKUP_DATABASES:-coolify}"

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

log() {
  printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"
}

for db in $BACKUP_DATABASES; do
  stamp="$(date -u +%Y%m%d-%H%M%S)"
  tmp="$BACKUP_DIR/.${db}-${stamp}.sql.gz.tmp"
  final="$BACKUP_DIR/${db}-${stamp}.sql.gz"

  log "backing up database ${db}"
  docker exec "$PG_CONTAINER" sh -c \
    'pg_dump -U "$POSTGRES_USER" --no-owner --no-privileges "$1"' _ "$db" \
    | gzip -9 > "$tmp"

  gzip -t "$tmp"
  if [[ ! -s "$tmp" ]]; then
    rm -f "$tmp"
    log "ERROR backup of ${db} was empty"
    exit 1
  fi
  mv "$tmp" "$final"
  sha256sum "$final" > "${final}.sha256"
  log "wrote ${final} ($(du -h "$final" | cut -f1))"

  if [[ -n "${BACKUP_REMOTE:-}" ]] && command -v rclone >/dev/null 2>&1; then
    if rclone copy "$final" "$BACKUP_REMOTE"; then
      rclone copy "${final}.sha256" "$BACKUP_REMOTE" >/dev/null 2>&1 || true
      log "uploaded ${final} to ${BACKUP_REMOTE}"
    else
      log "WARN rclone upload failed for ${final}"
    fi
  elif [[ -n "${BACKUP_S3_BUCKET:-}" ]] && command -v aws >/dev/null 2>&1; then
    if aws s3 cp "$final" "s3://${BACKUP_S3_BUCKET}/postgres/"; then
      aws s3 cp "${final}.sha256" "s3://${BACKUP_S3_BUCKET}/postgres/" >/dev/null 2>&1 || true
      log "uploaded ${final} to s3://${BACKUP_S3_BUCKET}/postgres/"
    else
      log "WARN aws upload failed for ${final}"
    fi
  fi
done

find "$BACKUP_DIR" -type f -name '*.sql.gz' -mtime "+${RETENTION_DAYS}" -delete
find "$BACKUP_DIR" -type f -name '*.sql.gz.sha256' -mtime "+${RETENTION_DAYS}" -delete
find "$BACKUP_DIR" -type f -name '*.tmp' -mtime +1 -delete

log "backup run complete; retained dumps: $(find "$BACKUP_DIR" -type f -name '*.sql.gz' | wc -l | tr -d ' ')"
