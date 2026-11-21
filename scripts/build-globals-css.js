const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '..', 'src', 'app', 'globals.css');
let css = fs.readFileSync(cssPath, 'utf8');

// 1. Replace the root & theme tokens at the top of globals.css
const newTokens = `*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  /* ── Dark Theme (Default) ────────────────────────────── */
  --bg-primary:      #0B0B12;   /* page — deep indigo-black, NOT pure black */
  --bg-secondary:    #10101A;   /* section bands, footer */
  --bg-card:         #16161F;   /* cards — one clear step above the page */
  --bg-card-hover:   #1C1C28;
  --bg-input:        #12121B;
  --bg-elevated:     #20202E;   /* dropdowns, modals, sticky preview */
  --bg-navbar:       rgba(11, 11, 18, 0.88);

  --border-subtle:   #23232F;
  --border-default:  #2E2E3D;
  --border-strong:   #3D3D52;

  --text-primary:    #F4F4F6;
  --text-secondary:  #A6A6B3;
  --text-tertiary:   #6E6E7E;
  --text-placeholder:#525262;
  --text-muted:      #A6A6B3;

  --accent:          #8B5CF6;   /* the one brand violet */
  --accent-strong:   #7C3AED;   /* button backgrounds */
  --accent-light:    #A78BFA;   /* hover, highlights on dark */
  --accent-tint:     rgba(139, 92, 246, 0.12); /* icon chips, selected states */

  /* Backward compatibility aliases */
  --accent-blue:       var(--accent);
  --accent-blue-muted: var(--accent-tint);
  --accent-purple:     var(--accent);
  --accent-purple-muted: var(--accent-tint);
  --primary-main:      var(--accent);
  --primary-light:     var(--accent-light);
  --primary-dark:      var(--accent-strong);

  /* Semantic only states (success / Pro-warning / error) */
  --success:         #34D399;
  --warning:         #FBBF24;
  --error:           #F87171;
  --accent-green:    var(--success);
  --accent-green-muted: rgba(52, 211, 153, 0.12);
  --accent-amber:    var(--warning);
  --accent-amber-muted: rgba(251, 191, 36, 0.12);
  --accent-red:      var(--error);

  /* Card elevation: dark */
  --card-shadow:     0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.25);
  --card-shadow-hover: 0 4px 12px rgba(0,0,0,0.5), 0 16px 36px rgba(0,0,0,0.35);

  --shadow-sm:       0 1px 2px rgba(0,0,0,0.4);
  --shadow-md:       0 4px 12px rgba(0,0,0,0.3);
  --shadow-lg:       0 12px 28px rgba(0,0,0,0.4);
  --shadow-focus:    0 0 0 3px rgba(139, 92, 246, 0.35);

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;

  --transition: 0.18s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  --font-sans: var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: var(--font-mono), 'JetBrains Mono', 'Fira Code', monospace;
}

[data-theme="light"] {
  /* ── Light Theme ────────────────────────────────────────── */
  --bg-primary:      #F7F7FA;   /* faintly violet-tinted off-white, NOT stark white */
  --bg-secondary:    #EFEFF4;
  --bg-card:         #FFFFFF;
  --bg-card-hover:   #FFFFFF;
  --bg-input:        #FFFFFF;
  --bg-elevated:     #FFFFFF;
  --bg-navbar:       rgba(247, 247, 250, 0.88);

  --border-subtle:   #E6E6EE;
  --border-default:  #D9D9E4;
  --border-strong:   #B9B9CC;

  --text-primary:    #14141C;
  --text-secondary:  #55555F;
  --text-tertiary:   #8A8A96;
  --text-placeholder:#9A9AA6;
  --text-muted:      #55555F;

  --accent:          #7C3AED;
  --accent-strong:   #6D28D9;
  --accent-light:    #8B5CF6;
  --accent-tint:     rgba(124, 58, 237, 0.08);

  --accent-blue:       var(--accent);
  --accent-blue-muted: var(--accent-tint);
  --accent-purple:     var(--accent);
  --accent-purple-muted: var(--accent-tint);
  --primary-main:      var(--accent);
  --primary-light:     var(--accent-light);
  --primary-dark:      var(--accent-strong);

  /* Semantic only */
  --success:         #059669;
  --warning:         #D97706;
  --error:           #DC2626;
  --accent-green:    var(--success);
  --accent-green-muted: rgba(5, 150, 105, 0.08);
  --accent-amber:    var(--warning);
  --accent-amber-muted: rgba(217, 119, 6, 0.08);
  --accent-red:      var(--error);

  /* Card elevation: light */
  --card-shadow:     0 1px 2px rgba(20, 20, 40, 0.05), 0 12px 32px rgba(20, 20, 40, 0.07);
  --card-shadow-hover: 0 4px 12px rgba(20, 20, 40, 0.08), 0 18px 40px rgba(20, 20, 40, 0.12);

  --shadow-sm:       0 1px 2px rgba(20, 20, 40, 0.05);
  --shadow-md:       0 4px 12px rgba(20, 20, 40, 0.06);
  --shadow-lg:       0 12px 28px rgba(20, 20, 40, 0.09);
  --shadow-focus:    0 0 0 3px rgba(124, 58, 237, 0.25);
}`;

// Replace lines 1 to 95 in globals.css
const oldTokensEnd = css.indexOf('html, body {');
if (oldTokensEnd !== -1) {
  css = newTokens + '\n\n' + css.slice(oldTokensEnd);
}

// 2. Append the comprehensive modern rules to globals.css
const modernStyles = `

/* ═══════════════════════════════════════════════════════════════
   HAPPYQR DESIGN SYSTEM — ELEVATION, MODULE FIELD & REFINED COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

/* ── Typography & Rhythm ── */
h1, h2, h3, h4, h5, h6 {
  letter-spacing: -0.02em;
  font-weight: 700;
}

/* ── Floating Pill Navbar ── */
.navbar {
  position: sticky;
  top: 14px;
  z-index: 100;
  background: var(--bg-navbar);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border-default);
  border-radius: 9999px;
  padding: 0 20px;
  height: 56px;
  width: 92%;
  max-width: 1160px;
  margin: 12px auto 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--transition), box-shadow var(--transition), background var(--transition);
}

.navbar.scrolled {
  border-color: var(--border-strong);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

.navbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  cursor: pointer;
}

.navbar-logo-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.navbar-wordmark {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  line-height: 1;
}

.navbar-wordmark-accent {
  color: var(--accent);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  border: 1px solid var(--border-default);
  background: var(--bg-card);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition);
}

.theme-toggle:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.theme-toggle:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}

/* Disciplined PRO Chip */
.pro-chip {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 9999px;
  background: var(--accent-tint);
  color: var(--accent);
  border: 1px solid rgba(139, 92, 246, 0.25);
  line-height: 1;
}

/* User avatar button */
.user-menu-avatar-btn {
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition);
}

.user-menu-avatar-btn:hover {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-tint);
}

/* ── Hero & Module Field Device ── */
.hero {
  position: relative;
  text-align: center;
  padding: 80px 0 32px;
  overflow: visible;
}

.hero-module-field {
  position: absolute;
  inset: -40px -100px -20px;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'%3E%3Crect x='6' y='6' width='16' height='16' rx='4' fill='none' stroke='%2323232F' stroke-width='1.2'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-position: center top;
  -webkit-mask-image: radial-gradient(ellipse 65% 55% at 50% 45%, black 20%, transparent 80%);
  mask-image: radial-gradient(ellipse 65% 55% at 50% 45%, black 20%, transparent 80%);
  opacity: 0.7;
  z-index: 0;
}

[data-theme="light"] .hero-module-field {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'%3E%3Crect x='6' y='6' width='16' height='16' rx='4' fill='none' stroke='%23E6E6EE' stroke-width='1.2'/%3E%3C/svg%3E");
  opacity: 0.85;
}

.hero-glow {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 560px;
  height: 280px;
  background: radial-gradient(ellipse at center, rgba(139, 92, 246, 0.09) 0%, rgba(139, 92, 246, 0) 70%);
  pointer-events: none;
  z-index: 0;
}

[data-theme="light"] .hero-glow {
  background: radial-gradient(ellipse at center, rgba(124, 58, 237, 0.06) 0%, rgba(124, 58, 237, 0) 70%);
}

.hero-eyebrow {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: var(--accent-tint);
  border: 1px solid rgba(139, 92, 246, 0.22);
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 20px;
}

.hero-title {
  position: relative;
  z-index: 1;
  font-size: clamp(34px, 5.5vw, 54px);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.hero-title .highlight {
  color: var(--accent) !important;
  background: none !important;
  -webkit-text-fill-color: var(--accent) !important;
}

.hero-subtitle {
  position: relative;
  z-index: 1;
  font-size: 16px;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 540px;
  margin: 0 auto 28px; /* max 32px dead gap */
}

/* ── Mode Tabs Switcher ── */
.tab-switcher {
  position: relative;
  z-index: 1;
  display: inline-flex;
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 9999px;
  padding: 5px;
  margin-bottom: 32px;
  gap: 4px;
  box-shadow: var(--shadow-sm);
}

.tab-btn {
  padding: 9px 20px;
  border-radius: 9999px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all var(--transition);
  color: var(--text-secondary);
  background: transparent;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
  outline: none;
}

.tab-btn:hover:not(.active) {
  color: var(--text-primary);
  background: var(--bg-card-hover);
}

.tab-btn.active {
  background: var(--accent-strong) !important;
  color: #FFFFFF !important;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.35);
}

/* ── Card Elevation (Sections 2 & 4) ── */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
}

/* ── Global Buttons ── */
.btn {
  border-radius: 12px;
  font-weight: 600;
  transition: all var(--transition);
}

.btn-primary {
  background: var(--accent-strong);
  color: #FFFFFF;
  border: none;
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.3);
}

.btn-secondary {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  color: var(--text-primary);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--bg-card-hover);
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.btn-ghost {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--bg-card);
  color: var(--text-primary);
  border-color: var(--border-subtle);
}

.btn:focus-visible,
.tab-btn:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}

/* ── Step Headers & Collapsible Panels (Studio) ── */
.collapsible-section {
  border: 1px solid var(--border-default);
  border-radius: 16px;
  background: var(--bg-card);
  margin-bottom: 12px;
  box-shadow: var(--shadow-sm);
  transition: border-color var(--transition), background var(--transition), box-shadow var(--transition);
  overflow: hidden;
}

.collapsible-section.is-open {
  border-color: rgba(139, 92, 246, 0.5) !important;
  background: rgba(139, 92, 246, 0.04) !important;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.15);
}

[data-theme="light"] .collapsible-section.is-open {
  border-color: rgba(124, 58, 237, 0.5) !important;
  background: rgba(124, 58, 237, 0.03) !important;
}

.collapsible-trigger {
  padding: 16px 20px;
}

.collapsible-trigger.expanded {
  background: transparent !important;
  border-bottom: 1px solid var(--border-subtle);
}

/* Numbered chip in step header */
.section-icon-badge {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--accent-tint) !important;
  border: 1px solid rgba(139, 92, 246, 0.25) !important;
  color: var(--accent) !important;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-icon-badge .badge-number {
  background: var(--accent) !important;
  color: #FFFFFF !important;
  border: 1.5px solid var(--bg-card) !important;
  font-weight: 800;
  font-size: 10px;
}

.section-status-chip {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-tertiary);
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 20px;
}

.collapsible-section.is-open .section-status-chip {
  background: var(--accent-tint) !important;
  color: var(--accent) !important;
  border-color: rgba(139, 92, 246, 0.25) !important;
}

/* ── Format Switcher Grid (Step 1) ── */
.format-switcher-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 8px;
}

.format-switcher-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 48px;
  padding: 8px 6px;
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition);
  max-width: 100%;
}

.format-switcher-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.format-switcher-btn.active {
  background: var(--accent-tint) !important;
  border-color: var(--accent) !important;
  color: var(--accent) !important;
  box-shadow: 0 0 0 1px var(--accent);
}

.format-switcher-btn.active .format-switcher-icon {
  color: var(--accent);
}

/* ── Shape & Corner Tile Pickers (Step 2) ── */
.shape-tile {
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  min-height: 68px;
  transition: all var(--transition);
}

.shape-tile:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-strong);
  transform: translateY(-2px);
}

.shape-tile.selected {
  background: var(--accent-tint) !important;
  border-color: var(--accent) !important;
  color: var(--accent) !important;
  box-shadow: 0 0 0 1px var(--accent);
}

/* ── Color Swatches & Presets (Step 3) ── */
.color-picker-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 6px 10px;
}

.color-swatch-input {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

.color-hex-input {
  border: none !important;
  background: transparent !important;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-primary);
  outline: none;
}

.color-presets-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.color-preset-swatch {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid var(--border-subtle);
  transition: transform var(--transition), border-color var(--transition);
}

.color-preset-swatch:hover {
  transform: scale(1.12);
  border-color: var(--accent);
}

.color-preset-swatch.active-swatch {
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 2px var(--bg-card), 0 0 0 4px var(--accent);
}

/* ── Preview (Right) Panel ── */
.preview-sticky-wrapper {
  position: sticky;
  top: 84px;
  z-index: 20;
}

.qr-canvas-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 24px;
  min-height: 300px;
  overflow: hidden;
}

.qr-preview-module-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect x='3' y='3' width='12' height='12' rx='3' fill='none' stroke='%2323232F' stroke-width='1'/%3E%3C/svg%3E");
  opacity: 0.45;
  z-index: 1;
}

[data-theme="light"] .qr-preview-module-backdrop {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect x='3' y='3' width='12' height='12' rx='3' fill='none' stroke='%23E6E6EE' stroke-width='1'/%3E%3C/svg%3E");
}

/* Quiet-zone card: QR must always sit on white to scan */
.qr-quiet-zone-card {
  position: relative;
  z-index: 2;
  background: #FFFFFF !important;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
}

.qr-quiet-zone-card canvas {
  border-radius: 8px;
  max-width: 100% !important;
  height: auto !important;
  display: block;
}

/* Pro Tips Card */
.pro-tips-card {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--accent-tint);
  border: 1px solid rgba(139, 92, 246, 0.2);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pro-tips-header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pro-tips-icon {
  color: var(--accent);
}

.pro-tips-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent);
}

.pro-tips-body {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0;
}

/* Mobile Sticky Download Bar */
.mobile-sticky-preview-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 90;
  background: var(--bg-navbar);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid var(--border-default);
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 -4px 18px rgba(0, 0, 0, 0.25);
}

.mobile-sticky-thumb {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  background: #FFFFFF;
  border: 1px solid var(--border-default);
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.mobile-sticky-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.mobile-sticky-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mobile-sticky-sub {
  font-size: 11px;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
}

.mobile-sticky-dl-btn {
  height: 38px;
  padding: 0 16px;
  font-size: 13px;
  flex-shrink: 0;
}

/* ── Feature Cards (Section 4) ── */
.seo-section {
  padding: 96px 0 48px;
  border-top: 1px solid var(--border-subtle);
  text-align: center;
}

.seo-section-alt {
  background: var(--bg-secondary);
  border-radius: 24px;
  padding: 72px 48px;
  margin: 0;
  border-top: none;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  text-align: left;
}

.feature-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 28px;
  box-shadow: var(--card-shadow);
  transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
  position: relative;
  display: flex;
  flex-direction: column;
}

.feature-card:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.45);
  box-shadow: var(--card-shadow-hover);
}

[data-theme="light"] .feature-card:hover {
  border-color: rgba(124, 58, 237, 0.45);
}

.feature-icon-chip {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-tint);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  flex-shrink: 0;
}

.feature-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
  letter-spacing: -0.01em;
}

.feature-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 14px;
}

.feature-action-link {
  margin-top: auto;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.feature-action-link:hover {
  text-decoration: underline;
}

/* ── How-To Steps Cards ── */
.steps-timeline {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  text-align: left;
}

.step-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 28px;
  box-shadow: var(--card-shadow);
  position: relative;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: transform var(--transition), border-color var(--transition);
}

.step-card:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.45);
}

.step-ghost-number {
  position: absolute;
  top: 14px;
  right: 20px;
  font-size: 64px;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--accent);
  opacity: 0.14;
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.step-eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
}

.step-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.step-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

/* ── FAQ Accordion ── */
.faq-list {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-item {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 14px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  transition: all var(--transition);
}

.faq-item.open {
  border-color: var(--accent);
}

.faq-question {
  width: 100%;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  gap: 16px;
}

.faq-item.open .faq-question {
  color: var(--accent);
}

.faq-chevron {
  color: var(--text-tertiary);
  transition: transform var(--transition), color var(--transition);
}

.faq-item.open .faq-chevron {
  color: var(--accent);
  transform: rotate(180deg);
}

.faq-answer p {
  padding: 0 22px 20px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
  border-top: 1px solid var(--border-subtle);
  padding-top: 16px;
  margin: 0;
}

/* ── Footer ── */
.site-footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-default);
  padding: 48px 0 36px;
  margin-top: 64px;
  position: relative;
}

.footer-module-field {
  width: 100%;
  height: 16px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='16' viewBox='0 0 20 16'%3E%3Crect x='2' y='2' width='8' height='8' rx='2' fill='%2323232F' opacity='0.4'/%3E%3Crect x='12' y='6' width='6' height='6' rx='1.5' fill='%238B5CF6' opacity='0.15'/%3E%3C/svg%3E");
  background-repeat: repeat-x;
  background-position: center top;
  margin-bottom: 32px;
}

[data-theme="light"] .footer-module-field {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='16' viewBox='0 0 20 16'%3E%3Crect x='2' y='2' width='8' height='8' rx='2' fill='%23E6E6EE' opacity='0.6'/%3E%3Crect x='12' y='6' width='6' height='6' rx='1.5' fill='%237C3AED' opacity='0.12'/%3E%3C/svg%3E");
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-links-title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-primary);
  margin-bottom: 14px;
}

.footer-links li a {
  font-size: 13.5px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition);
}

.footer-links li a:hover {
  color: var(--text-primary);
}

.footer-bottom {
  border-top: 1px solid var(--border-subtle);
  padding-top: 24px;
  text-align: center;
}

.footer-copy {
  font-size: 13px;
  color: var(--text-tertiary);
  margin-bottom: 8px;
}

.footer-legal-links a {
  color: var(--text-secondary) !important;
  font-size: 12px;
}

.footer-legal-links a:hover {
  color: var(--text-primary) !important;
}

/* ── Screen-Reader Only ── */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* ── Desktop / Mobile Helpers ── */
.desktop-only {
  display: inline-flex;
}

.mobile-only {
  display: none;
}

@media (max-width: 768px) {
  .desktop-only {
    display: none !important;
  }
  .mobile-only {
    display: inline-flex !important;
  }
}

/* ── Mobile Rules (<=480px, tested at 390px) ── */
@media (max-width: 480px) {
  .navbar {
    width: 95%;
    padding: 0 12px;
    height: 52px;
  }

  .navbar-wordmark {
    font-size: 17px;
  }

  .hero {
    padding: 56px 0 24px;
  }

  .hero-subtitle {
    margin-bottom: 24px;
    font-size: 15px;
  }

  /* Mode tabs horizontally scrollable row */
  .tab-switcher {
    display: flex;
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    border-radius: 12px;
    padding: 4px;
  }

  .tab-switcher::-webkit-scrollbar {
    display: none;
  }

  .tab-btn {
    padding: 8px 14px;
    font-size: 12.5px;
    flex-shrink: 0;
  }

  /* Studio generator grid stacks */
  .generator-grid {
    grid-template-columns: 1fr;
    grid-template-areas: "controls" "preview";
    gap: 20px;
  }

  /* Format buttons: 4-per-row grid (2 rows), min touch height 44px */
  .format-switcher-grid {
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 6px !important;
  }

  .format-switcher-btn {
    min-height: 46px !important;
    padding: 6px 4px !important;
  }

  .format-switcher-label {
    font-size: 9px !important;
  }

  /* Feature grid -> 1 column */
  .features-grid {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }

  /* Steps -> stacked */
  .steps-timeline {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }

  .step-card {
    min-height: auto !important;
    padding: 22px 20px !important;
  }

  /* FAQ full width */
  .faq-list {
    width: 100% !important;
  }

  /* Footer columns stack with 32px gaps */
  .footer-grid {
    grid-template-columns: 1fr !important;
    gap: 32px !important;
  }

  .site-footer {
    padding-bottom: 80px; /* offset for mobile bottom bar */
  }

  /* All touch targets >= 44px */
  button, input, select, .theme-toggle, .user-menu-avatar-btn {
    min-height: 44px;
  }
}
`;

css += modernStyles;
fs.writeFileSync(cssPath, css, 'utf8');
console.log('✓ Successfully upgraded globals.css with new design tokens and styles!');
