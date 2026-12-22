#!/usr/bin/env node
// One command for the whole gate.
//
//   node scripts/verify.mjs                  everything (needs a browser)
//   node scripts/verify.mjs --no-browser     fast pass for commits and hooks
//   node scripts/verify.mjs --only=copy,links
//   node scripts/verify.mjs --json
//
// Exit codes: 0 clean, 1 findings, 2 setup problem (missing browser, bad config).

import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";
import { runCopy } from "./check-copy.mjs";
import { runLinks } from "./check-links.mjs";
import { runSecrets } from "./check-secrets.mjs";
import { runPages } from "./check-pages.mjs";
import { color, heading, line, symbol } from "./lib/ui.mjs";

const ORDER = ["copy", "links", "secrets", "pages"];

export async function verify(config, options = {}) {
  const only = options.only || ORDER;
  const withBrowser = options.browser !== false;
  const results = [];

  for (const name of ORDER) {
    if (!only.includes(name)) continue;
    if (name === "pages" && !withBrowser) continue;

    if (name === "copy") results.push(await runCopy(config));
    if (name === "links") results.push(await runLinks(config));
    if (name === "secrets") results.push(await runSecrets(config));
    if (name === "pages") results.push(await runPages(config));
  }

  return results;
}

function printResult(result) {
  const mark = result.failed ? symbol.fail : result.skipped && !result.passed ? symbol.skip : symbol.pass;
  const message = result.failed
    ? `${result.failed} finding${result.failed === 1 ? "" : "s"}`
    : result.note || "clean";
  line(mark, `${color.bold(result.name.padEnd(8))} ${message}`);
  for (const finding of result.findings.slice(0, 25)) {
    const where = finding.line ? `${finding.file}:${finding.line}` : finding.file;
    const suffix = finding.width ? ` at ${finding.width}px` : "";
    process.stdout.write(`           ${color.dim(`${where}${suffix}  ${finding.message}`)}\n`);
  }
  if (result.findings.length > 25) {
    process.stdout.write(`           ${color.dim(`${result.findings.length - 25} more`)}\n`);
  }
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
    const only = option("only") ? option("only").split(",").map((s) => s.trim()) : ORDER;
    const results = await verify(config, { only, browser: !args.includes("--no-browser") });

    if (args.includes("--json")) {
      console.log(JSON.stringify({ ok: results.every((r) => !r.failed), results }, null, 2));
    } else {
      heading(`Verify ${config.name}`);
      for (const result of results) printResult(result);
      const failed = results.reduce((sum, result) => sum + result.failed, 0);
      heading(failed ? color.red(`${failed} findings`) : color.green("All checks passed"));
    }

    process.exit(results.some((result) => result.failed) ? 1 : 0);
  } catch (error) {
    console.error(color.red(error.message));
    process.exit(2);
  }
}
