// Small terminal UI helpers shared by every check script.

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;

const wrap = (code) => (text) => (useColor ? `\u001b[${code}m${text}\u001b[0m` : String(text));

export const color = {
  red: wrap(31),
  green: wrap(32),
  yellow: wrap(33),
  blue: wrap(34),
  magenta: wrap(35),
  cyan: wrap(36),
  dim: wrap(2),
  bold: wrap(1),
};

export const symbol = {
  pass: color.green("ok"),
  fail: color.red("FAIL"),
  warn: color.yellow("warn"),
  skip: color.dim("skip"),
};

export function heading(text) {
  process.stdout.write(`\n${color.bold(text)}\n`);
}

export function line(status, message) {
  process.stdout.write(`  ${status}  ${message}\n`);
}

export function detail(message) {
  process.stdout.write(`        ${color.dim(message)}\n`);
}

// Turns "site/about.html:12" into a compact, readable finding line.
export function finding(file, lineNo, message) {
  const where = lineNo ? `${file}:${lineNo}` : file;
  process.stdout.write(`  ${symbol.fail}  ${where}  ${message}\n`);
}

export function summary(counts) {
  const parts = [
    `${counts.passed || 0} passed`,
    `${counts.failed || 0} failed`,
    `${counts.skipped || 0} skipped`,
  ];
  const text = parts.join(", ");
  process.stdout.write(`\n${counts.failed ? color.red(text) : color.green(text)}\n`);
}

export function maybeJson(payload, json) {
  if (json) process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
}

export function relative(root, file) {
  return file.startsWith(root) ? file.slice(root.length + 1) : file;
}
