#!/bin/sh
set -eu

if [ -z "${DASHBOARD_URL:-}" ]; then
  echo "DASHBOARD_URL must be set, e.g. https://dashboard.bitp.art" >&2
  exit 1
fi

DASHBOARD_URL="${DASHBOARD_URL%/}"
export DASHBOARD_URL

printf 'window.BITPART_CONFIG = { dashboardUrl: "%s" };\n' "$DASHBOARD_URL" \
  > /usr/share/nginx/html/config.js

envsubst '${DASHBOARD_URL}' \
  < /etc/nginx/templates/default.conf.template \
  > /etc/nginx/conf.d/default.conf

exec nginx -g "daemon off;"
