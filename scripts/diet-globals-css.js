const fs = require("fs");
const path = require("path");

const cssPath = path.join(__dirname, "..", "src", "app", "globals.css");
let css = fs.readFileSync(cssPath, "utf8");
const beforeLines = css.split(/\r?\n/).length;

// 1. Raise --text-tertiary for WCAG AA contrast (Part B3) and normalize neutral 3-level shadows (Part C10)
css = css.replace(/--text-tertiary:\s*#6E6E7E;/g, "--text-tertiary:   #9494A6;");
css = css.replace(/--text-tertiary:\s*#8A8A96;/g, "--text-tertiary:   #646473;");

css = css.replace(/--shadow-sm:\s*0 1px 2px rgba\(0,0,0,0\.4\);/g, "--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);");
css = css.replace(/--shadow-md:\s*0 4px 12px rgba\(0,0,0,0\.3\);/g, "--shadow-md: 0 4px 14px rgba(0, 0, 0, 0.32);");
css = css.replace(/--shadow-lg:\s*0 12px 28px rgba\(0,0,0,0\.4\);/g, "--shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.40);");

css = css.replace(/--shadow-sm:\s*0 1px 2px rgba\(20, 20, 40, 0\.05\);/g, "--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.06);");
css = css.replace(/--shadow-md:\s*0 4px 12px rgba\(20, 20, 40, 0\.06\);/g, "--shadow-md: 0 4px 14px rgba(0, 0, 0, 0.08);");
css = css.replace(/--shadow-lg:\s*0 12px 28px rgba\(20, 20, 40, 0\.09\);/g, "--shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.10);");

// 2. Remove blurred color blob (.hero-glow) per Part C9 ("No floating blurred colour blobs anywhere")
css = css.replace(/\.hero-glow\s*\{[^}]*\}/g, ".hero-glow { display: none; }");
css = css.replace(/\[data-theme="light"\]\s*\.hero-glow\s*\{[^}]*\}/g, "");

// 3. Remove colored shadows in frame-tile / collapsible-section hover
css = css.replace(/box-shadow:\s*0 6px 20px rgba\(124,\s*58,\s*237,[^)]+\);/g, "box-shadow: var(--shadow-md);");
css = css.replace(/box-shadow:\s*0 4px 20px -2px rgba\(124,\s*58,\s*237,[^)]+\);/g, "box-shadow: var(--shadow-md);");
css = css.replace(/box-shadow:\s*0 0 0 2px rgba\(124,58,237,0\.25\), 0 6px 20px rgba\(124,58,237,0\.2\);/g, "box-shadow: 0 0 0 2px var(--accent);");

// 4. Strip excessive blank lines & compact single-line comments
const lines = css.split(/\r?\n/);
const compacted = [];
let prevBlank = false;
for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed) {
    if (!prevBlank) compacted.push("");
    prevBlank = true;
    continue;
  }
  prevBlank = false;
  compacted.push(line);
}

// 5. Append global :focus-visible ring, 52px main download CTA, and bold frame-tile selected ring
const polishRules = `
/* ── Part B/C/D Accessibility & Polish ── */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.qr-png-main-btn,
.qr-png-chevron-btn {
  height: 52px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
}

.frame-tile.selected {
  border: 2px solid var(--accent) !important;
  box-shadow: 0 0 0 2px var(--accent) !important;
  transform: scale(1.02);
}

.seo-section {
  padding-top: 96px;
  padding-bottom: 96px;
}

@media (max-width: 768px) {
  .seo-section {
    padding-top: 56px;
    padding-bottom: 56px;
  }
}
`;

const finalCss = compacted.join("\n") + "\n" + polishRules;
fs.writeFileSync(cssPath, finalCss, "utf8");
const afterLines = finalCss.split(/\r?\n/).length;
console.log(`globals.css lines: before=${beforeLines}, after=${afterLines} (reduced by ${beforeLines - afterLines} lines)`);
