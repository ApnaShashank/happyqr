const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "src", "components", "QRGenerator.tsx");
let src = fs.readFileSync(filePath, "utf8");
const nl = src.includes("\r\n") ? "\r\n" : "\n";

function replaceExact(target, replacement, label) {
  const tNorm = target.replace(/\r?\n/g, nl);
  const rNorm = replacement.replace(/\r?\n/g, nl);
  if (!src.includes(tNorm)) {
    throw new Error(`Target not found for [${label}]`);
  }
  src = src.replace(tNorm, rNorm);
  console.log(`✓ ${label}`);
}

// 1. Imports
replaceExact(
  `  Copy,
  Download,
  Share2,
  Sparkles
} from "lucide-react";`,
  `  Copy,
  Download,
  Share2,
  Sparkles,
  MessageSquare,
  Star,
  IndianRupee,
  MapPin,
  Calendar,
  Smartphone,
  Globe,
  Utensils,
  Ticket,
  ScanLine,
  FileDown,
  AlertTriangle,
  X
} from "lucide-react";
import jsQR from "jsqr";
import { jsPDF } from "jspdf";
import { track } from "@/lib/track";
import {
  QR_TEMPLATES,
  QRTemplate,
  ModulePatternType,
  CornerOuterType,
  CornerInnerType,
  TemplateCategory,
} from "@/data/templates";
import {
  CURATED_PALETTES,
  GRADIENT_PRESETS,
  checkQRContrast,
  FRAME_CATEGORIES,
  FRAME_CATALOG,
  PATTERN_CATALOG,
  OUTER_EYE_CATALOG,
  INNER_EYE_CATALOG,
  drawModuleOnCanvas,
  drawOuterEyeOnCanvas,
  drawInnerEyeOnCanvas,
  getModuleSVGElement,
  getOuterEyeSVG,
  getInnerEyeSVG,
  renderPatternPreviewSVG,
  renderOuterEyePreviewSVG,
  renderInnerEyePreviewSVG,
} from "@/lib/qrEngine";`,
  "Imports"
);

// 2. Props & CustomQRStyle types
replaceExact(
  `  initialContentType?: "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio";
  initialOpenSection?: "content" | "shapes" | "colors" | "logo" | "frame" | null;
}

interface CustomQRStyle {
  moduleType: "squares" | "dots" | "rounded" | "diamonds" | "stars" | "lines" | "crosses" | "fluid" | "heart";
  cornerOuter: "squares" | "rounded" | "circle" | "leaf" | "shield" | "flower";
  cornerInner: "squares" | "rounded" | "circle" | "leaf" | "diamond";`,
  `  initialContentType?: "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio" | "sms" | "whatsapp" | "google-review" | "upi" | "location" | "event" | "app-store" | "social-media" | "menu" | "coupon";
  initialOpenSection?: "content" | "shapes" | "colors" | "logo" | "frame" | null;
  initialFrameStyle?: string;
  initialTemplateId?: string;
}

interface CustomQRStyle {
  moduleType: ModulePatternType;
  cornerOuter: CornerOuterType;
  cornerInner: CornerInnerType;`,
  "Props & Module/Eye Types"
);

replaceExact(
  `  frameStyle: "none" | "banner-bottom" | "banner-top" | "bubble-bottom" | "bubble-top" | "elegant-border" | "corners-only" | "phone-bezel" | "clipboard" | "shopping-bag" | "tag-pendant" | "circular-ring" | "dashed-border" | "double-border" | "book-cover" | "coffee-cup" | "envelope-mail" | "shield-badge" | "ticket-coupon" | "laptop-monitor" | "heart-love" | "star-sparkle" | "gift-box" | "neon-glow" | "gradient-burst" | "polaroid" | "ornamental" | "sunburst" | "circuit-board" | "floral-wreath" | "retro-tv" | "paint-splash" | "trophy";
  frameColor: string;
  marginSize: number;
  downloadSize: 256 | 512 | 1024 | 2048;`,
  `  frameStyle: string;
  frameColor: string;
  marginSize: number;
  downloadSize: 512 | 1024 | 2048 | 4096;`,
  "FrameStyle & DownloadSize"
);

// 3. Function signature & states
replaceExact(
  `export default function QRGenerator({
  onGenerate,
  showToast,
  userEmail,
  onLoginClick,
  initialContentType,
  initialOpenSection,
}: QRGeneratorProps) {`,
  `export default function QRGenerator({
  onGenerate,
  showToast,
  userEmail,
  onLoginClick,
  initialContentType,
  initialOpenSection,
  initialFrameStyle,
  initialTemplateId,
}: QRGeneratorProps) {`,
  "Component Signature"
);

replaceExact(
  `  // Content formats inputs states
  const [contentType, setContentType] = useState<"url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio">(
    initialContentType || "url"
  );`,
  `  // Content formats inputs states
  const [contentType, setContentType] = useState<NonNullable<QRGeneratorProps["initialContentType"]>>(
    initialContentType || "url"
  );
  const [smsPhone, setSmsPhone] = useState("");
  const [smsBody, setSmsBody] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [waMessage, setWaMessage] = useState("Hi! I scanned your QR code.");
  const [googleReviewUrl, setGoogleReviewUrl] = useState("");
  const [upiId, setUpiId] = useState("");
  const [upiName, setUpiName] = useState("");
  const [upiAmount, setUpiAmount] = useState("");
  const [locQuery, setLocQuery] = useState("");
  const [evTitle, setEvTitle] = useState("");
  const [evStart, setEvStart] = useState("");
  const [evEnd, setEvEnd] = useState("");
  const [evLocation, setEvLocation] = useState("");
  const [appPlatform, setAppPlatform] = useState<"play" | "ios">("play");
  const [appPlayUrl, setAppPlayUrl] = useState("");
  const [appIosUrl, setAppIosUrl] = useState("");
  const [socialPlatform, setSocialPlatform] = useState<"instagram" | "youtube" | "linkedin" | "x">("instagram");
  const [socialHandle, setSocialHandle] = useState("");
  const [menuUrl, setMenuUrl] = useState("");
  const [couponCode, setCouponCode] = useState("WELCOME20");
  const [couponOffer, setCouponOffer] = useState("Get 20% OFF your next order");

  // Scannability & template states
  const [selfScanPassed, setSelfScanPassed] = useState(true);
  const [selfScanError, setSelfScanError] = useState<string | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(initialTemplateId || null);
  const [templateCategory, setTemplateCategory] = useState<"Trending" | TemplateCategory>("Trending");
  const [frameCategoryTab, setFrameCategoryTab] = useState<string>("All");
  const [testScanOpen, setTestScanOpen] = useState(false);
  const [cameraScanResult, setCameraScanResult] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);`,
  "Extended Content & Scannability States"
);

// 4. PNG_SIZES
replaceExact(
  `  const PNG_SIZES = [256, 512, 1024, 2048] as const;`,
  `  const PNG_SIZES = [512, 1024, 2048, 4096] as const;`,
  "PNG_SIZES"
);

// 5. Replace localStorage limit system with DB-backed /api/check-limit
replaceExact(
  `  // Load limits from localStorage
  const getUserRole = useCallback((): "anon" | "free" | "pro" => {
    if (!userEmail) return "anon";
    if (typeof window === "undefined") return "free";
    try {
      const rolesMap = JSON.parse(localStorage.getItem("happyqr_user_roles") || "{}");
      return rolesMap[userEmail] || "free";
    } catch {
      return "free";
    }
  }, [userEmail]);

  const getLimit = useCallback((role: "anon" | "free" | "pro", type: "single" | "bulk" | "poster"): number => {
    if (typeof window === "undefined") {
      if (role === "anon") return type === "single" ? 3 : 0;
      if (role === "free") return type === "single" ? 10 : type === "bulk" ? 5 : 2;
      return type === "single" ? 100 : type === "bulk" ? 100 : 10;
    }
    const key = \`happyqr_limit_\${type}_\${role}\`;
    const val = localStorage.getItem(key);
    if (val !== null) return Number(val);
    
    // Fallbacks
    if (role === "anon") {
      if (type === "single") {
        return Number(localStorage.getItem("happyqr_limit_anon") || "3");
      }
      return 0;
    }
    if (role === "free") {
      return type === "single" ? 10 : type === "bulk" ? 5 : 2;
    }
    return type === "single" ? 100 : type === "bulk" ? 100 : 10;
  }, []);

  const getDailyUsage = useCallback((type: "single" | "bulk" | "poster"): number => {
    if (!userEmail || typeof window === "undefined") return 0;
    try {
      const today = new Date().toISOString().split("T")[0];
      const usageObj = JSON.parse(localStorage.getItem("happyqr_daily_usage") || "{}");
      return usageObj[userEmail]?.[today]?.[type] || 0;
    } catch {
      return 0;
    }
  }, [userEmail]);

  const incrementDailyUsage = useCallback((type: "single" | "bulk" | "poster", amount: number = 1) => {
    if (!userEmail || typeof window === "undefined") return;
    try {
      const today = new Date().toISOString().split("T")[0];
      const usageObj = JSON.parse(localStorage.getItem("happyqr_daily_usage") || "{}");
      if (!usageObj[userEmail]) usageObj[userEmail] = {};
      if (!usageObj[userEmail][today]) usageObj[userEmail][today] = {};
      const current = usageObj[userEmail][today][type] || 0;
      usageObj[userEmail][today][type] = current + amount;
      localStorage.setItem("happyqr_daily_usage", JSON.stringify(usageObj));
    } catch (e) {
      console.error(e);
    }
  }, [userEmail]);

  const getAnonGenCount = (): number => {
    if (typeof window === "undefined") return 0;
    return Number(localStorage.getItem("happyqr_anon_generations") || "0");
  };

  const incrementAnonGenCount = () => {
    localStorage.setItem("happyqr_anon_generations", String(getAnonGenCount() + 1));
  };

  const currentRole = getUserRole();
  const limitMax = getLimit(currentRole, "single");
  const currentGenCount = currentRole === "anon" ? getAnonGenCount() : getDailyUsage("single");
  const isLimitReached = currentGenCount >= limitMax;

  const getLimitToastMessage = (): string => {
    const role = getUserRole();
    if (role === "anon") {
      return "Anonymous limit reached. Please login to generate more QR codes.";
    }
    if (role === "free") {
      return \`Daily limit reached for Free users (\${getLimit("free", "single")} per day). Please upgrade to PRO.\`;
    }
    return \`Daily limit reached for PRO users (\${getLimit("pro", "single")} per day).\`;
  };

  const handleUpgradeToProDirectly = () => {
    if (!userEmail) return;
    try {
      const rolesMap = JSON.parse(localStorage.getItem("happyqr_user_roles") || "{}");
      rolesMap[userEmail] = "pro";
      localStorage.setItem("happyqr_user_roles", JSON.stringify(rolesMap));
      showToast("Upgraded to PRO! Daily limits updated.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch {
      showToast("Upgrade failed.", "error");
    }
  };`,
  `  // DB-enforced limit state via /api/check-limit
  const [currentRole, setCurrentRole] = useState<"anon" | "free" | "pro">(userEmail ? "free" : "anon");
  const [limitMax, setLimitMax] = useState<number>(userEmail ? 10 : 3);
  const [currentGenCount, setCurrentGenCount] = useState<number>(0);
  const [isLimitReached, setIsLimitReached] = useState<boolean>(false);
  const [limitToastMessage, setLimitToastMessage] = useState<string>("Limit reached.");

  const refreshServerLimit = useCallback(async () => {
    try {
      const res = await fetch("/api/check-limit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature: "single" }),
      });
      const d = await res.json();
      if (d.tier) setCurrentRole(d.tier);
      if (typeof d.limit === "number") setLimitMax(d.limit);
      if (typeof d.used === "number") setCurrentGenCount(d.used);
      setIsLimitReached(d.allowed === false);
      if (d.reason) setLimitToastMessage(d.reason);
    } catch {
      // ignore network error
    }
  }, []);

  useEffect(() => {
    refreshServerLimit();
  }, [userEmail, refreshServerLimit]);

  const getUserRole = useCallback(() => currentRole, [currentRole]);
  const getLimitToastMessage = () => limitToastMessage;`,
  "DB-Enforced Limits"
);

// 6. Template application + initialFrameStyle + initialTemplateId
replaceExact(
  `  // Compile inputs states into the main text string reactively`,
  `  const applyTemplate = useCallback((tpl: QRTemplate) => {
    setActiveTemplateId(tpl.id);
    setCustomStyle((prev) => ({
      ...prev,
      moduleType: tpl.moduleShape,
      cornerOuter: tpl.cornerOuter,
      cornerInner: tpl.cornerInner,
      fgStyle: tpl.gradient ? "gradient" : "solid",
      gradientStart: tpl.gradient?.start || tpl.fgColor,
      gradientEnd: tpl.gradient?.end || tpl.fgColor,
      gradientType: tpl.gradient?.type || "linear",
      gradientDir: tpl.gradient?.dir === "to-r" ? "horizontal" : tpl.gradient?.dir === "to-b" ? "vertical" : "diagonal",
      frameStyle: tpl.frameStyle,
      frameColor: tpl.frameColor,
      labelText: tpl.ctaText,
      labelColor: "#ffffff",
      logoRadius: tpl.logoShape === "circle" ? 24 : tpl.logoShape === "rounded" ? 10 : 0,
    }));
    setSettings((prev) => ({
      ...prev,
      fgColor: tpl.fgColor,
      bgColor: tpl.bgColor,
    }));
    setFgHex(tpl.fgColor);
    setBgHex(tpl.bgColor);
    showToast(\`Applied "\${tpl.name}" template!\`, "success");
  }, [showToast]);

  useEffect(() => {
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const tplParam = initialTemplateId || params?.get("template");
    if (tplParam) {
      const found = QR_TEMPLATES.find((t) => t.id === tplParam);
      if (found) applyTemplate(found);
    } else if (initialFrameStyle) {
      const fMeta = FRAME_CATALOG.find((f) => f.id === initialFrameStyle);
      setCustomStyle((prev) => ({
        ...prev,
        frameStyle: initialFrameStyle,
        labelText: fMeta?.defaultCta || prev.labelText || "SCAN ME",
      }));
    }
  }, [initialTemplateId, initialFrameStyle, applyTemplate]);

  // Compile inputs states into the main text string reactively`,
  "Template Application & Initial Props"
);

// 7. Compile text for all 18 content types
replaceExact(
  `    } else if (contentType === "pdf") {
      setText(pdfUrl || "https://happyqr.vercel.app/mock-pdf");
    } else if (contentType === "audio") {
      setText(audioUrl || "https://happyqr.vercel.app/mock-audio");
    }
  }, [
    contentType,
    urlVal,
    textVal,
    emailVal,
    emailSubject,
    emailBody,
    phoneVal,
    wifiSsid,
    wifiPassword,
    wifiSecurity,
    vFirstName,
    vLastName,
    vPhone,
    vEmail,
    vOrg,
    vWebsite,
    pdfUrl,
    audioUrl
  ]);`,
  `    } else if (contentType === "pdf") {
      setText(pdfUrl || "https://happyqr.vercel.app/sample-menu.pdf");
    } else if (contentType === "audio") {
      setText(audioUrl || "https://happyqr.vercel.app/sample-audio.mp3");
    } else if (contentType === "sms") {
      setText(smsPhone ? \`SMSTO:\${smsPhone}:\${smsBody}\` : "");
    } else if (contentType === "whatsapp") {
      const digits = waPhone.replace(/\\D/g, "");
      setText(digits ? \`https://wa.me/\${digits}?text=\${encodeURIComponent(waMessage)}\` : "");
    } else if (contentType === "google-review") {
      setText(googleReviewUrl || "");
    } else if (contentType === "upi") {
      if (upiId) {
        const amtPart = upiAmount ? \`&am=\${encodeURIComponent(upiAmount)}\` : "";
        setText(\`upi://pay?pa=\${encodeURIComponent(upiId)}&pn=\${encodeURIComponent(upiName || "Merchant")}\${amtPart}&cu=INR\`);
      } else {
        setText("");
      }
    } else if (contentType === "location") {
      if (locQuery.trim()) {
        setText(locQuery.startsWith("http") ? locQuery : \`https://maps.google.com/?q=\${encodeURIComponent(locQuery)}\`);
      } else {
        setText("");
      }
    } else if (contentType === "event") {
      if (evTitle.trim()) {
        const fmt = (d: string) => d ? d.replace(/[-:]/g, "") + "00" : "";
        setText(\`BEGIN:VEVENT\\nSUMMARY:\${evTitle}\\nDTSTART:\${fmt(evStart)}\\nDTEND:\${fmt(evEnd)}\\nLOCATION:\${evLocation}\\nEND:VEVENT\`);
      } else {
        setText("");
      }
    } else if (contentType === "app-store") {
      setText(appPlatform === "play" ? appPlayUrl : appIosUrl);
    } else if (contentType === "social-media") {
      if (socialHandle.trim()) {
        if (socialHandle.startsWith("http")) setText(socialHandle);
        else {
          const clean = socialHandle.replace(/^@/, "");
          const base =
            socialPlatform === "instagram" ? "https://instagram.com/" :
            socialPlatform === "youtube" ? "https://youtube.com/@" :
            socialPlatform === "linkedin" ? "https://linkedin.com/in/" :
            "https://x.com/";
          setText(base + clean);
        }
      } else {
        setText("");
      }
    } else if (contentType === "menu") {
      setText(menuUrl || "");
    } else if (contentType === "coupon") {
      setText(couponCode ? \`COUPON: \${couponCode} — \${couponOffer}\` : "");
    }
  }, [
    contentType, urlVal, textVal, emailVal, emailSubject, emailBody, phoneVal,
    wifiSsid, wifiPassword, wifiSecurity, vFirstName, vLastName, vPhone, vEmail,
    vOrg, vWebsite, pdfUrl, audioUrl, smsPhone, smsBody, waPhone, waMessage,
    googleReviewUrl, upiId, upiName, upiAmount, locQuery, evTitle, evStart, evEnd,
    evLocation, appPlatform, appPlayUrl, appIosUrl, socialPlatform, socialHandle,
    menuUrl, couponCode, couponOffer
  ]);`,
  "18 Content Types Compilation"
);

// 8. Enforce Error Correction H whenever logoPreview is present + add new frame bounding boxes
replaceExact(
  `      const qr = QRCode.create(text, { errorCorrectionLevel: customStyle.errorCorrection });`,
  `      const effectiveLevel = logoPreview ? "H" : customStyle.errorCorrection;
      const qr = QRCode.create(text, { errorCorrectionLevel: effectiveLevel });`,
  "Enforce Error Correction H with Logo"
);

replaceExact(
  `      } else if (customStyle.frameStyle === "trophy") {
        extraTop = baseQRSize * 0.16;
        extraBottom = baseQRSize * 0.14;
        extraLeft = baseQRSize * 0.08;
        extraRight = baseQRSize * 0.08;
      }`,
  `      } else if (customStyle.frameStyle === "trophy") {
        extraTop = baseQRSize * 0.16;
        extraBottom = baseQRSize * 0.14;
        extraLeft = baseQRSize * 0.08;
        extraRight = baseQRSize * 0.08;
      } else if (
        customStyle.frameStyle === "minimal-bottom-dark" ||
        customStyle.frameStyle === "minimal-bottom-light" ||
        customStyle.frameStyle === "speech-bubble-bottom"
      ) {
        extraTop = baseQRSize * 0.04;
        extraBottom = baseQRSize * 0.17;
        extraLeft = baseQRSize * 0.04;
        extraRight = baseQRSize * 0.04;
      } else if (
        customStyle.frameStyle === "minimal-top-dark" ||
        customStyle.frameStyle === "minimal-top-light"
      ) {
        extraTop = baseQRSize * 0.17;
        extraBottom = baseQRSize * 0.04;
        extraLeft = baseQRSize * 0.04;
        extraRight = baseQRSize * 0.04;
      } else if (
        customStyle.frameStyle === "pay-here-upi" ||
        customStyle.frameStyle === "wifi-here" ||
        customStyle.frameStyle === "menu-tent" ||
        customStyle.frameStyle === "follow-us-social" ||
        customStyle.frameStyle === "review-us-stars" ||
        customStyle.frameStyle === "sticker-dashed-pill" ||
        customStyle.frameStyle === "sticker-rounded-blob" ||
        customStyle.frameStyle === "sticker-badge-dash" ||
        customStyle.frameStyle === "sticker-corner-tab"
      ) {
        extraTop = baseQRSize * 0.10;
        extraBottom = baseQRSize * 0.18;
        extraLeft = baseQRSize * 0.07;
        extraRight = baseQRSize * 0.07;
      }`,
  "New Frame Bounding Boxes"
);

// 9. Replace module drawing loop & finder eye loops with unified qrEngine calls (15 patterns, 10 outer eyes, 8 inner eyes)
replaceExact(
  `          if (modules.get(r, c)) {
            const x = startX + c * cellSize;
            const y = startY + r * cellSize;

            if (customStyle.moduleType === "squares") {
              ctx.fillRect(x, y, cellSize + 0.5, cellSize + 0.5);
            } else if (customStyle.moduleType === "dots") {
              ctx.beginPath();
              ctx.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.4, 0, 2 * Math.PI);
              ctx.fill();
            } else if (customStyle.moduleType === "rounded") {
              drawRoundedRect(ctx, x, y, cellSize, cellSize, cellSize * 0.28);
            } else if (customStyle.moduleType === "diamonds") {
              ctx.beginPath();
              ctx.moveTo(x + cellSize / 2, y);
              ctx.lineTo(x + cellSize, y + cellSize / 2);
              ctx.lineTo(x + cellSize / 2, y + cellSize);
              ctx.lineTo(x, y + cellSize / 2);
              ctx.closePath();
              ctx.fill();
            } else if (customStyle.moduleType === "stars") {
              drawStar(ctx, x + cellSize / 2, y + cellSize / 2, 5, cellSize * 0.48, cellSize * 0.2);
            } else if (customStyle.moduleType === "lines") {
              ctx.fillRect(x + cellSize * 0.15, y, cellSize * 0.7, cellSize);
            } else if (customStyle.moduleType === "crosses") {
              ctx.fillRect(x + cellSize * 0.375, y, cellSize * 0.25, cellSize);
              ctx.fillRect(x, y + cellSize * 0.375, cellSize, cellSize * 0.25);
            } else if (customStyle.moduleType === "fluid") {
              ctx.beginPath();
              ctx.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.58, 0, 2 * Math.PI);
              ctx.fill();
            } else if (customStyle.moduleType === "heart") {
              ctx.beginPath();
              const hx = x + cellSize / 2;
              const hy = y + cellSize * 0.15;
              const hW = cellSize * 0.8;
              const hH = cellSize * 0.85;
              ctx.moveTo(hx, hy + hH * 0.3);
              ctx.bezierCurveTo(hx - hW * 0.45, hy - hH * 0.15, hx - hW * 0.65, hy + hH * 0.45, hx, hy + hH);
              ctx.bezierCurveTo(hx + hW * 0.65, hy + hH * 0.45, hx + hW * 0.45, hy - hH * 0.15, hx, hy + hH * 0.3);
              ctx.closePath();
              ctx.fill();
            }
          }`,
  `          if (modules.get(r, c)) {
            const x = startX + c * cellSize;
            const y = startY + r * cellSize;
            drawModuleOnCanvas(
              ctx,
              customStyle.moduleType,
              x,
              y,
              cellSize,
              r,
              c,
              (dr, dc) => {
                const nr = r + dr;
                const nc = c + dc;
                return nr >= 0 && nr < N && nc >= 0 && nc < N && Boolean(modules.get(nr, nc));
              }
            );
          }`,
  "Unified 15-Pattern Canvas Loop"
);

replaceExact(
  `      finders.forEach((f) => {
        const x = startX + f.c * cellSize;
        const y = startY + f.r * cellSize;
        const size = 7 * cellSize;

        ctx.lineWidth = cellSize;
        ctx.strokeStyle = fgStyle;

        if (customStyle.cornerOuter === "squares") {
          ctx.strokeRect(x + cellSize / 2, y + cellSize / 2, size - cellSize, size - cellSize);
        } else if (customStyle.cornerOuter === "rounded") {
          ctx.beginPath();
          const r = cellSize * 1.5;
          ctx.roundRect(x + cellSize / 2, y + cellSize / 2, size - cellSize, size - cellSize, r);
          ctx.stroke();
        } else if (customStyle.cornerOuter === "circle") {
          ctx.beginPath();
          ctx.arc(x + size / 2, y + size / 2, size / 2 - cellSize / 2, 0, 2 * Math.PI);
          ctx.stroke();
        } else if (customStyle.cornerOuter === "leaf") {
          ctx.beginPath();
          const r = size - cellSize;
          ctx.roundRect(x + cellSize / 2, y + cellSize / 2, r, r, [cellSize * 2.5, 0, cellSize * 2.5, 0]);
          ctx.stroke();
        } else if (customStyle.cornerOuter === "shield") {
          const r = size - cellSize;
          const left = x + cellSize / 2;
          const top = y + cellSize / 2;
          const cx = left + r / 2;
          ctx.beginPath();
          ctx.moveTo(left, top);
          ctx.lineTo(left + r, top);
          ctx.lineTo(left + r, top + r * 0.5);
          ctx.quadraticCurveTo(left + r, top + r * 0.85, cx, top + r);
          ctx.quadraticCurveTo(left, top + r * 0.85, left, top + r * 0.5);
          ctx.closePath();
          ctx.stroke();
        } else if (customStyle.cornerOuter === "flower") {
          const r = size - cellSize;
          const left = x + cellSize / 2;
          const top = y + cellSize / 2;
          const cx = left + r / 2;
          const cy = top + r / 2;
          const outerR = r / 2;
          ctx.beginPath();
          for (let angle = 0; angle < 2 * Math.PI + 0.05; angle += 0.05) {
            const petalFactor = 0.15;
            const currentR = outerR * (1 - petalFactor + petalFactor * Math.cos(8 * angle));
            const px = cx + currentR * Math.cos(angle);
            const py = cy + currentR * Math.sin(angle);
            if (angle === 0) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.closePath();
          ctx.stroke();
        }

        ctx.fillStyle = fgStyle;
        const dotOffset = 2 * cellSize;
        const dotSize = 3 * cellSize;

        if (customStyle.cornerInner === "squares") {
          ctx.fillRect(x + dotOffset, y + dotOffset, dotSize, dotSize);
        } else if (customStyle.cornerInner === "rounded") {
          ctx.beginPath();
          ctx.roundRect(x + dotOffset, y + dotOffset, dotSize, dotSize, cellSize * 0.75);
          ctx.fill();
        } else if (customStyle.cornerInner === "circle") {
          ctx.beginPath();
          ctx.arc(x + size / 2, y + size / 2, dotSize / 2, 0, 2 * Math.PI);
          ctx.fill();
        } else if (customStyle.cornerInner === "leaf") {
          ctx.beginPath();
          ctx.roundRect(x + dotOffset, y + dotOffset, dotSize, dotSize, [cellSize * 1.2, 0, cellSize * 1.2, 0]);
          ctx.fill();
        } else if (customStyle.cornerInner === "diamond") {
          ctx.beginPath();
          ctx.moveTo(x + size / 2, y + dotOffset);
          ctx.lineTo(x + dotOffset + dotSize, y + size / 2);
          ctx.lineTo(x + size / 2, y + dotOffset + dotSize);
          ctx.lineTo(x + dotOffset, y + size / 2);
          ctx.closePath();
          ctx.fill();
        }
      });`,
  `      finders.forEach((f) => {
        const x = startX + f.c * cellSize;
        const y = startY + f.r * cellSize;
        const size = 7 * cellSize;
        ctx.strokeStyle = fgStyle;
        ctx.fillStyle = fgStyle;
        drawOuterEyeOnCanvas(ctx, customStyle.cornerOuter, x, y, size, cellSize);
        drawInnerEyeOnCanvas(ctx, customStyle.cornerInner, x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, cellSize);
      });`,
  "Unified 10 Outer & 8 Inner Eyes Canvas Loop"
);

// 10. Always draw frames even if labelText is empty (default to frame's CTA) + add 14 new frames + jsQR self-decode
replaceExact(
  `      if (customStyle.frameStyle !== "none" && customStyle.labelText.trim()) {`,
  `      if (customStyle.frameStyle !== "none") {
        const activeFrameMeta = FRAME_CATALOG.find((f) => f.id === customStyle.frameStyle);
        const ctaText = (customStyle.labelText || activeFrameMeta?.defaultCta || "SCAN ME").trim();
        const drawAutoFitCTA = (txt: string, cx: number, cy: number, maxW: number, color: string, baseSz?: number) => {
          let sz = Math.round((baseSz || customStyle.labelFontSize) * (baseQRSize / 512));
          ctx.font = \`bold \${sz}px \${customStyle.labelFont}\`;
          while (sz > 10 && ctx.measureText(txt).width > maxW) {
            sz -= 1;
            ctx.font = \`bold \${sz}px \${customStyle.labelFont}\`;
          }
          ctx.fillStyle = color;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(txt, cx, cy);
        };`,
  "Frame Rendering Always Active + AutoFit CTA"
);

replaceExact(
  `          ctx.fillText(customStyle.labelText, canvasW / 2, canvasH - extraBottom / 2 + 4);
        }
      }`,
  `          ctx.fillText(ctaText, canvasW / 2, canvasH - extraBottom / 2 + 4);
        } else if (customStyle.frameStyle === "minimal-bottom-dark" || customStyle.frameStyle === "minimal-bottom-light") {
          const isLight = customStyle.frameStyle === "minimal-bottom-light";
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(4, baseQRSize * 0.012);
          ctx.beginPath();
          ctx.roundRect(6, 6, canvasW - 12, canvasH - 12, 18);
          ctx.stroke();
          ctx.fillStyle = isLight ? "#f8fafc" : customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(10, canvasH - extraBottom + 4, canvasW - 20, extraBottom - 12, [0, 0, 12, 12]);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, canvasH - extraBottom / 2, canvasW - 40, isLight ? customStyle.frameColor : "#ffffff", 26);
        } else if (customStyle.frameStyle === "minimal-top-dark" || customStyle.frameStyle === "minimal-top-light") {
          const isLight = customStyle.frameStyle === "minimal-top-light";
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(4, baseQRSize * 0.012);
          ctx.beginPath();
          ctx.roundRect(6, 6, canvasW - 12, canvasH - 12, 18);
          ctx.stroke();
          ctx.fillStyle = isLight ? "#f8fafc" : customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(10, 10, canvasW - 20, extraTop - 14, [12, 12, 0, 0]);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, extraTop / 2 + 2, canvasW - 40, isLight ? customStyle.frameColor : "#ffffff", 26);
        } else if (customStyle.frameStyle === "speech-bubble-bottom") {
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(5, baseQRSize * 0.014);
          ctx.beginPath();
          ctx.roundRect(8, 8, canvasW - 16, canvasH - extraBottom * 0.85, 22);
          ctx.stroke();
          ctx.fillStyle = customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(canvasW * 0.16, canvasH - extraBottom * 0.82, canvasW * 0.68, extraBottom * 0.68, 999);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, canvasH - extraBottom * 0.48, canvasW * 0.6, "#ffffff", 24);
        } else if (customStyle.frameStyle === "pay-here-upi" || customStyle.frameStyle === "wifi-here" || customStyle.frameStyle === "menu-tent" || customStyle.frameStyle === "follow-us-social") {
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(6, baseQRSize * 0.016);
          ctx.beginPath();
          ctx.roundRect(8, 8, canvasW - 16, canvasH - 16, 20);
          ctx.stroke();
          // Top header badge
          ctx.fillStyle = customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(canvasW * 0.25, 0, canvasW * 0.5, extraTop * 0.72, 10);
          ctx.fill();
          const topLabel =
            customStyle.frameStyle === "pay-here-upi" ? "UPI / BHIM" :
            customStyle.frameStyle === "wifi-here" ? "FREE WIFI" :
            customStyle.frameStyle === "menu-tent" ? "DIGITAL MENU" : "CONNECT";
          drawAutoFitCTA(topLabel, canvasW / 2, extraTop * 0.36, canvasW * 0.45, "#ffffff", 16);
          // Bottom CTA bar
          ctx.fillStyle = customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(12, canvasH - extraBottom + 6, canvasW - 24, extraBottom - 16, 12);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, canvasH - extraBottom / 2, canvasW - 48, "#ffffff", 26);
        } else if (customStyle.frameStyle === "review-us-stars") {
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(6, baseQRSize * 0.016);
          ctx.beginPath();
          ctx.roundRect(8, 8, canvasW - 16, canvasH - 16, 20);
          ctx.stroke();
          // 5 stars at top
          const starY = extraTop * 0.45;
          const starGap = baseQRSize * 0.07;
          for (let sIdx = -2; sIdx <= 2; sIdx++) {
            drawStar(ctx, canvasW / 2 + sIdx * starGap, starY, 5, baseQRSize * 0.025, baseQRSize * 0.011);
          }
          ctx.fillStyle = customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(12, canvasH - extraBottom + 6, canvasW - 24, extraBottom - 16, 12);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, canvasH - extraBottom / 2, canvasW - 48, "#ffffff", 26);
        } else if (customStyle.frameStyle.startsWith("sticker-")) {
          ctx.save();
          ctx.strokeStyle = customStyle.frameColor;
          ctx.lineWidth = Math.max(5, baseQRSize * 0.014);
          if (customStyle.frameStyle === "sticker-dashed-pill" || customStyle.frameStyle === "sticker-badge-dash") {
            ctx.setLineDash([14, 10]);
          }
          const radius = customStyle.frameStyle === "sticker-rounded-blob" ? 42 : 24;
          ctx.beginPath();
          ctx.roundRect(10, 10, canvasW - 20, canvasH - 20, radius);
          ctx.stroke();
          ctx.restore();
          ctx.fillStyle = customStyle.frameColor;
          ctx.beginPath();
          ctx.roundRect(canvasW * 0.14, canvasH - extraBottom + 8, canvasW * 0.72, extraBottom - 18, 999);
          ctx.fill();
          drawAutoFitCTA(ctaText, canvasW / 2, canvasH - extraBottom / 2, canvasW * 0.64, "#ffffff", 24);
        }
      }`,
  "New 14 Frame Canvas Renderers"
);

// 11. Run jsQR self-decode right after canvas.toDataURL
replaceExact(
  `      setQrDataUrl(canvas.toDataURL("image/png"));`,
  `      setQrDataUrl(canvas.toDataURL("image/png"));
      try {
        const imgData = ctx.getImageData(0, 0, canvasW, canvasH);
        const decoded = jsQR(imgData.data, canvasW, canvasH, { inversionAttempts: "attemptBoth" });
        if (decoded && decoded.data) {
          setSelfScanPassed(true);
          setSelfScanError(null);
        } else {
          setSelfScanPassed(false);
          setSelfScanError("This design could not be read back — try stronger contrast or a simpler pattern");
        }
      } catch {
        setSelfScanPassed(true);
        setSelfScanError(null);
      }`,
  "jsQR Canvas Self-Decode Verification"
);

// 12. Update PNG, SVG (custom shapes/eyes/frames/CTA!), and add PDF export + Test Scan handlers
replaceExact(
  `  const handleDownloadPNG = () => {
    if (isLimitReached) {
      showToast(getLimitToastMessage(), "error");
      if (getUserRole() === "anon") onLoginClick();
      return;
    }

    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = \`happyqr-\${Date.now()}.png\`;
    a.click();
    showToast("PNG downloaded!", "success");

    if (!userEmail) incrementAnonGenCount();
    else incrementDailyUsage("single");
    saveToHistory();
  };

  const handleDownloadSVG = async () => {
    if (isLimitReached) {
      showToast(getLimitToastMessage(), "error");
      if (getUserRole() === "anon") onLoginClick();
      return;
    }

    if (!text.trim()) return;
    try {
      const svgStr = await QRCode.toString(text, {
        type: "svg",
        width: customStyle.downloadSize,
        margin: Math.round(customStyle.marginSize / 10),
        color: { dark: settings.fgColor, light: customStyle.isTransparent ? "#00000000" : settings.bgColor },
        errorCorrectionLevel: customStyle.errorCorrection,
      });
      const blob = new Blob([svgStr], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = \`happyqr-\${Date.now()}.svg\`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("SVG downloaded!", "success");

      if (!userEmail) incrementAnonGenCount();
      else incrementDailyUsage("single");
      saveToHistory("svg", svgStr);
    } catch {
      showToast("SVG export failed.", "error");
    }
  };

  const handleCopyPNG = async () => {
    if (isLimitReached) {
      showToast(getLimitToastMessage(), "error");
      if (getUserRole() === "anon") onLoginClick();
      return;
    }

    if (!qrDataUrl) return;
    try {
      const res = await fetch(qrDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      showToast("QR image copied to clipboard!", "success");
      
      if (!userEmail) incrementAnonGenCount();
      else incrementDailyUsage("single");
    } catch {
      showToast("Copy failed — use download instead.", "error");
    }
  };`,
  `  const verifyAndProceedWithLimit = async (): Promise<boolean> => {
    if (!selfScanPassed) {
      showToast(selfScanError || "QR failed scannability check.", "error");
      return false;
    }
    try {
      const res = await fetch("/api/check-limit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature: "single" }),
      });
      const d = await res.json();
      if (d.allowed === false) {
        setIsLimitReached(true);
        setLimitToastMessage(d.reason || "Limit reached.");
        showToast(d.reason || "Limit reached.", "error");
        if (d.tier === "anon") onLoginClick();
        return false;
      }
      return true;
    } catch {
      return true;
    }
  };

  const handleDownloadPNG = async () => {
    if (!(await verifyAndProceedWithLimit())) return;
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = \`happyqr-\${contentType}-\${Date.now()}.png\`;
    a.click();
    showToast("PNG downloaded!", "success");
    track("generate_single", contentType);
    track("download_png", contentType, { size: customStyle.downloadSize });
    setTimeout(refreshServerLimit, 350);
    saveToHistory();
  };

  const handleDownloadSVG = async () => {
    if (!(await verifyAndProceedWithLimit())) return;
    if (!text.trim()) return;
    try {
      const effectiveLevel = logoPreview ? "H" : customStyle.errorCorrection;
      const qr = QRCode.create(text, { errorCorrectionLevel: effectiveLevel });
      const { modules } = qr;
      const N = modules.size;
      const baseSize = 512;
      const hasFrame = customStyle.frameStyle !== "none";
      const extraTop = hasFrame ? 48 : 0;
      const extraBottom = hasFrame ? 88 : 0;
      const extraSide = hasFrame ? 32 : 0;
      const svgW = baseSize + extraSide * 2;
      const svgH = baseSize + extraTop + extraBottom;
      const margin = Math.max(16, customStyle.marginSize);
      const qrGridSize = baseSize - margin * 2;
      const cellSize = qrGridSize / N;
      const startX = extraSide + margin;
      const startY = extraTop + margin;

      const fillRef = customStyle.fgStyle === "gradient" ? "url(#qrGrad)" : settings.fgColor;
      let defs = "";
      if (customStyle.fgStyle === "gradient") {
        if (customStyle.gradientType === "radial") {
          defs = \`<defs><radialGradient id="qrGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="\${customStyle.gradientStart}"/><stop offset="100%" stop-color="\${customStyle.gradientEnd}"/></radialGradient></defs>\`;
        } else {
          const x2 = customStyle.gradientDir === "vertical" ? "0%" : "100%";
          const y2 = customStyle.gradientDir === "horizontal" ? "0%" : "100%";
          defs = \`<defs><linearGradient id="qrGrad" x1="0%" y1="0%" x2="\${x2}" y2="\${y2}"><stop offset="0%" stop-color="\${customStyle.gradientStart}"/><stop offset="100%" stop-color="\${customStyle.gradientEnd}"/></linearGradient></defs>\`;
        }
      }

      let bodyEls = "";
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const isTL = r < 7 && c < 7;
          const isTR = r < 7 && c >= N - 7;
          const isBL = r >= N - 7 && c < 7;
          if (isTL || isTR || isBL) continue;
          if (!modules.get(r, c)) continue;
          bodyEls += getModuleSVGElement(
            customStyle.moduleType,
            startX + c * cellSize,
            startY + r * cellSize,
            cellSize,
            r,
            c,
            fillRef,
            (dr, dc) => {
              const nr = r + dr;
              const nc = c + dc;
              return nr >= 0 && nr < N && nc >= 0 && nc < N && Boolean(modules.get(nr, nc));
            }
          );
        }
      }

      const finders = [{ r: 0, c: 0 }, { r: 0, c: N - 7 }, { r: N - 7, c: 0 }];
      let eyeEls = "";
      finders.forEach((f) => {
        const fx = startX + f.c * cellSize;
        const fy = startY + f.r * cellSize;
        eyeEls += getOuterEyeSVG(customStyle.cornerOuter, fx, fy, 7 * cellSize, cellSize, fillRef);
        eyeEls += getInnerEyeSVG(customStyle.cornerInner, fx + 2 * cellSize, fy + 2 * cellSize, 3 * cellSize, cellSize, fillRef);
      });

      let frameEls = "";
      if (hasFrame) {
        const fMeta = FRAME_CATALOG.find((f) => f.id === customStyle.frameStyle);
        const cta = (customStyle.labelText || fMeta?.defaultCta || "SCAN ME").replace(/[<>&"]/g, "");
        frameEls = \`<rect x="6" y="6" width="\${svgW - 12}" height="\${svgH - 12}" rx="18" fill="none" stroke="\${customStyle.frameColor}" stroke-width="6"/><rect x="12" y="\${svgH - extraBottom + 6}" width="\${svgW - 24}" height="\${extraBottom - 16}" rx="12" fill="\${customStyle.frameColor}"/><text x="\${svgW / 2}" y="\${svgH - extraBottom / 2}" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="24" text-anchor="middle" dominant-baseline="central">\${cta}</text>\`;
      }

      const bgEl = customStyle.isTransparent
        ? ""
        : \`<rect width="\${svgW}" height="\${svgH}" fill="\${settings.bgColor}"/>\`;

      const svgStr = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${svgW} \${svgH}" width="\${svgW}" height="\${svgH}">\${defs}\${bgEl}\${frameEls}\${bodyEls}\${eyeEls}</svg>\`;
      const blob = new Blob([svgStr], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = \`happyqr-\${contentType}-\${Date.now()}.svg\`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("SVG downloaded!", "success");

      track("generate_single", contentType);
      track("download_svg", contentType);
      setTimeout(refreshServerLimit, 350);
      saveToHistory("svg", svgStr);
    } catch {
      showToast("SVG export failed.", "error");
    }
  };

  const handleDownloadPDF = async () => {
    if (!(await verifyAndProceedWithLimit())) return;
    if (!qrDataUrl || !canvasRef.current) return;
    try {
      const canvas = canvasRef.current;
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const aspect = canvas.height / canvas.width;
      const drawW = 130;
      const drawH = drawW * aspect;
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;
      pdf.addImage(qrDataUrl, "PNG", x, y, drawW, drawH);
      pdf.save(\`happyqr-\${contentType}-\${Date.now()}.pdf\`);
      showToast("Print-ready PDF downloaded!", "success");
      track("generate_single", contentType);
      track("download_pdf", contentType);
      setTimeout(refreshServerLimit, 350);
      saveToHistory();
    } catch {
      showToast("PDF export failed.", "error");
    }
  };

  const handleCopyPNG = async () => {
    if (!(await verifyAndProceedWithLimit())) return;
    if (!qrDataUrl) return;
    try {
      const res = await fetch(qrDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      showToast("QR image copied to clipboard!", "success");
      track("generate_single", contentType);
      setTimeout(refreshServerLimit, 350);
    } catch {
      showToast("Copy failed — use download instead.", "error");
    }
  };`,
  "PNG, Custom SVG, PDF Exports & DB Tracking"
);

// 13. Replace moduleShapes, outerShapes, innerDots with live mini-previews from qrEngine
replaceExact(
  `  const moduleShapes: { value: CustomQRStyle["moduleType"]; label: string; preview: React.ReactNode }[] = [`,
  `  const moduleShapes: { value: ModulePatternType; label: string; preview: React.ReactNode }[] = PATTERN_CATALOG.map((p) => ({
    value: p.id,
    label: p.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderPatternPreviewSVG(p.id) }} />,
  }));
  const _unusedModuleShapesLegacy: { value: any; label: string; preview: React.ReactNode }[] = [`,
  "Live 15-Pattern Picker Data"
);

replaceExact(
  `  const outerShapes: { value: CustomQRStyle["cornerOuter"]; label: string; preview: React.ReactNode }[] = [`,
  `  const outerShapes: { value: CornerOuterType; label: string; preview: React.ReactNode }[] = OUTER_EYE_CATALOG.map((o) => ({
    value: o.id,
    label: o.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderOuterEyePreviewSVG(o.id) }} />,
  }));
  const _unusedOuterShapesLegacy: { value: any; label: string; preview: React.ReactNode }[] = [`,
  "Live 10-Outer-Eye Picker Data"
);

replaceExact(
  `  const innerDots: { value: CustomQRStyle["cornerInner"]; label: string; preview: React.ReactNode }[] = [`,
  `  const innerDots: { value: CornerInnerType; label: string; preview: React.ReactNode }[] = INNER_EYE_CATALOG.map((inn) => ({
    value: inn.id,
    label: inn.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderInnerEyePreviewSVG(inn.id) }} />,
  }));
  const _unusedInnerDotsLegacy: { value: any; label: string; preview: React.ReactNode }[] = [`,
  "Live 8-Inner-Eye Picker Data"
);

// 14. Add Templates strip & clean up limit banner in JSX
replaceExact(
  `      {/* ── Main Generator Grid ── */}
      <div className="generator-grid fade-in">`,
  `      {/* ── One-Click Templates Gallery (Part A4) ── */}
      <div className="card" style={{ marginBottom: "24px", padding: "18px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Sparkles size={16} style={{ color: "var(--accent)" }} />
            <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>Quick Templates</strong>
            <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>24 scannable presets</span>
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {(["Trending", "Business", "Restaurant & Café", "Social Media", "Wedding & Events", "Sale & Festival"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={\`btn btn-sm \${templateCategory === cat ? "btn-primary" : "btn-ghost"}\`}
                style={{ fontSize: "12px", padding: "5px 10px" }}
                onClick={() => setTemplateCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "6px" }}>
          {QR_TEMPLATES.filter((t) => (templateCategory === "Trending" ? t.trending : t.category === templateCategory)).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => applyTemplate(tpl)}
              style={{
                minWidth: "152px",
                padding: "10px 12px",
                borderRadius: "12px",
                border: activeTemplateId === tpl.id ? "1.5px solid var(--accent)" : "1px solid var(--border-default)",
                background: activeTemplateId === tpl.id ? "var(--accent-tint)" : "var(--bg-input)",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ display: "inline-flex", gap: "4px" }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: tpl.fgColor, border: "1px solid rgba(255,255,255,0.2)" }} />
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: tpl.frameColor, border: "1px solid rgba(255,255,255,0.2)" }} />
                </span>
                {tpl.trending && <span style={{ fontSize: "10px", color: "var(--accent)", fontWeight: 700 }}>TRENDING</span>}
              </div>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {tpl.name}
              </span>
              <span style={{ fontSize: "11px", color: "var(--text-tertiary)" }}>
                {tpl.ctaText}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Generator Grid ── */}
      <div className="generator-grid fade-in">`,
  "Templates Gallery Strip"
);

replaceExact(
  `            {currentRole === "free" && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleUpgradeToProDirectly}
                style={{ height: "26px", fontSize: "11px", padding: "0 10px", background: "linear-gradient(135deg, #f59e0b, #d97706)", color: "#fff", border: "none" }}
              >
                Upgrade to PRO
              </button>
            )}`,
  `            {currentRole === "free" && (
              <a
                href="/pricing"
                className="btn btn-primary btn-sm"
                style={{ height: "26px", fontSize: "11px", padding: "0 10px" }}
              >
                View Pro Plan
              </a>
            )}`,
  "Limit Banner Pro Link"
);

// 15. Add 10 new QR format buttons & inputs in Section 1
replaceExact(
  `                    { id: "pdf", label: "PDF File", icon: <FileIcon size={20} /> },
                    { id: "audio", label: "Audio", icon: <Music size={20} /> },
                  ].map((item) => (`,
  `                    { id: "pdf", label: "PDF File", icon: <FileIcon size={20} /> },
                    { id: "audio", label: "Audio", icon: <Music size={20} /> },
                    { id: "sms", label: "SMS", icon: <MessageSquare size={20} /> },
                    { id: "whatsapp", label: "WhatsApp", icon: <MessageSquare size={20} /> },
                    { id: "google-review", label: "Review", icon: <Star size={20} /> },
                    { id: "upi", label: "UPI Pay", icon: <IndianRupee size={20} /> },
                    { id: "location", label: "Location", icon: <MapPin size={20} /> },
                    { id: "event", label: "Event", icon: <Calendar size={20} /> },
                    { id: "app-store", label: "App Store", icon: <Smartphone size={20} /> },
                    { id: "social-media", label: "Social", icon: <Globe size={20} /> },
                    { id: "menu", label: "Menu", icon: <Utensils size={20} /> },
                    { id: "coupon", label: "Coupon", icon: <Ticket size={20} /> },
                  ].map((item) => (`,
  "18 Format Switcher Buttons"
);

replaceExact(
  `                    {audioUrl && (
                      <div style={{ marginTop: 12, fontSize: 12, color: "var(--accent-green)", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                        Active: {audioName || "Audio track uploaded successfully"}
                      </div>
                    )}
                  </div>
                )}
              </div>`,
  `                    {audioUrl && (
                      <div style={{ marginTop: 12, fontSize: 12, color: "var(--accent-green)", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                        Active: {audioName || "Audio track uploaded successfully"}
                      </div>
                    )}
                  </div>
                )}

                {/* 9. SMS */}
                {contentType === "sms" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="sms-phone">Phone Number</label>
                      <input id="sms-phone" type="tel" className="form-input" placeholder="+91 98765 43210" value={smsPhone} onChange={(e) => setSmsPhone(e.target.value)} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="sms-body">Pre-filled SMS Message</label>
                      <textarea id="sms-body" className="form-textarea" placeholder="Hello, I would like to know more..." value={smsBody} onChange={(e) => setSmsBody(e.target.value)} />
                    </div>
                  </div>
                )}

                {/* 10. WHATSAPP */}
                {contentType === "whatsapp" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="wa-phone">WhatsApp Number (with country code)</label>
                      <input id="wa-phone" type="tel" className="form-input" placeholder="919876543210" value={waPhone} onChange={(e) => setWaPhone(e.target.value)} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="wa-msg">Pre-filled Chat Message</label>
                      <textarea id="wa-msg" className="form-textarea" placeholder="Hi! I scanned your QR code." value={waMessage} onChange={(e) => setWaMessage(e.target.value)} />
                    </div>
                  </div>
                )}

                {/* 11. GOOGLE REVIEW */}
                {contentType === "google-review" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="google-review-url">Google Review Link</label>
                    <input id="google-review-url" type="url" className="form-input" placeholder="https://g.page/r/your-business/review" value={googleReviewUrl} onChange={(e) => setGoogleReviewUrl(e.target.value)} />
                  </div>
                )}

                {/* 12. UPI PAYMENT */}
                {contentType === "upi" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="upi-id">UPI ID (VPA)</label>
                      <input id="upi-id" type="text" className="form-input" placeholder="yourname@okaxis or merchant@paytm" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
                    </div>
                    <div className="responsive-grid-2" style={{ gap: 10 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="upi-name">Payee / Shop Name</label>
                        <input id="upi-name" type="text" className="form-input" placeholder="Sharma Electronics" value={upiName} onChange={(e) => setUpiName(e.target.value)} />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="upi-amt">Amount (INR, optional)</label>
                        <input id="upi-amt" type="number" min="0" className="form-input" placeholder="e.g. 250" value={upiAmount} onChange={(e) => setUpiAmount(e.target.value)} />
                      </div>
                    </div>
                  </div>
                )}

                {/* 13. LOCATION */}
                {contentType === "location" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="loc-query">Google Maps Link or Latitude,Longitude</label>
                    <input id="loc-query" type="text" className="form-input" placeholder="28.6139,77.2090 or https://maps.app.goo.gl/..." value={locQuery} onChange={(e) => setLocQuery(e.target.value)} />
                  </div>
                )}

                {/* 14. EVENT */}
                {contentType === "event" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="ev-title">Event Title</label>
                      <input id="ev-title" type="text" className="form-input" placeholder="Annual Tech Meetup" value={evTitle} onChange={(e) => setEvTitle(e.target.value)} />
                    </div>
                    <div className="responsive-grid-2" style={{ gap: 10 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="ev-start">Start Date & Time</label>
                        <input id="ev-start" type="datetime-local" className="form-input" value={evStart} onChange={(e) => setEvStart(e.target.value)} />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="ev-end">End Date & Time</label>
                        <input id="ev-end" type="datetime-local" className="form-input" value={evEnd} onChange={(e) => setEvEnd(e.target.value)} />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="ev-loc">Venue / Location</label>
                      <input id="ev-loc" type="text" className="form-input" placeholder="Bengaluru Convention Center" value={evLocation} onChange={(e) => setEvLocation(e.target.value)} />
                    </div>
                  </div>
                )}

                {/* 15. APP STORE */}
                {contentType === "app-store" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" className={\`btn btn-sm \${appPlatform === "play" ? "btn-primary" : "btn-secondary"}\`} onClick={() => setAppPlatform("play")}>Google Play Store</button>
                      <button type="button" className={\`btn btn-sm \${appPlatform === "ios" ? "btn-primary" : "btn-secondary"}\`} onClick={() => setAppPlatform("ios")}>Apple App Store</button>
                    </div>
                    {appPlatform === "play" ? (
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="app-play">Play Store Link</label>
                        <input id="app-play" type="url" className="form-input" placeholder="https://play.google.com/store/apps/details?id=..." value={appPlayUrl} onChange={(e) => setAppPlayUrl(e.target.value)} />
                      </div>
                    ) : (
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="app-ios">App Store Link</label>
                        <input id="app-ios" type="url" className="form-input" placeholder="https://apps.apple.com/app/id..." value={appIosUrl} onChange={(e) => setAppIosUrl(e.target.value)} />
                      </div>
                    )}
                  </div>
                )}

                {/* 16. SOCIAL MEDIA */}
                {contentType === "social-media" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {(["instagram", "youtube", "linkedin", "x"] as const).map((p) => (
                        <button key={p} type="button" className={\`btn btn-sm \${socialPlatform === p ? "btn-primary" : "btn-secondary"}\`} onClick={() => setSocialPlatform(p)} style={{ textTransform: "capitalize" }}>{p}</button>
                      ))}
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="social-handle">Username or Full Profile URL</label>
                      <input id="social-handle" type="text" className="form-input" placeholder="@yourbrand or https://..." value={socialHandle} onChange={(e) => setSocialHandle(e.target.value)} />
                    </div>
                  </div>
                )}

                {/* 17. MENU */}
                {contentType === "menu" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="menu-url">Digital Menu URL or PDF Link</label>
                    <input id="menu-url" type="url" className="form-input" placeholder="https://yourcafe.com/menu" value={menuUrl} onChange={(e) => setMenuUrl(e.target.value)} />
                  </div>
                )}

                {/* 18. COUPON */}
                {contentType === "coupon" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="coupon-code">Coupon Code</label>
                      <input id="coupon-code" type="text" className="form-input" placeholder="WELCOME20" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="coupon-offer">Offer Description</label>
                      <input id="coupon-offer" type="text" className="form-input" placeholder="Get 20% OFF your next order" value={couponOffer} onChange={(e) => setCouponOffer(e.target.value)} />
                    </div>
                  </div>
                )}
              </div>`,
  "10 New QR Type Forms"
);

// 16. Add 12 Curated Palettes + 8 Gradient Presets in Section 3
replaceExact(
  `                    <label className="form-label" htmlFor="fg-color">QR Foreground Color</label>
                    <div className="color-presets-row">`,
  `                    <label className="form-label">Curated Colour Palettes (12)</label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "6px", marginBottom: "12px" }}>
                      {CURATED_PALETTES.map((pal) => (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => {
                            setSettings((p) => ({ ...p, fgColor: pal.fg, bgColor: pal.bg }));
                            setFgHex(pal.fg);
                            setBgHex(pal.bg);
                          }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 8px",
                            borderRadius: "8px",
                            border: settings.fgColor === pal.fg && settings.bgColor === pal.bg ? "1.5px solid var(--accent)" : "1px solid var(--border-default)",
                            background: "var(--bg-input)",
                            cursor: "pointer",
                            fontSize: "11px",
                            color: "var(--text-primary)",
                          }}
                        >
                          <span style={{ width: 12, height: 12, borderRadius: 3, background: pal.fg, flexShrink: 0 }} />
                          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{pal.name}</span>
                        </button>
                      ))}
                    </div>
                    <label className="form-label" htmlFor="fg-color">QR Foreground Color</label>
                    <div className="color-presets-row">`,
  "12 Curated Color Palettes"
);

replaceExact(
  `                /* Gradient Color Inputs */
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>`,
  `                /* Gradient Color Inputs */
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <label className="form-label">Curated Gradient Presets (8)</label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "6px" }}>
                      {GRADIENT_PRESETS.map((gp) => (
                        <button
                          key={gp.id}
                          type="button"
                          onClick={() =>
                            setCustomStyle((p) => ({
                              ...p,
                              gradientStart: gp.start,
                              gradientEnd: gp.end,
                              gradientType: gp.type,
                              gradientDir: gp.dir === "to-r" ? "horizontal" : gp.dir === "to-b" ? "vertical" : "diagonal",
                            }))
                          }
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 8px",
                            borderRadius: "8px",
                            border: customStyle.gradientStart === gp.start && customStyle.gradientEnd === gp.end ? "1.5px solid var(--accent)" : "1px solid var(--border-default)",
                            background: "var(--bg-input)",
                            cursor: "pointer",
                            fontSize: "11px",
                            color: "var(--text-primary)",
                          }}
                        >
                          <span style={{ width: 14, height: 14, borderRadius: 4, background: \`linear-gradient(135deg, \${gp.start}, \${gp.end})\`, flexShrink: 0 }} />
                          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{gp.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>`,
  "8 Gradient Presets"
);

// 17. Upgrade Frame Picker UI with 7 categories + 45+ frames + Editable Frame CTA text
replaceExact(
  `              {/* Visual Frame Tile Picker */}
              <div className="frame-picker-outer">
                <label className="form-label">Select Frame Style</label>
                <div className="frame-picker-scroll">
                  {frameCategories.map((cat) => (
                    <div key={cat.category}>
                      <div className="frame-category-header">{cat.category}</div>
                      <div className="frame-picker-grid">
                        {cat.frames.map((f) => (
                          <button
                            key={f.value}
                            type="button"
                            className={\`frame-tile \${customStyle.frameStyle === f.value ? "selected" : ""}\`}
                            onClick={() => setCustomStyle((p) => ({ ...p, frameStyle: f.value }))}
                            title={f.label}
                          >
                            <div className="frame-tile-preview">{f.preview}</div>
                            <span className="frame-tile-label">{f.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>`,
  `              {/* Visual Frame Picker (45+ frames in 7 categories) */}
              <div className="frame-picker-outer">
                <label className="form-label">Select Frame Style ({FRAME_CATALOG.length} styles)</label>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "10px" }}>
                  {["All", ...FRAME_CATEGORIES].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={\`btn btn-sm \${frameCategoryTab === cat ? "btn-primary" : "btn-ghost"}\`}
                      style={{ fontSize: "11px", padding: "4px 8px" }}
                      onClick={() => setFrameCategoryTab(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="frame-picker-scroll">
                  {FRAME_CATEGORIES.filter((c) => frameCategoryTab === "All" || frameCategoryTab === c).map((cat) => (
                    <div key={cat}>
                      <div className="frame-category-header">{cat}</div>
                      <div className="frame-picker-grid">
                        {FRAME_CATALOG.filter((f) => f.category === cat).map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            className={\`frame-tile \${customStyle.frameStyle === f.id ? "selected" : ""}\`}
                            onClick={() =>
                              setCustomStyle((p) => ({
                                ...p,
                                frameStyle: f.id,
                                labelText: p.labelText && p.labelText !== "SCAN ME" ? p.labelText : f.defaultCta,
                              }))
                            }
                            title={f.name}
                          >
                            <div className="frame-tile-preview">
                              <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                                <rect x="5" y="4" width="32" height="28" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.7" />
                                <rect x="11" y="9" width="20" height="18" rx="2" fill="currentColor" opacity="0.25" />
                                {f.hasCta && <rect x="7" y="33" width="28" height="6" rx="2" fill="currentColor" />}
                              </svg>
                            </div>
                            <span className="frame-tile-label">{f.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editable Frame CTA Text (Part A3) */}
              {customStyle.frameStyle !== "none" && (
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="frame-cta-input">Editable Frame CTA Text</label>
                  <input
                    id="frame-cta-input"
                    type="text"
                    className="form-input"
                    value={customStyle.labelText}
                    onChange={(e) => setCustomStyle((p) => ({ ...p, labelText: e.target.value }))}
                    placeholder="SCAN ME"
                    maxLength={28}
                  />
                </div>
              )}`,
  "45+ Categorized Frames & Editable CTA"
);

// 18. Add Contrast Guard + Self-Scan Error + PDF Export + Test Scan Button in Preview Panel
replaceExact(
  `                {/* Action buttons */}
                <div className="qr-actions">`,
  `                {/* Contrast & Scannability Guards (Part A5) */}
                {(() => {
                  const contrast = checkQRContrast(settings.fgColor, customStyle.isTransparent ? "#FFFFFF" : settings.bgColor);
                  return (
                    <>
                      {contrast.warningMessage && (
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "10px", background: "rgba(251, 191, 36, 0.12)", border: "1px solid rgba(251, 191, 36, 0.35)", color: "var(--warning)", fontSize: "12px", fontWeight: 600 }}>
                          <AlertTriangle size={15} style={{ flexShrink: 0 }} />
                          <span>{contrast.warningMessage}</span>
                        </div>
                      )}
                      {!selfScanPassed && selfScanError && (
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "10px", background: "rgba(248, 113, 113, 0.12)", border: "1px solid rgba(248, 113, 113, 0.35)", color: "var(--error)", fontSize: "12px", fontWeight: 600 }}>
                          <AlertCircle size={15} style={{ flexShrink: 0 }} />
                          <span>{selfScanError}</span>
                        </div>
                      )}
                    </>
                  );
                })()}

                {/* Action buttons */}
                <div className="qr-actions" style={{ flexWrap: "wrap" }}>`,
  "Contrast & Scannability Warnings"
);

replaceExact(
  `                      disabled={!qrDataUrl}
                      onClick={handleDownloadPNG}`,
  `                      disabled={!qrDataUrl || !selfScanPassed}
                      onClick={handleDownloadPNG}`,
  "Gate PNG Download on Self-Scan"
);

replaceExact(
  `                    disabled={!text.trim()}
                    onClick={handleDownloadSVG}
                  >
                    Download SVG
                  </button>`,
  `                    disabled={!text.trim() || !selfScanPassed}
                    onClick={handleDownloadSVG}
                  >
                    Download SVG
                  </button>
                  <button
                    id="btn-qr-dl-pdf"
                    className="btn btn-secondary"
                    style={{ display: "flex", alignItems: "center", gap: "6px" }}
                    disabled={!qrDataUrl || !selfScanPassed}
                    onClick={handleDownloadPDF}
                    title="Export Print-Ready PDF"
                  >
                    <FileDown size={14} />
                    <span>PDF</span>
                  </button>
                  <button
                    id="btn-qr-test-scan"
                    className="btn btn-ghost"
                    style={{ display: "flex", alignItems: "center", gap: "6px" }}
                    disabled={!qrDataUrl}
                    onClick={() => {
                      setCameraScanResult(null);
                      setCameraError(null);
                      setTestScanOpen(true);
                    }}
                    title="Test Scan with Camera or Canvas"
                  >
                    <ScanLine size={14} />
                    <span>Test scan</span>
                  </button>`,
  "PDF Export & Test Scan Buttons"
);

// 19. Add Test Scan Camera Modal at the end of QRGenerator JSX
replaceExact(
  `    </>
  );
}`,
  `      {/* Test Scan Modal (Part A5) */}
      {testScanOpen && (
        <div className="modal-overlay" onClick={() => setTestScanOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
            <button className="modal-close" onClick={() => setTestScanOpen(false)} aria-label="Close test scan">
              <X size={18} />
            </button>
            <h3 className="modal-title">Test QR Scannability</h3>
            <p className="modal-desc" style={{ marginBottom: "14px" }}>
              Verify your QR code using local canvas decoding or your device camera.
            </p>
            <div style={{ padding: "12px", borderRadius: "12px", border: "1px solid var(--border-default)", background: "var(--bg-secondary)", marginBottom: "14px", fontSize: "13px" }}>
              <strong style={{ color: selfScanPassed ? "var(--success)" : "var(--error)" }}>
                {selfScanPassed ? "✓ Canvas Self-Decode Passed" : "✕ Canvas Self-Decode Failed"}
              </strong>
              <p style={{ color: "var(--text-secondary)", marginTop: "4px", fontSize: "12px", wordBreak: "break-all" }}>
                {selfScanPassed ? \`Decoded payload: \${text}\` : selfScanError}
              </p>
            </div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={async () => {
                  setCameraError(null);
                  setCameraScanResult(null);
                  try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
                    if (videoRef.current) {
                      videoRef.current.srcObject = stream;
                      await videoRef.current.play();
                      const scanCanvas = document.createElement("canvas");
                      const scanCtx = scanCanvas.getContext("2d");
                      const tick = () => {
                        if (!videoRef.current || videoRef.current.readyState !== 4) {
                          requestAnimationFrame(tick);
                          return;
                        }
                        scanCanvas.width = videoRef.current.videoWidth;
                        scanCanvas.height = videoRef.current.videoHeight;
                        if (scanCtx) {
                          scanCtx.drawImage(videoRef.current, 0, 0);
                          const img = scanCtx.getImageData(0, 0, scanCanvas.width, scanCanvas.height);
                          const code = jsQR(img.data, scanCanvas.width, scanCanvas.height);
                          if (code?.data) {
                            setCameraScanResult(code.data);
                            stream.getTracks().forEach((t) => t.stop());
                            return;
                          }
                        }
                        if (testScanOpen) requestAnimationFrame(tick);
                      };
                      requestAnimationFrame(tick);
                    }
                  } catch {
                    setCameraError("Camera access denied or unavailable in this browser.");
                  }
                }}
              >
                <ScanLine size={14} />
                <span>Start Camera Scanner</span>
              </button>
            </div>
            <video ref={videoRef} style={{ width: "100%", borderRadius: "10px", display: cameraScanResult || cameraError ? "none" : "block", maxHeight: "220px", objectFit: "cover", background: "#000" }} muted playsInline />
            {cameraError && <p style={{ color: "var(--error)", fontSize: "12px", marginTop: "8px" }}>{cameraError}</p>}
            {cameraScanResult && (
              <div style={{ padding: "10px 12px", borderRadius: "10px", background: "var(--accent-tint)", color: "var(--text-primary)", fontSize: "13px", marginTop: "8px", wordBreak: "break-all" }}>
                <strong>Camera Scanned:</strong> {cameraScanResult}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}`,
  "Test Scan Modal"
);

fs.writeFileSync(filePath, src, "utf8");
console.log("Successfully upgraded QRGenerator.tsx!");
