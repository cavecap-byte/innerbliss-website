#!/usr/bin/env node
// Static link and asset audit. No browser, no network: every local href, src,
// srcset and anchor is resolved against the publish folder.
//
//   node scripts/check-links.mjs

import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";
import { listFiles, exists } from "./lib/walk.mjs";
import { color, heading, line, symbol, summary } from "./lib/ui.mjs";

const SKIP = /^(#|mailto:|tel:|sms:|javascript:|data:|blob:|https?:|\/\/)/i;
const ATTRS = /\b(href|src|poster|action)\s*=\s*("([^"]*)"|'([^']*)')/gi;
const SRCSET = /\bsrcset\s*=\s*("([^"]*)"|'([^']*)')/gi;
const IDS = /\b(?:id|name)\s*=\s*["']([^"']+)["']/g;

// Markup built inside <script>/<style> is not a link. Mask it, keeping newlines
// so reported line numbers still point at the right place.
function maskCode(text) {
  return text
    .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, open, body, close) => open + body.replace(/[^\n]/g, " ") + close)
    .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, open, body, close) => open + body.replace(/[^\n]/g, " ") + close);
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&#38;/g, "&")
    .replace(/&quot;/g, '"');
}

function stripQuery(value) {
  return value.split("?")[0];
}

async function anchorsOf(file, cache) {
  if (cache.has(file)) return cache.get(file);
  let text = "";
  try {
    text = await fs.readFile(file, "utf8");
  } catch {
    /* missing file is reported by the caller */
  }
  const ids = new Set();
  let match;
  IDS.lastIndex = 0;
  while ((match = IDS.exec(text)) !== null) ids.add(match[1]);
  // Pages that render ids from data (id="${s.slug}") cannot be verified statically.
  const dynamic = /\bid\s*=\s*["'`]\$\{/.test(text);
  const entry = { ids, dynamic };
  cache.set(file, entry);
  return entry;
}

async function resolveTarget(config, fromFile, rawUrl) {
  const url = decode(rawUrl.trim());
  const hash = url.includes("#") ? url.slice(url.indexOf("#") + 1) : "";
  const pathname = stripQuery(url).split("#")[0];
  if (!pathname) return { kind: "anchor", file: fromFile, hash };

  let base = pathname.startsWith("/")
    ? path.join(config.publishDir, pathname)
    : path.resolve(path.dirname(fromFile), pathname);

  const candidates = [base];
  if (pathname.endsWith("/")) candidates.unshift(path.join(base, "index.html"));
  if (!path.extname(base)) {
    candidates.push(`${base}.html`, path.join(base, "index.html"));
  }

  for (const candidate of candidates) {
    if (await exists(candidate)) {
      const stat = await fs.stat(candidate);
      if (stat.isFile()) return { kind: "file", file: candidate, hash };
    }
  }
  return { kind: "missing", target: pathname, candidates };
}

export async function runLinks(config) {
  if (config.kind !== "static") {
    return {
      name: "links",
      passed: 0,
      failed: 0,
      skipped: 1,
      findings: [],
      note: "static only: run a dev server and add a link crawler for this stack",
    };
  }

  const files = await listFiles(config.publishDir, { extensions: [".html", ".htm"], ignore: config.ignore });
  const findings = [];
  const anchorCache = new Map();
  let checked = 0;
  let unverified = 0;

  for (const file of files) {
    let raw;
    try {
      raw = await fs.readFile(file, "utf8");
    } catch {
      continue;
    }
    const text = maskCode(raw);

    const rel = path.relative(config.root, file);
    const lineAt = (index) => text.slice(0, index).split("\n").length;

    const urls = [];
    let match;
    ATTRS.lastIndex = 0;
    while ((match = ATTRS.exec(text)) !== null) {
      const value = match[3] ?? match[4] ?? "";
      if (!value || value.includes("${") || SKIP.test(value.trim())) continue;
      urls.push({ value, index: match.index });
    }
    SRCSET.lastIndex = 0;
    while ((match = SRCSET.exec(text)) !== null) {
      const value = match[2] ?? match[3] ?? "";
      for (const part of value.split(",")) {
        const candidate = part.trim().split(/\s+/)[0];
        if (candidate && !candidate.includes("${") && !SKIP.test(candidate)) urls.push({ value: candidate, index: match.index });
      }
    }

    for (const { value, index } of urls) {
      checked += 1;
      const resolved = await resolveTarget(config, file, value);
      if (resolved.kind === "missing") {
        findings.push({ file: rel, line: lineAt(index), message: `missing target: ${resolved.target}` });
        continue;
      }
      if (!resolved.hash) continue;
      const anchors = await anchorsOf(resolved.file, anchorCache);
      if (anchors.dynamic && !anchors.ids.has(resolved.hash)) {
        unverified += 1;
        continue;
      }
      if (!anchors.ids.has(resolved.hash)) {
        findings.push({
          file: rel,
          line: lineAt(index),
          message: `missing anchor "#${resolved.hash}" in ${path.relative(config.root, resolved.file)}`,
        });
      }
    }
  }

  return {
    name: "links",
    passed: findings.length ? Math.max(0, files.length - new Set(findings.map((f) => f.file)).size) : files.length,
    failed: findings.length,
    skipped: 0,
    findings,
    note: `${checked} local references in ${files.length} pages${unverified ? `, ${unverified} anchors rendered at runtime` : ""}`,
    meta: { references: checked, pages: files.length },
  };
}

function print(result) {
  heading("Links and assets");
  for (const item of result.findings.slice(0, 60)) {
    line(symbol.fail, `${color.bold(item.file)}:${item.line}  ${item.message}`);
  }
  if (result.findings.length > 60) line(symbol.warn, `${result.findings.length - 60} more`);
  if (!result.findings.length) line(symbol.pass, result.note);
  summary({ passed: result.passed, failed: result.failed, skipped: result.skipped });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  try {
    const config = await loadConfig(process.cwd());
    const result = await runLinks(config);
    print(result);
    process.exit(result.failed ? 1 : 0);
  } catch (error) {
    console.error(color.red(error.message));
    process.exit(2);
  }
}
