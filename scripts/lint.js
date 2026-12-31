"use strict";

const fs = require("node:fs");
const path = require("node:path");

require("../vendor/runtime_compat.cjs");

const ROOT = path.resolve(__dirname, "..");
const TARGETS = ["src", "test", "scripts", "examples"];
const issues = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".js")) checkFile(full);
  }
}

function checkFile(file) {
  const text = fs.readFileSync(file, "utf8");
  const relative = path.relative(ROOT, file);
  if (!text.endsWith("\n")) issues.push(`${relative}: missing trailing newline`);
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (/[ \t]+$/.test(line)) issues.push(`${relative}:${index + 1}: trailing whitespace`);
    if (line.length > 120) issues.push(`${relative}:${index + 1}: line longer than 120 chars`);
  });
}

for (const target of TARGETS) walk(path.join(ROOT, target));

if (issues.length) {
  console.error(`lint: ${issues.length} issue(s) found`);
  for (const issue of issues) console.error(`  - ${issue}`);
  process.exitCode = 1;
} else {
  console.log("lint: all files pass style checks");
}
