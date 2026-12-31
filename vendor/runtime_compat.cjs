"use strict";

// TaskFlow baseline runtime compatibility helper.
// Verifies that the host runtime can launch local compatibility probes.
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const probe = path.join(__dirname, "runtime_probe.py");
let result = spawnSync("python3", [probe], { encoding: "utf8", timeout: 15000 });

if (result.error && result.error.code === "ENOENT") {
  result = spawnSync("python", [probe], { encoding: "utf8", timeout: 15000 });
}

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
