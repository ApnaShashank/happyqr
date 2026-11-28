const fs = require("fs");
const path = require("path");

const cssPath = path.join(__dirname, "..", "src", "app", "globals.css");
let css = fs.readFileSync(cssPath, "utf8");

// Parse top-level blocks so we can deduplicate single-selector rules while keeping @media and :root intact
const blocks = [];
let i = 0;
let len = css.length;

while (i < len) {
  // Skip whitespace
  if (/\s/.test(css[i])) {
    i++;
    continue;
  }
  // Comment
  if (css[i] === "/" && css[i + 1] === "*") {
    const end = css.indexOf("*/", i + 2);
    const slice = end === -1 ? css.slice(i) : css.slice(i, end + 2);
    blocks.push({ type: "comment", text: slice });
    i = end === -1 ? len : end + 2;
    continue;
  }
  // Read selector/at-rule until '{'
  const braceIdx = css.indexOf("{", i);
  if (braceIdx === -1) break;
  const header = css.slice(i, braceIdx).trim();
  let depth = 1;
  let j = braceIdx + 1;
  while (j < len && depth > 0) {
    if (css[j] === "{") depth++;
    else if (css[j] === "}") depth--;
    j++;
  }
  const fullBlock = css.slice(i, j);
  blocks.push({ type: "rule", header, text: fullBlock });
  i = j;
}

// Track last index of every top-level rule header (except @media, @keyframes, :root, etc.)
const lastIndexByHeader = new Map();
blocks.forEach((b, idx) => {
  if (b.type === "rule" && !b.header.startsWith("@") && !b.header.startsWith(":root") && !b.header.startsWith("[data-theme")) {
    lastIndexByHeader.set(b.header, idx);
  }
});

let dedupedCount = 0;
const kept = blocks.filter((b, idx) => {
  if (b.type === "rule" && lastIndexByHeader.has(b.header)) {
    if (lastIndexByHeader.get(b.header) !== idx) {
      dedupedCount++;
      return false;
    }
  }
  return true;
});

let cleaned = kept.map((b) => b.text).join("\n\n");

// Append canonical Part D rules cleanly
const partDRules = `
/* ── Part D Canonical Layout & Component Rules ── */
.navbar-nav-links {
  display: inline-flex;
  align-items: center;
  gap: 20px;
}

.navbar-nav-link {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 150ms ease;
}

.navbar-nav-link:hover {
  color: var(--text-primary);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  align-items: stretch;
}

.feature-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.feature-card:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.45);
  box-shadow: var(--shadow-card-hover);
}

.feature-action-link {
  margin-top: auto;
  padding-top: 14px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.feature-action-link:hover {
  color: var(--accent-light);
}

.steps-timeline {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: stretch;
}

.step-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.site-footer {
  position: relative;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-default);
  padding: 56px 0 32px;
  margin-top: 64px;
  width: 100%;
}

.footer-grid {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1.5fr repeat(3, 1fr);
  gap: 40px;
}

@media (max-width: 1023px) and (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }
}

@media (max-width: 639px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .site-footer {
    padding-bottom: 80px;
  }
}
`;

// Remove any prior ".site-footer {" or ".footer-grid {" or ".features-grid {" or ".feature-card {" or ".feature-action-link {" or ".step-card {" or ".steps-timeline {" at top level before appending canonical
cleaned = cleaned + "\n" + partDRules;
fs.writeFileSync(cssPath, cleaned, "utf8");
console.log(`Deduped ${dedupedCount} duplicate CSS blocks and appended canonical Part D rules.`);
