import {
  ModulePatternType,
  CornerOuterType,
  CornerInnerType,
} from "@/data/templates";

export interface ColorPalette {
  id: string;
  name: string;
  fg: string;
  bg: string;
  accent: string;
}

export const CURATED_PALETTES: ColorPalette[] = [
  { id: "classic-noir", name: "Classic Noir", fg: "#0B0B12", bg: "#FFFFFF", accent: "#7C3AED" },
  { id: "royal-violet", name: "Royal Violet", fg: "#4C1D95", bg: "#FFFFFF", accent: "#8B5CF6" },
  { id: "midnight-indigo", name: "Midnight Indigo", fg: "#1E1B4B", bg: "#FFFFFF", accent: "#4F46E5" },
  { id: "slate-executive", name: "Slate Executive", fg: "#1E293B", bg: "#F8FAFC", accent: "#334155" },
  { id: "emerald-trust", name: "Emerald Trust", fg: "#064E3B", bg: "#FFFFFF", accent: "#059669" },
  { id: "espresso-chai", name: "Espresso Chai", fg: "#451A03", bg: "#FFFBEB", accent: "#92400E" },
  { id: "crimson-wedding", name: "Maroon Gold", fg: "#6B0F1A", bg: "#FFFDF7", accent: "#B45309" },
  { id: "ocean-teal", name: "Ocean Teal", fg: "#0F4C5C", bg: "#FFFFFF", accent: "#0D9488" },
  { id: "berry-creator", name: "Berry Creator", fg: "#701A75", bg: "#FDF4FF", accent: "#A21CAF" },
  { id: "cobalt-tech", name: "Cobalt Tech", fg: "#1E3A8A", bg: "#FFFFFF", accent: "#2563EB" },
  { id: "charcoal-warm", name: "Warm Charcoal", fg: "#27272A", bg: "#FAF9F6", accent: "#52525B" },
  { id: "forest-organic", name: "Forest Organic", fg: "#14532D", bg: "#F7FEE7", accent: "#15803D" },
];

export interface GradientPreset {
  id: string;
  name: string;
  start: string;
  end: string;
  type: "linear" | "radial";
  dir: "to-br" | "to-r" | "to-b" | "to-bl";
}

export const GRADIENT_PRESETS: GradientPreset[] = [
  { id: "violet-depth", name: "Violet Depth", start: "#7C3AED", end: "#1E1B4B", type: "linear", dir: "to-br" },
  { id: "indigo-plum", name: "Indigo Plum", start: "#4338CA", end: "#581C87", type: "linear", dir: "to-r" },
  { id: "emerald-teal", name: "Emerald Teal", start: "#065F46", end: "#0F4C5C", type: "linear", dir: "to-br" },
  { id: "maroon-amber", name: "Royal Maroon", start: "#7F1D1D", end: "#92400E", type: "linear", dir: "to-br" },
  { id: "cobalt-violet", name: "Cobalt Violet", start: "#1D4ED8", end: "#6D28D9", type: "linear", dir: "to-bl" },
  { id: "obsidian-slate", name: "Obsidian", start: "#09090B", end: "#334155", type: "linear", dir: "to-b" },
  { id: "berry-wine", name: "Berry Wine", start: "#831843", end: "#4C1D95", type: "radial", dir: "to-br" },
  { id: "forest-pine", name: "Forest Pine", start: "#14532D", end: "#0F172A", type: "linear", dir: "to-br" },
];

// ── Contrast & Scannability Utilities (Part A5) ──────────────────────────────
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return { r, g, b };
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return { r, g, b };
  }
  return null;
}

export function getRelativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function checkQRContrast(fgHex: string, bgHex: string): {
  ratio: number;
  isLowContrast: boolean;
  isInverted: boolean;
  warningMessage: string | null;
} {
  const fgLum = getRelativeLuminance(fgHex);
  const bgLum = getRelativeLuminance(bgHex);
  const ratio = getContrastRatio(fgHex, bgHex);
  const isInverted = fgLum > bgLum;
  const isLowContrast = ratio < 3.0;

  let warningMessage: string | null = null;
  if (isInverted) {
    warningMessage = "Foreground is lighter than background — inverted QR codes often fail to scan.";
  } else if (isLowContrast) {
    warningMessage = "Low contrast — this QR may not scan";
  }

  return { ratio, isLowContrast, isInverted, warningMessage };
}

// ── Frame Categories & Definitions (45+ frames, Part A3) ─────────────────────
export type FrameCategory =
  | "Minimal & Borders"
  | "Business"
  | "Restaurant & Food"
  | "Social & Marketing"
  | "Sale & Offers"
  | "Events & Wedding"
  | "Stickers";

export interface FrameMeta {
  id: string;
  name: string;
  category: FrameCategory;
  hasCta: boolean;
  defaultCta: string;
}

export const FRAME_CATEGORIES: FrameCategory[] = [
  "Minimal & Borders",
  "Business",
  "Restaurant & Food",
  "Social & Marketing",
  "Sale & Offers",
  "Events & Wedding",
  "Stickers",
];

export const FRAME_CATALOG: FrameMeta[] = [
  // Minimal & Borders (10)
  { id: "none", name: "No Frame", category: "Minimal & Borders", hasCta: false, defaultCta: "SCAN ME" },
  { id: "minimal-bottom-dark", name: "CTA Bottom Dark", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "minimal-bottom-light", name: "CTA Bottom Light", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "minimal-top-dark", name: "CTA Top Dark", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "minimal-top-light", name: "CTA Top Light", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "banner-bottom", name: "Classic Bottom Banner", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "banner-top", name: "Classic Top Banner", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "elegant-border", name: "Elegant Frame", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "corners-only", name: "Focus Corners", category: "Minimal & Borders", hasCta: false, defaultCta: "SCAN ME" },
  { id: "dashed-border", name: "Dashed Outline", category: "Minimal & Borders", hasCta: true, defaultCta: "SCAN ME" },
  { id: "double-border", name: "Double Border", category: "Minimal & Borders", hasCta: false, defaultCta: "SCAN ME" },

  // Business (8)
  { id: "pay-here-upi", name: "PAY HERE (UPI)", category: "Business", hasCta: true, defaultCta: "PAY HERE" },
  { id: "wifi-here", name: "WiFi Here", category: "Business", hasCta: true, defaultCta: "WIFI HERE" },
  { id: "phone-bezel", name: "Smartphone Stand", category: "Business", hasCta: true, defaultCta: "SCAN ME" },
  { id: "laptop-monitor", name: "Desktop Screen", category: "Business", hasCta: true, defaultCta: "VISIT SITE" },
  { id: "clipboard", name: "Office Clipboard", category: "Business", hasCta: true, defaultCta: "OPEN FORM" },
  { id: "shield-badge", name: "Verified Shield", category: "Business", hasCta: true, defaultCta: "VERIFIED" },
  { id: "circuit-board", name: "Tech Circuit", category: "Business", hasCta: true, defaultCta: "CONNECT" },
  { id: "envelope-mail", name: "Mail Card", category: "Business", hasCta: true, defaultCta: "EMAIL US" },

  // Restaurant & Food (5)
  { id: "menu-tent", name: "MENU Table Tent", category: "Restaurant & Food", hasCta: true, defaultCta: "MENU" },
  { id: "coffee-cup", name: "Café Cup", category: "Restaurant & Food", hasCta: true, defaultCta: "ORDER COFFEE" },
  { id: "book-cover", name: "Menu Book", category: "Restaurant & Food", hasCta: true, defaultCta: "VIEW MENU" },
  { id: "sunburst", name: "Bistro Sunburst", category: "Restaurant & Food", hasCta: true, defaultCta: "FRESH DAILY" },
  { id: "circular-ring", name: "Coaster Ring", category: "Restaurant & Food", hasCta: true, defaultCta: "SCAN MENU" },

  // Social & Marketing (6 — removed paint-splash per bold flat frame rules)
  { id: "follow-us-social", name: "Follow Us Social", category: "Social & Marketing", hasCta: true, defaultCta: "FOLLOW US" },
  { id: "review-us-stars", name: "Review Us 5-Star", category: "Social & Marketing", hasCta: true, defaultCta: "REVIEW US" },
  { id: "speech-bubble-bottom", name: "Speech Bubble", category: "Social & Marketing", hasCta: true, defaultCta: "SCAN ME" },
  { id: "bubble-bottom", name: "Chat Bubble Bottom", category: "Social & Marketing", hasCta: true, defaultCta: "CHAT NOW" },
  { id: "bubble-top", name: "Chat Bubble Top", category: "Social & Marketing", hasCta: true, defaultCta: "FOLLOW" },
  { id: "retro-tv", name: "Media Screen", category: "Social & Marketing", hasCta: true, defaultCta: "WATCH VIDEO" },

  // Sale & Offers (4 — removed neon-glow & gradient-burst per bold flat frame rules)
  { id: "shopping-bag", name: "Shopping Bag", category: "Sale & Offers", hasCta: true, defaultCta: "SHOP NOW" },
  { id: "tag-pendant", name: "Price Tag", category: "Sale & Offers", hasCta: true, defaultCta: "50% OFF" },
  { id: "ticket-coupon", name: "Coupon Ticket", category: "Sale & Offers", hasCta: true, defaultCta: "CLAIM OFFER" },
  { id: "gift-box", name: "Gift Voucher", category: "Sale & Offers", hasCta: true, defaultCta: "GIFT FOR YOU" },

  // Events & Wedding (6)
  { id: "ornamental", name: "Royal Ornamental", category: "Events & Wedding", hasCta: true, defaultCta: "OUR WEDDING" },
  { id: "floral-wreath", name: "Floral Wreath", category: "Events & Wedding", hasCta: true, defaultCta: "RSVP" },
  { id: "heart-love", name: "Wedding Heart", category: "Events & Wedding", hasCta: true, defaultCta: "SAVE THE DATE" },
  { id: "polaroid", name: "Photo Polaroid", category: "Events & Wedding", hasCta: true, defaultCta: "MEMORIES" },
  { id: "star-sparkle", name: "Celebration Star", category: "Events & Wedding", hasCta: true, defaultCta: "VIP ACCESS" },
  { id: "trophy", name: "Award Event", category: "Events & Wedding", hasCta: true, defaultCta: "VOTE NOW" },

  // Stickers (4)
  { id: "sticker-dashed-pill", name: "Dashed Pill Sticker", category: "Stickers", hasCta: true, defaultCta: "SCAN ME" },
  { id: "sticker-rounded-blob", name: "Rounded Blob Sticker", category: "Stickers", hasCta: true, defaultCta: "SCAN HERE" },
  { id: "sticker-badge-dash", name: "Die-Cut Badge", category: "Stickers", hasCta: true, defaultCta: "PEEL & SCAN" },
  { id: "sticker-corner-tab", name: "Corner Tab Sticker", category: "Stickers", hasCta: true, defaultCta: "SCAN ME" },
];

export const PATTERN_CATALOG: { id: ModulePatternType; name: string }[] = [
  { id: "squares", name: "Squares" },
  { id: "rounded", name: "Rounded" },
  { id: "dots", name: "Dots" },
  { id: "classy", name: "Classy" },
  { id: "extra-rounded", name: "Extra Rounded" },
  { id: "vertical-bars", name: "Vertical Bars" },
  { id: "horizontal-bars", name: "Horizontal Bars" },
  { id: "mosaic", name: "Mosaic" },
  { id: "wave", name: "Wave" },
  { id: "diamonds", name: "Diamonds" },
  { id: "stars", name: "Stars" },
  { id: "lines", name: "Stripes" },
  { id: "crosses", name: "Crosses" },
  { id: "fluid", name: "Fluid" },
  { id: "heart", name: "Heart" },
];

export const OUTER_EYE_CATALOG: { id: CornerOuterType; name: string }[] = [
  { id: "squares", name: "Square" },
  { id: "rounded", name: "Rounded" },
  { id: "circle", name: "Circle" },
  { id: "leaf", name: "Leaf" },
  { id: "shield", name: "Shield" },
  { id: "flower", name: "Flower" },
  { id: "dot-ring", name: "Dot Ring" },
  { id: "almond", name: "Almond" },
  { id: "plus-frame", name: "Plus Frame" },
  { id: "cut-corner", name: "Cut Corner" },
];

export const INNER_EYE_CATALOG: { id: CornerInnerType; name: string }[] = [
  { id: "squares", name: "Square" },
  { id: "rounded", name: "Rounded" },
  { id: "circle", name: "Circle" },
  { id: "leaf", name: "Leaf" },
  { id: "diamond", name: "Diamond" },
  { id: "diamond-dot", name: "Diamond Dot" },
  { id: "leaf-dot", name: "Leaf Dot" },
  { id: "star-dot", name: "Star Dot" },
];

// ── Shared Canvas Module Drawing (for all 15 patterns) ───────────────────────
export function drawModuleOnCanvas(
  ctx: CanvasRenderingContext2D,
  pattern: ModulePatternType,
  x: number,
  y: number,
  s: number,
  row: number,
  col: number,
  hasNeighbor: (dr: number, dc: number) => boolean
) {
  const cx = x + s / 2;
  const cy = y + s / 2;

  if (pattern === "squares") {
    ctx.fillRect(x, y, s + 0.35, s + 0.35);
  } else if (pattern === "dots") {
    ctx.beginPath();
    ctx.arc(cx, cy, s * 0.42, 0, Math.PI * 2);
    ctx.fill();
  } else if (pattern === "rounded") {
    ctx.beginPath();
    ctx.roundRect(x + s * 0.06, y + s * 0.06, s * 0.88, s * 0.88, s * 0.25);
    ctx.fill();
  } else if (pattern === "extra-rounded") {
    ctx.beginPath();
    ctx.roundRect(x + s * 0.04, y + s * 0.04, s * 0.92, s * 0.92, s * 0.42);
    ctx.fill();
  } else if (pattern === "classy") {
    const top = hasNeighbor(-1, 0);
    const right = hasNeighbor(0, 1);
    const bottom = hasNeighbor(1, 0);
    const left = hasNeighbor(0, -1);
    const r = s * 0.42;
    ctx.beginPath();
    ctx.roundRect(
      x,
      y,
      s + 0.3,
      s + 0.3,
      [
        !top && !left ? r : 0,
        !top && !right ? r : 0,
        !bottom && !right ? r : 0,
        !bottom && !left ? r : 0,
      ]
    );
    ctx.fill();
  } else if (pattern === "vertical-bars") {
    const top = hasNeighbor(-1, 0);
    const bottom = hasNeighbor(1, 0);
    const r = s * 0.4;
    const w = s * 0.78;
    const ox = x + s * 0.11;
    ctx.beginPath();
    ctx.roundRect(ox, y, w, s + 0.35, [!top ? r : 0, !top ? r : 0, !bottom ? r : 0, !bottom ? r : 0]);
    ctx.fill();
  } else if (pattern === "horizontal-bars") {
    const left = hasNeighbor(0, -1);
    const right = hasNeighbor(0, 1);
    const r = s * 0.4;
    const h = s * 0.78;
    const oy = y + s * 0.11;
    ctx.beginPath();
    ctx.roundRect(x, oy, s + 0.35, h, [!left ? r : 0, !right ? r : 0, !right ? r : 0, !left ? r : 0]);
    ctx.fill();
  } else if (pattern === "mosaic") {
    if ((row + col) % 2 === 0) {
      ctx.beginPath();
      ctx.roundRect(x + s * 0.05, y + s * 0.05, s * 0.9, s * 0.9, s * 0.14);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, y + s * 0.04);
      ctx.lineTo(x + s * 0.96, cy);
      ctx.lineTo(cx, y + s * 0.96);
      ctx.lineTo(x + s * 0.04, cy);
      ctx.closePath();
      ctx.fill();
    }
  } else if (pattern === "wave") {
    const offset = Math.sin((col + row) * 0.85) * s * 0.08;
    ctx.beginPath();
    ctx.arc(cx, cy + offset, s * 0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (pattern === "diamonds") {
    ctx.beginPath();
    ctx.moveTo(cx, y + s * 0.05);
    ctx.lineTo(x + s * 0.95, cy);
    ctx.lineTo(cx, y + s * 0.95);
    ctx.lineTo(x + s * 0.05, cy);
    ctx.closePath();
    ctx.fill();
  } else if (pattern === "stars") {
    const outerR = s * 0.48;
    const innerR = s * 0.22;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / 4 - Math.PI / 2;
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (pattern === "lines") {
    ctx.fillRect(x + s * 0.15, y, s * 0.7, s + 0.3);
  } else if (pattern === "crosses") {
    const t = s * 0.34;
    ctx.fillRect(cx - t / 2, y + s * 0.08, t, s * 0.84);
    ctx.fillRect(x + s * 0.08, cy - t / 2, s * 0.84, t);
  } else if (pattern === "fluid") {
    const r = s * 0.46;
    ctx.beginPath();
    ctx.roundRect(x, y, s + 0.3, s + 0.3, [
      hasNeighbor(-1, 0) || hasNeighbor(0, -1) ? 0 : r,
      hasNeighbor(-1, 0) || hasNeighbor(0, 1) ? 0 : r,
      hasNeighbor(1, 0) || hasNeighbor(0, 1) ? 0 : r,
      hasNeighbor(1, 0) || hasNeighbor(0, -1) ? 0 : r,
    ]);
    ctx.fill();
  } else if (pattern === "heart") {
    const hs = s * 0.84;
    const hx = x + s * 0.08;
    const hy = y + s * 0.14;
    ctx.beginPath();
    ctx.moveTo(hx + hs / 2, hy + hs * 0.88);
    ctx.bezierCurveTo(hx, hy + hs * 0.55, hx, hy + hs * 0.1, hx + hs * 0.28, hy + hs * 0.1);
    ctx.bezierCurveTo(hx + hs * 0.42, hy + hs * 0.1, hx + hs / 2, hy + hs * 0.25, hx + hs / 2, hy + hs * 0.25);
    ctx.bezierCurveTo(hx + hs / 2, hy + hs * 0.25, hx + hs * 0.58, hy + hs * 0.1, hx + hs * 0.72, hy + hs * 0.1);
    ctx.bezierCurveTo(hx + hs, hy + hs * 0.1, hx + hs, hy + hs * 0.55, hx + hs / 2, hy + hs * 0.88);
    ctx.closePath();
    ctx.fill();
  }
}

// ── Shared Canvas Outer Eye Drawing (10 shapes) ──────────────────────────────
export function drawOuterEyeOnCanvas(
  ctx: CanvasRenderingContext2D,
  shape: CornerOuterType,
  x: number,
  y: number,
  eyeSize: number,
  unit: number
) {
  const cx = x + eyeSize / 2;
  const cy = y + eyeSize / 2;

  if (shape === "dot-ring") {
    const ringRadius = eyeSize / 2 - unit * 0.55;
    const dotCount = 16;
    for (let i = 0; i < dotCount; i++) {
      const angle = (i / dotCount) * Math.PI * 2;
      const dx = cx + Math.cos(angle) * ringRadius;
      const dy = cy + Math.sin(angle) * ringRadius;
      ctx.beginPath();
      ctx.arc(dx, dy, unit * 0.46, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  ctx.lineWidth = unit;
  const lx = x + unit / 2;
  const ly = y + unit / 2;
  const ls = eyeSize - unit;

  ctx.beginPath();
  if (shape === "squares") {
    ctx.rect(lx, ly, ls, ls);
  } else if (shape === "rounded") {
    ctx.roundRect(lx, ly, ls, ls, unit * 1.5);
  } else if (shape === "circle") {
    ctx.arc(cx, cy, ls / 2, 0, Math.PI * 2);
  } else if (shape === "leaf") {
    ctx.roundRect(lx, ly, ls, ls, [unit * 2.4, 0, unit * 2.4, 0]);
  } else if (shape === "almond") {
    ctx.roundRect(lx, ly, ls, ls, [unit * 2.6, unit * 0.6, unit * 2.6, unit * 0.6]);
  } else if (shape === "cut-corner") {
    const cut = unit * 1.7;
    ctx.moveTo(lx + cut, ly);
    ctx.lineTo(lx + ls, ly);
    ctx.lineTo(lx + ls, ly + ls - cut);
    ctx.lineTo(lx + ls - cut, ly + ls);
    ctx.lineTo(lx, ly + ls);
    ctx.lineTo(lx, ly + cut);
    ctx.closePath();
  } else if (shape === "plus-frame") {
    ctx.roundRect(lx, ly, ls, ls, unit * 0.6);
    ctx.stroke();
    // Small plus accents on 4 sides
    ctx.fillRect(cx - unit * 0.6, y - unit * 0.15, unit * 1.2, unit * 0.35);
    ctx.fillRect(cx - unit * 0.6, y + eyeSize - unit * 0.2, unit * 1.2, unit * 0.35);
    return;
  } else if (shape === "shield") {
    ctx.moveTo(lx, ly + unit);
    ctx.quadraticCurveTo(lx, ly, lx + unit, ly);
    ctx.lineTo(lx + ls - unit, ly);
    ctx.quadraticCurveTo(lx + ls, ly, lx + ls, ly + unit);
    ctx.lineTo(lx + ls, ly + ls * 0.62);
    ctx.quadraticCurveTo(lx + ls, ly + ls * 0.92, cx, ly + ls);
    ctx.quadraticCurveTo(lx, ly + ls * 0.92, lx, ly + ls * 0.62);
    ctx.closePath();
  } else if (shape === "flower") {
    const r = ls * 0.48;
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const px = cx + Math.cos(angle) * (ls * 0.18);
      const py = cy + Math.sin(angle) * (ls * 0.18);
      ctx.moveTo(px + r * 0.65, py);
      ctx.arc(px, py, r * 0.65, 0, Math.PI * 2);
    }
  }
  ctx.stroke();
}

// ── Shared Canvas Inner Eye Drawing (8 shapes) ───────────────────────────────
export function drawInnerEyeOnCanvas(
  ctx: CanvasRenderingContext2D,
  shape: CornerInnerType,
  ix: number,
  iy: number,
  inS: number,
  unit: number
) {
  const cx = ix + inS / 2;
  const cy = iy + inS / 2;

  ctx.beginPath();
  if (shape === "squares") {
    ctx.fillRect(ix, iy, inS, inS);
    return;
  } else if (shape === "rounded") {
    ctx.roundRect(ix, iy, inS, inS, unit * 0.9);
  } else if (shape === "circle") {
    ctx.arc(cx, cy, inS / 2, 0, Math.PI * 2);
  } else if (shape === "leaf") {
    ctx.roundRect(ix, iy, inS, inS, [unit * 1.3, 0, unit * 1.3, 0]);
  } else if (shape === "leaf-dot") {
    ctx.roundRect(ix, iy, inS, inS, [unit * 1.5, unit * 0.3, unit * 1.5, unit * 0.3]);
  } else if (shape === "diamond" || shape === "diamond-dot") {
    const pad = shape === "diamond-dot" ? inS * 0.08 : 0;
    ctx.moveTo(cx, iy + pad);
    ctx.lineTo(ix + inS - pad, cy);
    ctx.lineTo(cx, iy + inS - pad);
    ctx.lineTo(ix + pad, cy);
    ctx.closePath();
  } else if (shape === "star-dot") {
    const outerR = inS * 0.54;
    const innerR = inS * 0.26;
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / 4 - Math.PI / 2;
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }
  ctx.fill();
}

// ── Shared SVG Module Element Generator (all 15 patterns) ────────────────────
export function getModuleSVGElement(
  pattern: ModulePatternType,
  x: number,
  y: number,
  s: number,
  row: number,
  col: number,
  fill: string,
  hasNeighbor: (dr: number, dc: number) => boolean
): string {
  const cx = x + s / 2;
  const cy = y + s / 2;

  if (pattern === "squares") {
    return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(s + 0.3).toFixed(2)}" height="${(s + 0.3).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "dots") {
    return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(s * 0.42).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "rounded") {
    return `<rect x="${(x + s * 0.06).toFixed(2)}" y="${(y + s * 0.06).toFixed(2)}" width="${(s * 0.88).toFixed(2)}" height="${(s * 0.88).toFixed(2)}" rx="${(s * 0.25).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "extra-rounded") {
    return `<rect x="${(x + s * 0.04).toFixed(2)}" y="${(y + s * 0.04).toFixed(2)}" width="${(s * 0.92).toFixed(2)}" height="${(s * 0.92).toFixed(2)}" rx="${(s * 0.42).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "classy") {
    const top = hasNeighbor(-1, 0);
    const right = hasNeighbor(0, 1);
    const bottom = hasNeighbor(1, 0);
    const left = hasNeighbor(0, -1);
    const r = s * 0.42;
    const rtl = !top && !left ? r : 0;
    const rtr = !top && !right ? r : 0;
    const rbr = !bottom && !right ? r : 0;
    const rbl = !bottom && !left ? r : 0;
    const w = s + 0.3;
    const h = s + 0.3;
    const d = `M${(x + rtl).toFixed(2)},${y.toFixed(2)} H${(x + w - rtr).toFixed(2)} ${rtr ? `A${rtr.toFixed(2)},${rtr.toFixed(2)} 0 0 1 ${(x + w).toFixed(2)},${(y + rtr).toFixed(2)}` : ""} V${(y + h - rbr).toFixed(2)} ${rbr ? `A${rbr.toFixed(2)},${rbr.toFixed(2)} 0 0 1 ${(x + w - rbr).toFixed(2)},${(y + h).toFixed(2)}` : ""} H${(x + rbl).toFixed(2)} ${rbl ? `A${rbl.toFixed(2)},${rbl.toFixed(2)} 0 0 1 ${x.toFixed(2)},${(y + h - rbl).toFixed(2)}` : ""} V${(y + rtl).toFixed(2)} ${rtl ? `A${rtl.toFixed(2)},${rtl.toFixed(2)} 0 0 1 ${(x + rtl).toFixed(2)},${y.toFixed(2)}` : ""} Z`;
    return `<path d="${d}" fill="${fill}"/>`;
  }
  if (pattern === "vertical-bars") {
    return `<rect x="${(x + s * 0.11).toFixed(2)}" y="${y.toFixed(2)}" width="${(s * 0.78).toFixed(2)}" height="${(s + 0.35).toFixed(2)}" rx="${(s * 0.2).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "horizontal-bars") {
    return `<rect x="${x.toFixed(2)}" y="${(y + s * 0.11).toFixed(2)}" width="${(s + 0.35).toFixed(2)}" height="${(s * 0.78).toFixed(2)}" rx="${(s * 0.2).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "mosaic") {
    if ((row + col) % 2 === 0) {
      return `<rect x="${(x + s * 0.05).toFixed(2)}" y="${(y + s * 0.05).toFixed(2)}" width="${(s * 0.9).toFixed(2)}" height="${(s * 0.9).toFixed(2)}" rx="${(s * 0.14).toFixed(2)}" fill="${fill}"/>`;
    }
    return `<polygon points="${cx.toFixed(2)},${(y + s * 0.04).toFixed(2)} ${(x + s * 0.96).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(y + s * 0.96).toFixed(2)} ${(x + s * 0.04).toFixed(2)},${cy.toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "wave") {
    const offset = Math.sin((col + row) * 0.85) * s * 0.08;
    return `<circle cx="${cx.toFixed(2)}" cy="${(cy + offset).toFixed(2)}" r="${(s * 0.4).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "diamonds") {
    return `<polygon points="${cx.toFixed(2)},${(y + s * 0.05).toFixed(2)} ${(x + s * 0.95).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(y + s * 0.95).toFixed(2)} ${(x + s * 0.05).toFixed(2)},${cy.toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "stars") {
    const pts: string[] = [];
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? s * 0.48 : s * 0.22;
      const angle = (i * Math.PI) / 4 - Math.PI / 2;
      pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
  }
  if (pattern === "lines") {
    return `<rect x="${(x + s * 0.15).toFixed(2)}" y="${y.toFixed(2)}" width="${(s * 0.7).toFixed(2)}" height="${(s + 0.3).toFixed(2)}" fill="${fill}"/>`;
  }
  if (pattern === "crosses") {
    const t = s * 0.34;
    return `<g fill="${fill}"><rect x="${(cx - t / 2).toFixed(2)}" y="${(y + s * 0.08).toFixed(2)}" width="${t.toFixed(2)}" height="${(s * 0.84).toFixed(2)}"/><rect x="${(x + s * 0.08).toFixed(2)}" y="${(cy - t / 2).toFixed(2)}" width="${(s * 0.84).toFixed(2)}" height="${t.toFixed(2)}"/></g>`;
  }
  if (pattern === "fluid") {
    return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(s + 0.3).toFixed(2)}" height="${(s + 0.3).toFixed(2)}" rx="${(s * 0.36).toFixed(2)}" fill="${fill}"/>`;
  }
  // heart
  const hs = s * 0.84;
  const hx = x + s * 0.08;
  const hy = y + s * 0.14;
  return `<path d="M ${(hx + hs / 2).toFixed(2)} ${(hy + hs * 0.88).toFixed(2)} C ${hx.toFixed(2)} ${(hy + hs * 0.55).toFixed(2)}, ${hx.toFixed(2)} ${(hy + hs * 0.1).toFixed(2)}, ${(hx + hs * 0.28).toFixed(2)} ${(hy + hs * 0.1).toFixed(2)} C ${(hx + hs * 0.42).toFixed(2)} ${(hy + hs * 0.1).toFixed(2)}, ${(hx + hs / 2).toFixed(2)} ${(hy + hs * 0.25).toFixed(2)}, ${(hx + hs / 2).toFixed(2)} ${(hy + hs * 0.25).toFixed(2)} C ${(hx + hs / 2).toFixed(2)} ${(hy + hs * 0.25).toFixed(2)}, ${(hx + hs * 0.58).toFixed(2)} ${(hy + hs * 0.1).toFixed(2)}, ${(hx + hs * 0.72).toFixed(2)} ${(hy + hs * 0.1).toFixed(2)} C ${(hx + hs).toFixed(2)} ${(hy + hs * 0.1).toFixed(2)}, ${(hx + hs).toFixed(2)} ${(hy + hs * 0.55).toFixed(2)}, ${(hx + hs / 2).toFixed(2)} ${(hy + hs * 0.88).toFixed(2)} Z" fill="${fill}"/>`;
}

// ── Shared SVG Eye Elements (10 outer + 8 inner) ─────────────────────────────
export function getOuterEyeSVG(
  shape: CornerOuterType,
  x: number,
  y: number,
  eyeSize: number,
  unit: number,
  fill: string
): string {
  const cx = x + eyeSize / 2;
  const cy = y + eyeSize / 2;
  const lx = x + unit / 2;
  const ly = y + unit / 2;
  const ls = eyeSize - unit;

  if (shape === "dot-ring") {
    const ringRadius = eyeSize / 2 - unit * 0.55;
    let dots = "";
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      dots += `<circle cx="${(cx + Math.cos(a) * ringRadius).toFixed(2)}" cy="${(cy + Math.sin(a) * ringRadius).toFixed(2)}" r="${(unit * 0.46).toFixed(2)}" fill="${fill}"/>`;
    }
    return `<g>${dots}</g>`;
  }
  if (shape === "squares") {
    return `<rect x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" width="${ls.toFixed(2)}" height="${ls.toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  if (shape === "rounded") {
    return `<rect x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" width="${ls.toFixed(2)}" height="${ls.toFixed(2)}" rx="${(unit * 1.5).toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  if (shape === "circle") {
    return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(ls / 2).toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  if (shape === "leaf" || shape === "almond") {
    const r = shape === "almond" ? unit * 2.5 : unit * 2.3;
    return `<path d="M ${(lx + r).toFixed(2)} ${ly.toFixed(2)} H ${(lx + ls).toFixed(2)} V ${(ly + ls - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(lx + ls - r).toFixed(2)} ${(ly + ls).toFixed(2)} H ${lx.toFixed(2)} V ${(ly + r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(lx + r).toFixed(2)} ${ly.toFixed(2)} Z" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  if (shape === "cut-corner") {
    const cut = unit * 1.7;
    return `<polygon points="${(lx + cut).toFixed(2)},${ly.toFixed(2)} ${(lx + ls).toFixed(2)},${ly.toFixed(2)} ${(lx + ls).toFixed(2)},${(ly + ls - cut).toFixed(2)} ${(lx + ls - cut).toFixed(2)},${(ly + ls).toFixed(2)} ${lx.toFixed(2)},${(ly + ls).toFixed(2)} ${lx.toFixed(2)},${(ly + cut).toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  if (shape === "plus-frame") {
    return `<g><rect x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" width="${ls.toFixed(2)}" height="${ls.toFixed(2)}" rx="${(unit * 0.6).toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/><rect x="${(cx - unit * 0.6).toFixed(2)}" y="${(y - unit * 0.15).toFixed(2)}" width="${(unit * 1.2).toFixed(2)}" height="${(unit * 0.35).toFixed(2)}" fill="${fill}"/><rect x="${(cx - unit * 0.6).toFixed(2)}" y="${(y + eyeSize - unit * 0.2).toFixed(2)}" width="${(unit * 1.2).toFixed(2)}" height="${(unit * 0.35).toFixed(2)}" fill="${fill}"/></g>`;
  }
  if (shape === "shield") {
    return `<path d="M ${lx.toFixed(2)} ${(ly + unit).toFixed(2)} Q ${lx.toFixed(2)} ${ly.toFixed(2)} ${(lx + unit).toFixed(2)} ${ly.toFixed(2)} L ${(lx + ls - unit).toFixed(2)} ${ly.toFixed(2)} Q ${(lx + ls).toFixed(2)} ${ly.toFixed(2)} ${(lx + ls).toFixed(2)} ${(ly + unit).toFixed(2)} L ${(lx + ls).toFixed(2)} ${(ly + ls * 0.62).toFixed(2)} Q ${(lx + ls).toFixed(2)} ${(ly + ls * 0.92).toFixed(2)} ${cx.toFixed(2)} ${(ly + ls).toFixed(2)} Q ${lx.toFixed(2)} ${(ly + ls * 0.92).toFixed(2)} ${lx.toFixed(2)} ${(ly + ls * 0.62).toFixed(2)} Z" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
  }
  // flower
  return `<rect x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" width="${ls.toFixed(2)}" height="${ls.toFixed(2)}" rx="${(ls * 0.38).toFixed(2)}" fill="none" stroke="${fill}" stroke-width="${unit.toFixed(2)}"/>`;
}

export function getInnerEyeSVG(
  shape: CornerInnerType,
  ix: number,
  iy: number,
  inS: number,
  unit: number,
  fill: string
): string {
  const cx = ix + inS / 2;
  const cy = iy + inS / 2;

  if (shape === "squares") {
    return `<rect x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${inS.toFixed(2)}" height="${inS.toFixed(2)}" fill="${fill}"/>`;
  }
  if (shape === "rounded") {
    return `<rect x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${inS.toFixed(2)}" height="${inS.toFixed(2)}" rx="${(unit * 0.9).toFixed(2)}" fill="${fill}"/>`;
  }
  if (shape === "circle") {
    return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(inS / 2).toFixed(2)}" fill="${fill}"/>`;
  }
  if (shape === "leaf" || shape === "leaf-dot") {
    const r = unit * 1.3;
    return `<path d="M ${(ix + r).toFixed(2)} ${iy.toFixed(2)} H ${(ix + inS).toFixed(2)} V ${(iy + inS - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(ix + inS - r).toFixed(2)} ${(iy + inS).toFixed(2)} H ${ix.toFixed(2)} V ${(iy + r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(ix + r).toFixed(2)} ${iy.toFixed(2)} Z" fill="${fill}"/>`;
  }
  if (shape === "diamond" || shape === "diamond-dot") {
    const pad = shape === "diamond-dot" ? inS * 0.08 : 0;
    return `<polygon points="${cx.toFixed(2)},${(iy + pad).toFixed(2)} ${(ix + inS - pad).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(iy + inS - pad).toFixed(2)} ${(ix + pad).toFixed(2)},${cy.toFixed(2)}" fill="${fill}"/>`;
  }
  // star-dot
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? inS * 0.54 : inS * 0.26;
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
}

// ── Live Mini-Preview SVGs for Picker Tiles (Part C7: Chunky 7x7 Grid) ───────
export function renderPatternPreviewSVG(pattern: ModulePatternType): string {
  const grid = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 1, 0, 1, 0, 1, 1],
    [0, 1, 1, 0, 1, 1, 0],
    [1, 1, 0, 1, 0, 1, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
  ];
  const cell = 5;
  const pad = 1.5;
  let els = "";
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if (!grid[r][c]) continue;
      els += getModuleSVGElement(
        pattern,
        pad + c * cell,
        pad + r * cell,
        cell,
        r,
        c,
        "currentColor",
        (dr, dc) => {
          const nr = r + dr;
          const nc = c + dc;
          return nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && grid[nr][nc] === 1;
        }
      );
    }
  }
  return `<svg viewBox="0 0 38 38" width="32" height="32" xmlns="http://www.w3.org/2000/svg">${els}</svg>`;
}

export function renderFramePreviewSVG(frame: FrameMeta): string {
  if (frame.id === "none") {
    return `<svg viewBox="0 0 64 76" width="52" height="62" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="14" width="44" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="3" opacity="0.35"/>
      <rect x="18" y="22" width="10" height="10" rx="2" fill="currentColor" opacity="0.5"/>
      <rect x="36" y="22" width="10" height="10" rx="2" fill="currentColor" opacity="0.5"/>
      <rect x="18" y="40" width="10" height="10" rx="2" fill="currentColor" opacity="0.5"/>
      <rect x="36" y="40" width="10" height="10" rx="2" fill="currentColor" opacity="0.3"/>
    </svg>`;
  }

  const isTop = frame.id.includes("top");
  const isPill = frame.id.includes("sticker") || frame.id.includes("bubble");
  const cta = (frame.defaultCta || "SCAN ME").slice(0, 10);
  const rx = isPill ? 12 : 6;
  const qrY = isTop ? 24 : 11;
  const barY = isTop ? 5 : 55;

  return `<svg viewBox="0 0 64 76" width="52" height="62" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="56" height="68" rx="${rx}" fill="none" stroke="currentColor" stroke-width="3.5"/>
    <rect x="16" y="${qrY}" width="32" height="32" rx="3" fill="currentColor" opacity="0.14"/>
    <rect x="19" y="${qrY + 3}" width="9" height="9" rx="1.5" fill="currentColor" opacity="0.8"/>
    <rect x="36" y="${qrY + 3}" width="9" height="9" rx="1.5" fill="currentColor" opacity="0.8"/>
    <rect x="19" y="${qrY + 20}" width="9" height="9" rx="1.5" fill="currentColor" opacity="0.8"/>
    <rect x="36" y="${qrY + 20}" width="9" height="9" rx="1.5" fill="currentColor" opacity="0.5"/>
    ${
      frame.hasCta
        ? `<rect x="6" y="${barY}" width="52" height="15" rx="4" fill="currentColor"/>
           <text x="32" y="${barY + 10.5}" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="6.5" letter-spacing="0.5" text-anchor="middle">${cta}</text>`
        : ""
    }
  </svg>`;
}

export function renderOuterEyePreviewSVG(shape: CornerOuterType): string {
  const el = getOuterEyeSVG(shape, 4, 4, 24, 3.4, "currentColor");
  return `<svg viewBox="0 0 32 32" width="26" height="26" xmlns="http://www.w3.org/2000/svg">${el}</svg>`;
}

export function renderInnerEyePreviewSVG(shape: CornerInnerType): string {
  const el = getInnerEyeSVG(shape, 7, 7, 18, 4.5, "currentColor");
  return `<svg viewBox="0 0 32 32" width="24" height="24" xmlns="http://www.w3.org/2000/svg">${el}</svg>`;
}
