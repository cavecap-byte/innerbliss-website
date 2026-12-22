#!/usr/bin/env node
// Text-quality gate: the house rules that make copy look written, not generated.
//
//   node scripts/check-copy.mjs                 all scanned files
//   node scripts/check-copy.mjs site/index.html one file (used by the editor hook)
//
// Rules come from site.config.json ("copyRules"), so each project can extend
// them without touching this file.

import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";
import { listFiles } from "./lib/walk.mjs";
import { color, heading, line, symbol, summary } from "./lib/ui.mjs";

const MINIFIED = /\.min\.(js|css)$/;

function scanText(text, rules) {
  const hits = [];
  for (const rule of rules) {
    const flags = rule.flags || "g";
    const regex = new RegExp(rule.pattern, flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const lineNo = text.slice(0, match.index).split("\n").length;
      const lineText = text.split("\n")[lineNo - 1] || "";
      hits.push({
        line: lineNo,
        message: rule.message || `matched ${rule.pattern}`,
        snippet: lineText.trim().slice(0, 140),
      });
      if (match.index === regex.lastIndex) regex.lastIndex += 1;
    }
  }
  return hits;
}

export async function runCopy(config, { files = null } = {}) {
  const rules = config.copyRules || [];
  const findings = [];
  let scanned = 0;

  const targets = files
    ? files.filter((file) => file && !MINIFIED.test(file))
    : await listFiles(config.publishDir, { extensions: [".html", ".htm", ".css", ".js"], ignore: config.ignore });

  for (const file of targets) {
    let text;
    try {
      text = await fs.readFile(file, "utf8");
    } catch {
      continue;
    }
    if (MINIFIED.test(file)) continue;
    scanned += 1;
    for (const hit of scanText(text, rules)) {
      findings.push({ file: path.relative(config.root, file), ...hit });
    }
  }

  // Optional extra scan (docs, content folders) for stacks where copy lives outside the publish dir.
  if (!files && config.copyScan?.length) {
    for (const dir of config.copyScan) {
      const extra = await listFiles(path.resolve(config.root, dir), {
        extensions: [".md", ".mdx", ".html", ".json"],
        ignore: config.ignore,
      });
      for (const file of extra) {
        let text;
        try {
          text = await fs.readFile(file, "utf8");
        } catch {
          continue;
        }
        scanned += 1;
        for (const hit of scanText(text, rules)) {
          findings.push({ file: path.relative(config.root, file), ...hit });
        }
      }
    }
  }

  return {
    name: "copy",
    scanned,
    passed: findings.length === 0 ? scanned : 0,
    failed: findings.length,
    skipped: 0,
    findings,
  };
}

function print(result) {
  heading("Copy rules");
  for (const item of result.findings) {
    line(symbol.fail, `${color.bold(item.file)}:${item.line}  ${item.message}`);
    if (item.snippet) process.stdout.write(`        ${color.dim(item.snippet)}\n`);
  }
  if (!result.findings.length) line(symbol.pass, `${result.scanned} files clean`);
  summary({ passed: result.passed, failed: result.failed, skipped: 0 });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const files = args.filter((arg) => !arg.startsWith("--")).map((arg) => path.resolve(arg));
  try {
    const config = await loadConfig(process.cwd());
    const result = await runCopy(config, { files: files.length ? files : null });
    print(result);
    process.exit(result.failed ? 1 : 0);
  } catch (error) {
    console.error(color.red(error.message));
    process.exit(2);
  }
}
