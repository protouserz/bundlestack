#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${OPS_ENV_FILE:-/etc/bundlestack/ops.env}"
if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

PG_CONTAINER="${PG_CONTAINER:?PG_CONTAINER is required}"
SHARED_BUFFERS="${SHARED_BUFFERS:-512MB}"
EFFECTIVE_CACHE_SIZE="${EFFECTIVE_CACHE_SIZE:-2GB}"
WORK_MEM="${WORK_MEM:-8MB}"
MAINTENANCE_WORK_MEM="${MAINTENANCE_WORK_MEM:-128MB}"
MAX_CONNECTIONS="${MAX_CONNECTIONS:-100}"
RESTART="${RESTART:-0}"
APP_DB="${APP_DB:-}"

psql_as_postgres() {
  local db="$1"
  shift
  docker exec -i "$PG_CONTAINER" sh -c \
    'db="$1"; shift; psql -U "$POSTGRES_USER" -d "$db" -v ON_ERROR_STOP=1 "$@"' _ "$db" "$@"
}

echo "Applying PostgreSQL settings (shared_buffers=${SHARED_BUFFERS}, effective_cache_size=${EFFECTIVE_CACHE_SIZE}, work_mem=${WORK_MEM})"
psql_as_postgres postgres <<SQL
ALTER SYSTEM SET shared_buffers = '${SHARED_BUFFERS}';
ALTER SYSTEM SET effective_cache_size = '${EFFECTIVE_CACHE_SIZE}';
ALTER SYSTEM SET work_mem = '${WORK_MEM}';
ALTER SYSTEM SET maintenance_work_mem = '${MAINTENANCE_WORK_MEM}';
ALTER SYSTEM SET max_connections = ${MAX_CONNECTIONS};
ALTER SYSTEM SET track_io_timing = on;
ALTER SYSTEM SET log_min_duration_statement = 500;
ALTER SYSTEM SET shared_preload_libraries = 'pg_stat_statements';
SQL

if [[ "$RESTART" == "1" ]]; then
  echo "Restarting PostgreSQL container ${PG_CONTAINER} to apply restart-only settings"
  docker restart "$PG_CONTAINER" >/dev/null
  for _ in $(seq 1 30); do
    if docker exec "$PG_CONTAINER" sh -c 'pg_isready -q -U "$POSTGRES_USER"' >/dev/null 2>&1; then
      break
    fi
    sleep 1
  done
fi

if [[ "$(psql_as_postgres postgres -Atc "select setting from pg_settings where name = 'shared_preload_libraries'")" == *pg_stat_statements* ]]; then
  psql_as_postgres postgres -Atc "CREATE EXTENSION IF NOT EXISTS pg_stat_statements;" >/dev/null
  if [[ -n "$APP_DB" ]]; then
    psql_as_postgres "$APP_DB" -Atc "CREATE EXTENSION IF NOT EXISTS pg_stat_statements;" >/dev/null
  fi
  echo "pg_stat_statements enabled"
else
  echo "pg_stat_statements will activate after PostgreSQL restart (run with RESTART=1)"
fi

psql_as_postgres postgres -Atc "select name || '=' || setting || coalesce(unit, '') from pg_settings where name in ('shared_buffers','effective_cache_size','work_mem','maintenance_work_mem','max_connections','track_io_timing','shared_preload_libraries','log_min_duration_statement') order by name;"
