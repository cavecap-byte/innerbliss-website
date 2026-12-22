#!/usr/bin/env node
// Browser sweep: every page at every width, checking for crashes, console errors,
// broken images and horizontal overflow.
//
//   node scripts/check-pages.mjs
//   node scripts/check-pages.mjs --widths 390,1280 --pages /,/shop.html
//
// Screenshots of failures land in .kit-out/screens/.

import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";
import { launchBrowser } from "./lib/browser.mjs";
import { serveDir } from "./lib/server.mjs";
import { color, heading, line, symbol, summary } from "./lib/ui.mjs";

const IGNORE_CONSOLE = [
  /favicon\.ico/i,
  /Failed to load resource: the server responded with a status of 404/i,
  /net::ERR_ABORTED/i,
];

function isExternalNoise(message) {
  return IGNORE_CONSOLE.some((pattern) => pattern.test(message));
}

async function checkViewport(browser, url, width, config, pageName) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];

  page.on("pageerror", (error) => errors.push(`page error: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const text = message.text();
    if (!isExternalNoise(text)) errors.push(`console: ${text}`);
  });

  try {
    await page.goto(url, { waitUntil: "load", timeout: config.checkTimeoutMs || 20000 });
    await page.evaluate(() => document.fonts?.ready);

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const clientWidth = doc.clientWidth;
      const scrollWidth = Math.max(doc.scrollWidth, document.body?.scrollWidth || 0);
      let culprit = null;
      if (scrollWidth > clientWidth + 1) {
        for (const element of document.querySelectorAll("body *")) {
          const rect = element.getBoundingClientRect();
          if (rect.width > 0 && rect.right > clientWidth + 1) {
            const name = element.className && typeof element.className === "string"
              ? `.${String(element.className).trim().split(/\s+/)[0]}`
              : "";
            culprit = `${element.tagName.toLowerCase()}${name} right=${Math.round(rect.right)}px`;
            break;
          }
        }
      }
      const brokenImages = [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src)
        .slice(0, 6);
      return { clientWidth, scrollWidth, culprit, brokenImages };
    });

    if (metrics.scrollWidth > metrics.clientWidth + 1) {
      errors.push(
        `horizontal overflow: scrollWidth ${metrics.scrollWidth} > ${metrics.clientWidth}${metrics.culprit ? ` (${metrics.culprit})` : ""}`,
      );
    }
    for (const image of metrics.brokenImages) errors.push(`broken image: ${image}`);

    return { errors, width, pageName };
  } catch (error) {
    return { errors: [`navigation failed: ${error.message}`], width, pageName };
  } finally {
    await context.close();
  }
}

export async function runPages(config, options = {}) {
  const pages = options.pages || config.pages;
  const widths = options.widths || config.widths;
  const screenshots = options.screenshots !== false;

  let server = null;
  let browser = null;
  const findings = [];
  const results = [];

  try {
    let base;
    if (config.kind === "static") {
      server = await serveDir(config.publishDir);
      base = server.url;
    } else {
      base = config.baseUrl;
      try {
        const response = await fetch(base, { signal: AbortSignal.timeout(4000) });
        if (!response.ok) throw new Error(String(response.status));
      } catch {
        return {
          name: "pages",
          passed: 0,
          failed: 0,
          skipped: pages.length * widths.length,
          findings: [],
          note: `dev server not reachable at ${base}, start it and run the checks again`,
        };
      }
    }

    browser = await launchBrowser({ headless: true });

    for (const pageName of pages) {
      for (const width of widths) {
        const url = `${base}${pageName}`;
        const result = await checkViewport(browser, url, width, config, pageName);
        results.push(result);

        if (result.errors.length) {
          for (const message of result.errors) {
            findings.push({ file: pageName, line: null, width, message });
          }
          if (screenshots) {
            try {
              const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
              const page = await context.newPage();
              await page.goto(url, { waitUntil: "load", timeout: config.checkTimeoutMs || 20000 });
              const name = `${pageName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}-${width}.png`;
              await page.screenshot({ path: path.join(config.root, ".kit-out", "screens", name), fullPage: true });
              await context.close();
            } catch {
              /* screenshot is a convenience */
            }
          }
        }
      }
    }
  } finally {
    if (browser) await browser.close();
    if (server) await server.close();
  }

  const views = results.length;
  return {
    name: "pages",
    passed: views - new Set(findings.map((f) => `${f.file}@${f.width}`)).size,
    failed: findings.length,
    skipped: 0,
    findings,
    note: `${views} page/width combinations, widths ${widths.join(", ")}`,
    meta: { views },
  };
}

function print(result) {
  heading("Pages");
  const grouped = new Map();
  for (const item of result.findings) {
    const key = `${item.file} at ${item.width}px`;
    grouped.set(key, [...(grouped.get(key) || []), item.message]);
  }
  for (const [key, messages] of grouped) {
    line(symbol.fail, color.bold(key));
    for (const message of messages) process.stdout.write(`        ${color.dim(message)}\n`);
  }
  if (!result.findings.length) {
    line(symbol.pass, result.note);
  } else {
    line(symbol.warn, `screenshots in .kit-out/screens/`);
  }
  summary({ passed: result.passed, failed: result.failed, skipped: result.skipped });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const option = (name) => {
    const inline = args.find((arg) => arg.startsWith(`--${name}=`));
    if (inline) return inline.slice(name.length + 3);
    const index = args.indexOf(`--${name}`);
    if (index !== -1 && args[index + 1] && !args[index + 1].startsWith("--")) return args[index + 1];
    return null;
  };

  try {
    const config = await loadConfig(process.cwd());
    const pages = option("pages") ? option("pages").split(",").map((p) => p.trim()).filter(Boolean) : null;
    const widths = option("widths") ? option("widths").split(",").map(Number).filter(Boolean) : null;

    const result = await runPages(config, { pages, widths, screenshots: !args.includes("--no-screens") });
    print(result);
    process.exit(result.failed ? 1 : 0);
  } catch (error) {
    console.error(color.red(error.message));
    process.exit(2);
  }
}
