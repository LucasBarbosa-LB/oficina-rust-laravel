#!/usr/bin/env bash
set -e

DB_H="${DB_HOST:-host.docker.internal}"
DB_P="${DB_PORT:-5432}"
DB_U="${DB_USERNAME:-postgres}"

echo "Checking PostgreSQL at ${DB_H}:${DB_P}..."
for i in $(seq 1 15); do
  if pg_isready -h "${DB_H}" -p "${DB_P}" -U "${DB_U}" >/dev/null 2>&1; then
    echo "PostgreSQL is ready."
    break
  fi
  if [ "$i" -eq 15 ]; then
    echo "Warning: PostgreSQL not reachable at ${DB_H}:${DB_P}. Make sure Laradock (dev-up) is running."
  else
    sleep 1
  fi
done

if [ ! -f /var/www/Cargo.toml ]; then
  echo "Project not scaffolded yet. Container idling..."
  exec sleep infinity
fi

if [ -f /var/www/package.json ] && [ ! -d /var/www/node_modules ]; then
  echo "Installing Node.js dependencies..."
  npm install
fi

if [ "$#" -gt 0 ]; then
  exec "$@"
fi

echo "Running migrations..."
laravel migrate --no-interaction || true

echo "Starting Laravel Rust dev server..."
exec laravel dev
