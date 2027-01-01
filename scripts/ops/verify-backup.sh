#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${OPS_ENV_FILE:-/etc/bundlestack/ops.env}"
if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

PG_CONTAINER="${PG_CONTAINER:?PG_CONTAINER is required}"
APP_DB="${APP_DB:?APP_DB is required}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/bundlestack}"

if [[ $# -ge 1 ]]; then
  BACKUP_FILE="$1"
else
  BACKUP_FILE="$(find "$BACKUP_DIR" -maxdepth 1 -type f -name "${APP_DB}-*.sql.gz" -printf '%T@ %p\n' | sort -nr | head -1 | cut -d' ' -f2-)"
fi
if [[ ! -f "$BACKUP_FILE" ]]; then
  echo "No backup found for ${APP_DB} in ${BACKUP_DIR}" >&2
  exit 1
fi

TEST_DB="restore_verify_$$"
cleanup() {
  docker exec "$PG_CONTAINER" sh -c \
    'dropdb -U "$POSTGRES_USER" --if-exists "$1"' _ "$TEST_DB" >/dev/null 2>&1 || true
}
trap cleanup EXIT

table_count() {
  docker exec "$PG_CONTAINER" sh -c \
    'psql -U "$POSTGRES_USER" -d "$1" -Atc "select count(*) from pg_catalog.pg_tables where schemaname = current_schema()"' _ "$1"
}

gzip -t "$BACKUP_FILE"
docker exec "$PG_CONTAINER" sh -c \
  'createdb -U "$POSTGRES_USER" "$1"' _ "$TEST_DB"
gunzip -c "$BACKUP_FILE" | docker exec -i "$PG_CONTAINER" sh -c \
  'psql -U "$POSTGRES_USER" -d "$1" -v ON_ERROR_STOP=1 -q' _ "$TEST_DB" >/dev/null

source_tables="$(table_count "$APP_DB")"
restored_tables="$(table_count "$TEST_DB")"
echo "backup=${BACKUP_FILE} source_tables=${source_tables} restored_tables=${restored_tables}"
if [[ "$source_tables" != "$restored_tables" || "$source_tables" -le 0 ]]; then
  echo "Restore verification failed" >&2
  exit 1
fi
echo "Restore verification OK"
