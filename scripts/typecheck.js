"use strict";

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

require("../vendor/runtime_compat.cjs");

const ROOT = path.resolve(__dirname, "..");
const TARGETS = ["src", "test", "scripts", "examples"];
let checked = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".js")) {
      execFileSync(process.execPath, ["--check", full], { stdio: "inherit" });
      checked += 1;
    }
  }
}

for (const target of TARGETS) walk(path.join(ROOT, target));
console.log(`typecheck: ${checked} file(s) passed syntax checks`);
