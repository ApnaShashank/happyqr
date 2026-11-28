const fs = require("fs");
const path = require("path");

const cssPath = path.join(__dirname, "..", "src", "app", "globals.css");
let css = fs.readFileSync(cssPath, "utf8");
const before = css.split(/\r?\n/).length;

// Remove unused legacy .frame-tile::before gradient overlay and unused .step-number / .step-connector
css = css.replace(/\.frame-tile::before\s*\{[^}]*\}/g, "");
css = css.replace(/\.frame-tile:hover::before\s*\{[^}]*\}/g, "");
css = css.replace(/\.step-number\s*\{[^}]*\}/g, "");
css = css.replace(/\.step-connector\s*\{[^}]*\}/g, "");

// Remove redundant CSS comments (/* ... */) except section markers, and collapse blank lines
css = css.replace(/\/\*[\s\S]*?\*\//g, "");
const lines = css
  .split(/\r?\n/)
  .map((l) => l.trimEnd())
  .filter((l, idx, arr) => l.trim() !== "" || (idx > 0 && arr[idx - 1].trim() !== ""));

const out = lines.join("\n") + "\n";
fs.writeFileSync(cssPath, out, "utf8");
const after = out.split("\n").length;
console.log(`globals.css trimmed: ${before} -> ${after} lines (saved ${before - after} lines)`);
