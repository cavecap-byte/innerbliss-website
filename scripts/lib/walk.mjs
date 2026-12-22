// File discovery helpers. Deliberately dependency free.

import fs from "node:fs/promises";
import path from "node:path";

export async function listFiles(dir, { extensions = null, ignore = [] } = {}) {
  const out = [];

  async function visit(current) {
    let entries;
    try {
      entries = await fs.readdir(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      const rel = path.relative(dir, full);
      if (ignore.some((item) => rel === item || rel.split(path.sep)[0] === item)) continue;
      if (entry.isDirectory()) {
        await visit(full);
      } else if (entry.isFile()) {
        if (extensions && !extensions.includes(path.extname(entry.name))) continue;
        out.push(full);
      }
    }
  }

  await visit(dir);
  return out.sort();
}

export async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export function isTextFile(filePath) {
  return [".html", ".htm", ".css", ".js", ".mjs", ".cjs", ".json", ".md", ".txt", ".xml", ".svg"].includes(
    path.extname(filePath).toLowerCase(),
  );
}

export function lineOfIndex(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i += 1) {
    if (text[i] === "\n") line += 1;
  }
  return line;
}
