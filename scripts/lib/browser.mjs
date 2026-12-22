// Resolves playwright-core and a usable Chromium build without touching the repo.
//
// Lookup order:
//   1. WEBSITE_KIT_PLAYWRIGHT (path to a playwright-core folder)
//   2. node_modules/playwright-core, walking up from the working directory
//   3. $WEBSITE_KIT_CACHE/node_modules/playwright-core (default ~/.cache/website-kit)
//
// Browsers are playwright's own downloads. If the installed playwright version
// does not match the cached browser, we fall back to any cached
// chromium_headless_shell build by passing executablePath.

import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(import.meta.url);

export function cacheDir() {
  return process.env.WEBSITE_KIT_CACHE || path.join(os.homedir(), ".cache", "website-kit");
}

export function loadPlaywright() {
  const candidates = [];
  if (process.env.WEBSITE_KIT_PLAYWRIGHT) candidates.push(process.env.WEBSITE_KIT_PLAYWRIGHT);

  let dir = process.cwd();
  for (let i = 0; i < 8; i += 1) {
    candidates.push(path.join(dir, "node_modules", "playwright-core"));
    candidates.push(path.join(dir, "node_modules", "playwright"));
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  candidates.push(path.join(cacheDir(), "node_modules", "playwright-core"));

  for (const candidate of candidates) {
    try {
      const resolved = require.resolve(candidate);
      return require(resolved);
    } catch {
      /* try next */
    }
  }

  throw new Error(
    [
      "playwright-core is not installed.",
      "",
      "  ./scripts/setup-checker.sh     installs it into " + cacheDir(),
      "",
      "or point the checks at an existing copy:",
      "  WEBSITE_KIT_PLAYWRIGHT=/path/to/node_modules/playwright-core node scripts/verify.mjs",
    ].join("\n"),
  );
}

function browserCacheRoots() {
  return [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(os.homedir(), "Library", "Caches", "ms-playwright"),
    path.join(os.homedir(), ".cache", "ms-playwright"),
  ].filter(Boolean);
}

// Newest cached headless shell, independent of the playwright version.
export function findCachedChromium() {
  const suffixes =
    process.platform === "darwin"
      ? ["chrome-headless-shell-mac-arm64", "chrome-headless-shell-mac-x64"]
      : ["chrome-headless-shell-linux64", "chrome-headless-shell-linux-arm64"];

  const found = [];
  for (const root of browserCacheRoots()) {
    let entries;
    try {
      entries = fs.readdirSync(root);
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.startsWith("chromium_headless_shell-")) continue;
      const revision = Number(entry.split("-").pop()) || 0;
      for (const suffix of suffixes) {
        const binary = path.join(root, entry, suffix, "chrome-headless-shell");
        if (fs.existsSync(binary)) found.push({ binary, revision });
      }
    }
  }
  found.sort((a, b) => b.revision - a.revision);
  return found.length ? found[0].binary : null;
}

export async function launchBrowser(options = {}) {
  const playwright = loadPlaywright();
  const chromium = playwright.chromium;
  const args = ["--disable-dev-shm-usage", "--hide-scrollbars"];

  try {
    return await chromium.launch({ args, ...options });
  } catch (error) {
    const binary = findCachedChromium();
    if (!binary) {
      throw new Error(
        `Chromium is not available for playwright-core.\n${error.message}\n\nInstall a browser:\n  npx playwright-core install chromium-headless-shell`,
      );
    }
    return chromium.launch({ args, executablePath: binary, ...options });
  }
}
