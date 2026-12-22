#!/usr/bin/env bash
# Installs playwright-core for the page checks, outside the project, so nothing
# is added to package.json or the lockfile.
#
#   ./scripts/setup-checker.sh              playwright-core only
#   ./scripts/setup-checker.sh --browsers   also downloads headless Chromium
#
# Override the location with WEBSITE_KIT_CACHE.

set -euo pipefail

CACHE="${WEBSITE_KIT_CACHE:-$HOME/.cache/website-kit}"
mkdir -p "$CACHE"
cd "$CACHE"

if [ ! -f package.json ]; then
  printf '{"name":"website-kit-cache","private":true}\n' > package.json
fi

echo "Installing playwright-core into $CACHE"
# Isolated npm cache: a root-owned ~/.npm breaks installs on some machines.
npm install playwright-core --no-audit --no-fund --cache "$CACHE/.npm-cache"

if [ "${1:-}" = "--browsers" ]; then
  echo "Downloading headless Chromium"
  npx playwright-core install chromium-headless-shell
fi

node -e "console.log('playwright-core', require('$CACHE/node_modules/playwright-core/package.json').version)"
echo
echo "Ready. Run: node scripts/verify.mjs"
