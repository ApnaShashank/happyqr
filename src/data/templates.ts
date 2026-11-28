export type ModulePatternType =
  | "squares"
  | "rounded"
  | "dots"
  | "diamonds"
  | "stars"
  | "lines"
  | "crosses"
  | "fluid"
  | "heart"
  | "classy"
  | "extra-rounded"
  | "vertical-bars"
  | "horizontal-bars"
  | "mosaic"
  | "wave";

export type CornerOuterType =
  | "squares"
  | "rounded"
  | "circle"
  | "leaf"
  | "shield"
  | "flower"
  | "dot-ring"
  | "almond"
  | "plus-frame"
  | "cut-corner";

export type CornerInnerType =
  | "squares"
  | "rounded"
  | "circle"
  | "leaf"
  | "diamond"
  | "diamond-dot"
  | "leaf-dot"
  | "star-dot";

export type TemplateCategory =
  | "Business"
  | "Restaurant & Café"
  | "Social Media"
  | "Wedding & Events"
  | "Sale & Festival";

export interface QRTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  trending?: boolean;
  moduleShape: ModulePatternType;
  cornerOuter: CornerOuterType;
  cornerInner: CornerInnerType;
  fgColor: string;
  bgColor: string;
  gradient?: {
    start: string;
    end: string;
    type: "linear" | "radial";
    dir: "to-br" | "to-r" | "to-b" | "to-bl";
  };
  frameStyle: string;
  frameColor: string;
  ctaText: string;
  logoShape: "square" | "rounded" | "circle";
}

export const QR_TEMPLATES: QRTemplate[] = [
  // ── Trending (6) ──────────────────────────────────────────────────────────
  {
    id: "executive-violet",
    name: "Executive Violet",
    category: "Business",
    trending: true,
    moduleShape: "classy",
    cornerOuter: "rounded",
    cornerInner: "rounded",
    fgColor: "#4C1D95",
    bgColor: "#FFFFFF",
    gradient: { start: "#6D28D9", end: "#1E1B4B", type: "linear", dir: "to-br" },
    frameStyle: "minimal-bottom-dark",
    frameColor: "#4C1D95",
    ctaText: "SCAN ME",
    logoShape: "rounded",
  },
  {
    id: "chai-wala-cafe",
    name: "Chai & Café Menu",
    category: "Restaurant & Café",
    trending: true,
    moduleShape: "extra-rounded",
    cornerOuter: "leaf",
    cornerInner: "leaf-dot",
    fgColor: "#451A03",
    bgColor: "#FFFBEB",
    frameStyle: "menu-tent",
    frameColor: "#78350F",
    ctaText: "VIEW MENU",
    logoShape: "circle",
  },
  {
    id: "diwali-dhamaka",
    name: "Diwali Festive Sale",
    category: "Sale & Festival",
    trending: true,
    moduleShape: "diamonds",
    cornerOuter: "flower",
    cornerInner: "diamond-dot",
    fgColor: "#7C2D12",
    bgColor: "#FFF7ED",
    gradient: { start: "#B45309", end: "#7C2D12", type: "linear", dir: "to-br" },
    frameStyle: "sticker-dashed-pill",
    frameColor: "#9A3412",
    ctaText: "FESTIVE OFFER",
    logoShape: "circle",
  },
  {
    id: "royal-indian-wedding",
    name: "Maroon & Gold Wedding",
    category: "Wedding & Events",
    trending: true,
    moduleShape: "classy",
    cornerOuter: "ornamental" as any,
    cornerInner: "diamond",
    fgColor: "#6B0F1A",
    bgColor: "#FFFDF7",
    gradient: { start: "#7F1D1D", end: "#92400E", type: "linear", dir: "to-br" },
    frameStyle: "ornamental",
    frameColor: "#7F1D1D",
    ctaText: "OUR STORY",
    logoShape: "circle",
  } as QRTemplate,
  {
    id: "google-5star-review",
    name: "5-Star Review Boost",
    category: "Social Media",
    trending: true,
    moduleShape: "rounded",
    cornerOuter: "rounded",
    cornerInner: "circle",
    fgColor: "#1E293B",
    bgColor: "#FFFFFF",
    frameStyle: "review-us-stars",
    frameColor: "#1D4ED8",
    ctaText: "REVIEW US",
    logoShape: "rounded",
  },
  {
    id: "upi-merchant-pay",
    name: "UPI Merchant Standee",
    category: "Business",
    trending: true,
    moduleShape: "squares",
    cornerOuter: "cut-corner",
    cornerInner: "squares",
    fgColor: "#0F172A",
    bgColor: "#FFFFFF",
    frameStyle: "pay-here-upi",
    frameColor: "#1E293B",
    ctaText: "PAY HERE",
    logoShape: "square",
  },

  // ── Business (4 more = 6 total) ───────────────────────────────────────────
  {
    id: "corporate-slate",
    name: "Corporate Slate",
    category: "Business",
    moduleShape: "vertical-bars",
    cornerOuter: "squares",
    cornerInner: "squares",
    fgColor: "#1E293B",
    bgColor: "#FFFFFF",
    frameStyle: "banner-bottom",
    frameColor: "#0F172A",
    ctaText: "CONNECT",
    logoShape: "square",
  },
  {
    id: "modern-saas-card",
    name: "Modern SaaS vCard",
    category: "Business",
    moduleShape: "dots",
    cornerOuter: "circle",
    cornerInner: "circle",
    fgColor: "#312E81",
    bgColor: "#FFFFFF",
    gradient: { start: "#4F46E5", end: "#1E1B4B", type: "linear", dir: "to-r" },
    frameStyle: "minimal-top-dark",
    frameColor: "#312E81",
    ctaText: "SAVE CONTACT",
    logoShape: "circle",
  },
  {
    id: "wifi-guest-pass",
    name: "Office WiFi Pass",
    category: "Business",
    moduleShape: "wave",
    cornerOuter: "dot-ring",
    cornerInner: "circle",
    fgColor: "#0F4C5C",
    bgColor: "#FFFFFF",
    frameStyle: "wifi-here",
    frameColor: "#0F4C5C",
    ctaText: "WIFI HERE",
    logoShape: "rounded",
  },
  {
    id: "real-estate-badge",
    name: "Property Listing",
    category: "Business",
    moduleShape: "mosaic",
    cornerOuter: "shield",
    cornerInner: "diamond",
    fgColor: "#14532D",
    bgColor: "#FFFFFF",
    frameStyle: "shield-badge",
    frameColor: "#14532D",
    ctaText: "VIEW TOUR",
    logoShape: "rounded",
  },

  // ── Restaurant & Café (4 more = 5 total) ──────────────────────────────────
  {
    id: "espresso-roast",
    name: "Espresso Bar",
    category: "Restaurant & Café",
    moduleShape: "fluid",
    cornerOuter: "almond",
    cornerInner: "leaf-dot",
    fgColor: "#3E2723",
    bgColor: "#FDFBF7",
    frameStyle: "coffee-cup",
    frameColor: "#4E342E",
    ctaText: "ORDER NOW",
    logoShape: "circle",
  },
  {
    id: "bistro-table-tent",
    name: "Bistro Table Tent",
    category: "Restaurant & Café",
    moduleShape: "classy",
    cornerOuter: "rounded",
    cornerInner: "rounded",
    fgColor: "#18181B",
    bgColor: "#FFFFFF",
    frameStyle: "minimal-bottom-light",
    frameColor: "#27272A",
    ctaText: "SCAN MENU",
    logoShape: "rounded",
  },
  {
    id: "bakery-pastel",
    name: "Artisan Bakery",
    category: "Restaurant & Café",
    moduleShape: "dots",
    cornerOuter: "flower",
    cornerInner: "circle",
    fgColor: "#831843",
    bgColor: "#FFF5F7",
    frameStyle: "sticker-rounded-blob",
    frameColor: "#9D174D",
    ctaText: "DAILY SPECIALS",
    logoShape: "circle",
  },
  {
    id: "cloud-kitchen-pack",
    name: "Takeaway Sticker",
    category: "Restaurant & Café",
    moduleShape: "horizontal-bars",
    cornerOuter: "cut-corner",
    cornerInner: "squares",
    fgColor: "#14532D",
    bgColor: "#FFFFFF",
    frameStyle: "sticker-badge-dash",
    frameColor: "#166534",
    ctaText: "REORDER",
    logoShape: "rounded",
  },

  // ── Social Media (4 more = 5 total) ───────────────────────────────────────
  {
    id: "instagram-creator",
    name: "Creator Follow",
    category: "Social Media",
    moduleShape: "extra-rounded",
    cornerOuter: "rounded",
    cornerInner: "circle",
    fgColor: "#581C87",
    bgColor: "#FFFFFF",
    gradient: { start: "#7C3AED", end: "#BE185D", type: "linear", dir: "to-br" },
    frameStyle: "follow-us-social",
    frameColor: "#6D28D9",
    ctaText: "FOLLOW US",
    logoShape: "circle",
  },
  {
    id: "youtube-subscribe",
    name: "Channel Subscribe",
    category: "Social Media",
    moduleShape: "rounded",
    cornerOuter: "plus-frame",
    cornerInner: "rounded",
    fgColor: "#7F1D1D",
    bgColor: "#FFFFFF",
    frameStyle: "speech-bubble-bottom",
    frameColor: "#991B1B",
    ctaText: "WATCH NOW",
    logoShape: "rounded",
  },
  {
    id: "whatsapp-support",
    name: "WhatsApp Chat",
    category: "Social Media",
    moduleShape: "classy",
    cornerOuter: "almond",
    cornerInner: "circle",
    fgColor: "#064E3B",
    bgColor: "#FFFFFF",
    frameStyle: "bubble-bottom",
    frameColor: "#065F46",
    ctaText: "CHAT ON WHATSAPP",
    logoShape: "circle",
  },
  {
    id: "linkedin-network",
    name: "LinkedIn Profile",
    category: "Social Media",
    moduleShape: "squares",
    cornerOuter: "rounded",
    cornerInner: "squares",
    fgColor: "#1E3A8A",
    bgColor: "#FFFFFF",
    frameStyle: "minimal-top-light",
    frameColor: "#1E3A8A",
    ctaText: "CONNECT",
    logoShape: "square",
  },

  // ── Wedding & Events (3 more = 4 total) ───────────────────────────────────
  {
    id: "sangeet-rsvp",
    name: "Wedding RSVP",
    category: "Wedding & Events",
    moduleShape: "heart",
    cornerOuter: "flower",
    cornerInner: "star-dot",
    fgColor: "#701A75",
    bgColor: "#FDF4FF",
    frameStyle: "heart-love",
    frameColor: "#86198F",
    ctaText: "RSVP HERE",
    logoShape: "circle",
  },
  {
    id: "concert-vip-pass",
    name: "Event VIP Pass",
    category: "Wedding & Events",
    moduleShape: "stars",
    cornerOuter: "cut-corner",
    cornerInner: "star-dot",
    fgColor: "#1E1B4B",
    bgColor: "#FFFFFF",
    frameStyle: "ticket-coupon",
    frameColor: "#312E81",
    ctaText: "ENTRY PASS",
    logoShape: "rounded",
  },
  {
    id: "gallery-exhibition",
    name: "Art Exhibition",
    category: "Wedding & Events",
    moduleShape: "lines",
    cornerOuter: "plus-frame",
    cornerInner: "diamond-dot",
    fgColor: "#18181B",
    bgColor: "#FAFAFA",
    frameStyle: "polaroid",
    frameColor: "#27272A",
    ctaText: "AUDIO GUIDE",
    logoShape: "square",
  },

  // ── Sale & Festival (3 more = 4 total) ────────────────────────────────────
  {
    id: "flash-sale-tag",
    name: "Flash Sale Tag",
    category: "Sale & Festival",
    moduleShape: "mosaic",
    cornerOuter: "shield",
    cornerInner: "diamond",
    fgColor: "#991B1B",
    bgColor: "#FFFFFF",
    frameStyle: "tag-pendant",
    frameColor: "#B91C1C",
    ctaText: "50% OFF",
    logoShape: "rounded",
  },
  {
    id: "weekend-coupon",
    name: "Retail Coupon",
    category: "Sale & Festival",
    moduleShape: "crosses",
    cornerOuter: "rounded",
    cornerInner: "squares",
    fgColor: "#1E293B",
    bgColor: "#F8FAFC",
    frameStyle: "shopping-bag",
    frameColor: "#334155",
    ctaText: "CLAIM DEAL",
    logoShape: "rounded",
  },
  {
    id: "holi-gift-voucher",
    name: "Festive Gift Card",
    category: "Sale & Festival",
    moduleShape: "wave",
    cornerOuter: "dot-ring",
    cornerInner: "star-dot",
    fgColor: "#5B21B6",
    bgColor: "#FAF5FF",
    gradient: { start: "#6D28D9", end: "#4338CA", type: "radial", dir: "to-br" },
    frameStyle: "gift-box",
    frameColor: "#6D28D9",
    ctaText: "GIFT VOUCHER",
    logoShape: "circle",
  },
];

// Normalize any template whose cornerOuter had a fallback name
QR_TEMPLATES.forEach((t) => {
  const validOuter: CornerOuterType[] = [
    "squares", "rounded", "circle", "leaf", "shield", "flower", "dot-ring", "almond", "plus-frame", "cut-corner",
  ];
  if (!validOuter.includes(t.cornerOuter)) {
    t.cornerOuter = "flower";
  }
});
