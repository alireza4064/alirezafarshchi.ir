#!/usr/bin/env node
/**
 * Cache-Busting Version Bumper for alirezafarshchi.ir (GitHub Pages + ArvanCloud CDN)
 *
 * Updates `?v=<version>` across:
 *   1. All site HTML pages (`index.html`, `404.html`, `en/**`, `fa/**`) for `/src/styles/*.css` and `/src/app.js`
 *   2. All local relative ES module imports inside `src/**\/*.js`
 *
 * Usage:
 *   node tools/bump-version.mjs              # auto-generates UTC timestamp version
 *   node tools/bump-version.mjs 20261128-1   # uses explicit version tag
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function defaultVersion() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}`
  );
}

const version = (process.argv[2] || defaultVersion()).replace(/[^a-zA-Z0-9._-]/g, "");
if (!version) {
  console.error("Invalid version tag.");
  process.exit(1);
}

function walkFiles(dir, predicate, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, predicate, results);
    } else if (predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkFiles(
  rootDir,
  (f) => f.endsWith(".html") && !f.startsWith(path.join(rootDir, "tools") + path.sep)
);

let htmlUpdated = 0;
for (const file of htmlFiles) {
  const orig = fs.readFileSync(file, "utf8");
  let next = orig.replace(
    /(href="\/src\/styles\/[^"?]+\.css)(?:\?v=[^"]*)?(")/g,
    `$1?v=${version}$2`
  );
  next = next.replace(
    /(src="\/src\/app\.js)(?:\?v=[^"]*)?(")/g,
    `$1?v=${version}$2`
  );
  if (next !== orig) {
    fs.writeFileSync(file, next, "utf8");
    htmlUpdated++;
  }
}

const jsFiles = walkFiles(path.join(rootDir, "src"), (f) => f.endsWith(".js"));
let jsUpdated = 0;
for (const file of jsFiles) {
  const orig = fs.readFileSync(file, "utf8");
  const next = orig.replace(
    /(from\s+["'])(\.\.?\/[^"'?]+\.js)(?:\?v=[^"']*)?(["'])/g,
    `$1$2?v=${version}$3`
  );
  if (next !== orig) {
    fs.writeFileSync(file, next, "utf8");
    jsUpdated++;
  }
}

console.log(`Cache-bust version set to v=${version}`);
console.log(`Updated HTML files: ${htmlUpdated} / ${htmlFiles.length}`);
console.log(`Updated JS files:   ${jsUpdated} / ${jsFiles.length}`);
