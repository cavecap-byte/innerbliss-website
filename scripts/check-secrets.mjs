#!/usr/bin/env node
// Secret scan for tracked and non-ignored untracked files. Catches the classic ways keys end up in a repo:
// pasted tokens, committed .env files, private keys and credentialed database URLs.
//
//   node scripts/check-secrets.mjs
//
// Add project-specific false positives to "allowSecrets" in site.config.json
// (array of regex strings).

import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";
import { listFiles } from "./lib/walk.mjs";
import { color, heading, line, symbol, summary } from "./lib/ui.mjs";

const exec = promisify(execFile);

const TEXT_EXT = new Set([
  ".html", ".htm", ".css", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".json", ".md", ".mdx",
  ".txt", ".xml", ".yml", ".yaml", ".toml", ".env", ".sh", ".py", ".sql", ".svg", ".map", ".ini", ".conf",
]);

const PATTERNS = [
  { name: "Anthropic key", regex: /\bsk-ant-[A-Za-z0-9_-]{20,}/g },
  { name: "OpenAI project key", regex: /\bsk-proj-[A-Za-z0-9_-]{20,}/g },
  { name: "Sanity or legacy sk key", regex: /\bsk[A-Za-z0-9]{40,}\b/g },
  { name: "GitHub token", regex: /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,})/g },
  { name: "xAI key", regex: /\bxai-[A-Za-z0-9]{20,}/g },
  { name: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: "AWS access key", regex: /\bAKIA[0-9A-Z]{16}\b/g },
  { name: "Private key block", regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
  { name: "JWT", regex: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g },
  {
    name: "credentialed database URL",
    regex: /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|amqp):\/\/[^\s"'<>@]+:[^\s"'<>@]+@/g,
  },
  {
    name: "hard-coded secret assignment",
    regex: /(?<![\w-])(?:api[_-]?key|secret|token|passwd|password)\s*[:=]\s*["'][A-Za-z0-9_\-./+]{16,}["']/gi,
  },
];

function mask(value) {
  if (value.length <= 12) return `${value.slice(0, 3)}...`;
  return `${value.slice(0, 6)}...${value.slice(-4)}`;
}

async function reviewFiles(root) {
  try {
    await fs.access(path.join(root, ".git"));
    const { stdout } = await exec("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: root, maxBuffer: 32 * 1024 * 1024 });
    return stdout.split("\0").filter(Boolean).map((file) => path.join(root, file));
  } catch {
    return listFiles(root, { ignore: [".git", "node_modules", ".next", "dist", ".kit-out", "input", "feedback", "active", "output", "archive", "logs", ".claude/settings.local.json", "site/owner-guide.html"] });
  }
}

export async function runSecrets(config, { files = null } = {}) {
  const targets = files || (await reviewFiles(config.root));
  const allow = (config.allowSecrets || []).map((pattern) => new RegExp(pattern));
  const findings = [];
  let scanned = 0;

  for (const file of targets) {
    if (!TEXT_EXT.has(path.extname(file).toLowerCase()) && !file.endsWith(".env")) continue;
    let text;
    try {
      const stat = await fs.stat(file);
      if (stat.size > 2 * 1024 * 1024) continue;
      text = await fs.readFile(file, "utf8");
    } catch {
      continue;
    }
    scanned += 1;

    const rel = path.relative(config.root, file);
    if (/(^|\/)\.env(\.|$)/.test(rel) && !rel.endsWith(".example")) {
      findings.push({ file: rel, line: 1, message: "environment file is visible to Git, move the values to the host's env settings" });
    }

    for (const { name, regex } of PATTERNS) {
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const value = match[0];
        if (allow.some((rule) => rule.test(value))) continue;
        const line = text.slice(0, match.index).split("\n").length;
        findings.push({ file: rel, line, message: `${name}: ${mask(value)}` });
        if (match.index === regex.lastIndex) regex.lastIndex += 1;
      }
    }
  }

  return {
    name: "secrets",
    passed: findings.length ? 0 : scanned,
    failed: findings.length,
    skipped: 0,
    findings,
    note: `${scanned} text files scanned`,
  };
}

function print(result) {
  heading("Secrets");
  for (const item of result.findings) {
    line(symbol.fail, `${color.bold(item.file)}:${item.line}  ${item.message}`);
  }
  if (!result.findings.length) line(symbol.pass, result.note);
  else line(symbol.warn, "rotate anything that was ever committed, removing it is not enough");
  summary({ passed: result.passed, failed: result.failed, skipped: 0 });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  try {
    const config = await loadConfig(process.cwd());
    const result = await runSecrets(config);
    print(result);
    process.exit(result.failed ? 1 : 0);
  } catch (error) {
    console.error(color.red(error.message));
    process.exit(2);
  }
}
