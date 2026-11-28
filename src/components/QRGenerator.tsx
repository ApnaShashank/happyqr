"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import QRCode from "qrcode";
import { QRHistoryEntry, QRSettings } from "@/types";
import { Toast } from "@/hooks/useToast";
import { 
  Link as LinkIcon, 
  FileText, 
  Mail, 
  Phone as PhoneIcon, 
  Wifi as WifiIcon, 
  User as UserIcon, 
  File as FileIcon, 
  Music,
  Settings,
  AlertCircle,
  CheckCircle2,
  Layers,
  Shapes,
  Palette,
  Image as ImageIcon,
  Frame,
  Copy,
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
  renderFramePreviewSVG,
} from "@/lib/qrEngine";
import { getFrameMargins, drawBoldFrameOnCanvas } from "@/lib/frameRenderer";
import { POSTER_TEMPLATES, PosterTemplate } from "@/data/posterTemplates";
import { compositePosterWithQR } from "@/lib/posterComposite";


interface SharedConfig {
  c: string; // content (text)
  ct: string; // contentType
  m: string; // moduleType
  co: string; // cornerOuter
  ci: string; // cornerInner
  fg: string; // fgColor
  bg: string; // bgColor
  fgs: string; // fgStyle
  gs: string; // gradientStart
  ge: string; // gradientEnd
  gt: string; // gradientType
  gd: string; // gradientDir
  fs: string; // frameStyle
  fc: string; // frameColor
  lt: string; // labelText
  lc: string; // labelColor
  bt: string; // qrBorderType
  bc: string; // qrBorderColor
  bs: number; // qrBorderSize
  br: number; // qrBorderRadius
}

interface QRGeneratorProps {
  onGenerate: (entry: QRHistoryEntry) => void;
  showToast: (message: string, type?: Toast["type"]) => void;
  userEmail: string | null;
  onLoginClick: () => void;
  initialContentType?: "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio" | "sms" | "whatsapp" | "google-review" | "upi" | "location" | "event" | "app-store" | "social-media" | "menu" | "coupon";
  initialOpenSection?: "content" | "shapes" | "colors" | "logo" | "frame" | null;
  initialFrameStyle?: string;
  initialTemplateId?: string;
  initialPosterId?: string;
}

interface CustomQRStyle {
  moduleType: ModulePatternType;
  cornerOuter: CornerOuterType;
  cornerInner: CornerInnerType;
  logoFile: string | null;
  logoScale: number;
  logoPadding: number;
  logoBgColor: string;
  logoRadius?: number;
  bgImageRadius?: number;
  labelText: string;
  labelPosition: "top" | "bottom" | "left" | "right";
  labelFontSize: number;
  labelColor: string;
  labelFont: string;
  labelOrientation: "horizontal" | "vertical";
  
  fgStyle: "solid" | "gradient";
  gradientStart: string;
  gradientEnd: string;
  gradientType: "linear" | "radial";
  gradientDir: "horizontal" | "vertical" | "diagonal";
  isTransparent: boolean;
  bgImageOpacity: number;
  frameStyle: string;
  frameColor: string;
  marginSize: number;
  downloadSize: 512 | 1024 | 2048 | 4096;
  errorCorrection: "L" | "M" | "Q" | "H";

  // QR Outer Border settings
  qrBorderType: "none" | "solid" | "dashed" | "dotted" | "double";
  qrBorderColor: string;
  qrBorderSize: number;
  qrBorderRadius: number;
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fill();
}

const defaultStyles: CustomQRStyle = {
  moduleType: "squares",
  cornerOuter: "squares",
  cornerInner: "squares",
  logoFile: null,
  logoScale: 20,
  logoPadding: 6,
  logoBgColor: "#ffffff",
  logoRadius: 8,
  bgImageRadius: 0,
  labelText: "",
  labelPosition: "bottom",
  labelFontSize: 24,
  labelColor: "#000000",
  labelFont: "sans-serif",
  labelOrientation: "horizontal",
  
  fgStyle: "solid",
  gradientStart: "#7c3aed",
  gradientEnd: "#2563eb",
  gradientType: "linear",
  gradientDir: "horizontal",
  isTransparent: false,
  bgImageOpacity: 0.7,
  frameStyle: "none",
  frameColor: "#7c3aed",
  marginSize: 16,
  downloadSize: 512,
  errorCorrection: "H",

  qrBorderType: "none",
  qrBorderColor: "#7c3aed",
  qrBorderSize: 4,
  qrBorderRadius: 12,
};

const defaultSettings: QRSettings = {
  fgColor: "#000000",
  bgColor: "#ffffff",
  size: 512,
  level: "H",
  includeMargin: true,
  style: "squares",
};

// Reusable Premium Custom Dropdown Component
interface DropdownOption {
  value: any;
  label: string;
  icon?: React.ReactNode;
  description?: string;
  category?: string;
}

interface CustomDropdownProps {
  label: string;
  value: any;
  options: DropdownOption[];
  onChange: (val: any) => void;
  direction?: "down" | "up";
  align?: "left" | "right";
}

function CustomDropdown({ label, value, options, onChange, direction = "down", align = "left" }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];
  const menuStyle: React.CSSProperties = direction === "up"
    ? { bottom: "calc(100% + 6px)", top: "auto" }
    : { top: "calc(100% + 6px)", bottom: "auto" };

  // Group options while preserving contiguous category ordering
  const groups: { category?: string; items: DropdownOption[] }[] = [];
  options.forEach((opt) => {
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.category === opt.category) {
      lastGroup.items.push(opt);
    } else {
      groups.push({ category: opt.category, items: [opt] });
    }
  });

  return (
    <div className="custom-dropdown-container" ref={dropdownRef}>
      <label className="form-label">{label}</label>
      <div className="custom-dropdown-wrapper">
        <button
          type="button"
          className={`custom-dropdown-trigger ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="custom-dropdown-trigger-content">
            {selectedOption.icon && <span className="custom-dropdown-icon">{selectedOption.icon}</span>}
            <span className="custom-dropdown-label">{selectedOption.label}</span>
          </span>
          <svg className="custom-dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {isOpen && (
          <div className={`custom-dropdown-menu ${align === "right" ? "align-right" : ""}`} style={menuStyle}>
            {groups.map((group, gIdx) => (
              <div key={group.category || `group-${gIdx}`} className="custom-dropdown-group" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {group.category && (
                  <div className="custom-dropdown-group-header">
                    {group.category}
                  </div>
                )}
                {group.items.map((opt) => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    className={`custom-dropdown-item ${opt.value === value ? "selected" : ""}`}
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                  >
                    <span className="custom-dropdown-item-content">
                      {opt.icon && <span className="custom-dropdown-icon">{opt.icon}</span>}
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left" }}>
                        <span className="custom-dropdown-item-title">{opt.label}</span>
                        {opt.description && <span className="custom-dropdown-item-desc">{opt.description}</span>}
                      </span>
                    </span>
                    {opt.value === value && (
                      <svg className="custom-dropdown-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function QRGenerator({
  onGenerate,
  showToast,
  userEmail,
  onLoginClick,
  initialContentType,
  initialOpenSection,
  initialFrameStyle,
  initialTemplateId,
  initialPosterId,
}: QRGeneratorProps) {
  // Main encoded text state
  const [text, setText] = useState("https://happyqr.vercel.app");
  const [settings, setSettings] = useState<QRSettings>(defaultSettings);
  const [customStyle, setCustomStyle] = useState<CustomQRStyle>(defaultStyles);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [fgHex, setFgHex] = useState("#000000");
  const [bgHex, setBgHex] = useState("#ffffff");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bgImagePreview, setBgImagePreview] = useState<string | null>(null);

  // Content formats inputs states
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
  const videoRef = useRef<HTMLVideoElement>(null);

  // Logo backing shape
  const [logoShape, setLogoShape] = useState<"square" | "rounded" | "circle">("square");
  const [urlVal, setUrlVal] = useState("https://happyqr.vercel.app");
  const [textVal, setTextVal] = useState("Hello from HappyQR!");
  
  // Email states
  const [emailVal, setEmailVal] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  
  // Phone state
  const [phoneVal, setPhoneVal] = useState("");
  
  // WiFi states
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiSecurity, setWifiSecurity] = useState("WPA");
  
  // vCard states
  const [vFirstName, setVFirstName] = useState("");
  const [vLastName, setVLastName] = useState("");
  const [vPhone, setVPhone] = useState("");
  const [vEmail, setVEmail] = useState("");
  const [vOrg, setVOrg] = useState("");
  const [vWebsite, setVWebsite] = useState("");
  
  // File variables
  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfName, setPdfName] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [audioName, setAudioName] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Accordion state
  const [openSection, setOpenSection] = useState<"content" | "shapes" | "colors" | "logo" | "frame" | "poster" | null>(
    initialOpenSection !== undefined ? initialOpenSection : "content"
  );
  const [selectedPoster, setSelectedPoster] = useState<PosterTemplate | null>(null);
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);
  const [posterScanPassed, setPosterScanPassed] = useState<boolean>(true);
  const [posterScanError, setPosterScanError] = useState<string | null>(null);
  const [isCompositingPoster, setIsCompositingPoster] = useState<boolean>(false);

  // Mobile floating preview state
  const [isMobileView, setIsMobileView] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(true);
  const [previewScale, setPreviewScale] = useState<"sm" | "md" | "lg">("sm");
  const [previewWidth, setPreviewWidth] = useState(170);
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktopQualityOpen, setIsDesktopQualityOpen] = useState(false);
  const [isMobileQualityOpen, setIsMobileQualityOpen] = useState(false);
  const dragStartRef = useRef<{ x: number; width: number } | null>(null);

  const handleResizeStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    // Prevent default touch scrolling when dragging to resize
    if (e.cancelable) e.preventDefault();
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    dragStartRef.current = { x: clientX, width: previewWidth };
  }, [previewWidth]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!dragStartRef.current) return;
      const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const deltaX = dragStartRef.current.x - clientX;
      const newWidth = Math.min(320, Math.max(130, dragStartRef.current.width + deltaX));
      setPreviewWidth(newWidth);
    };

    const handleEnd = () => {
      setIsDragging(false);
      dragStartRef.current = null;
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleMove, { passive: false });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging]);

  const PNG_SIZES = [512, 1024, 2048, 4096] as const;
  const handleQualitySelect = useCallback((size: typeof PNG_SIZES[number], isMobile: boolean) => {
    setCustomStyle(prev => ({ ...prev, downloadSize: size }));
    if (isMobile) {
      setIsMobileQualityOpen(false);
    } else {
      setIsDesktopQualityOpen(false);
    }
    showToast(`Resolution set to ${size}x${size}px`, "success");
  }, [showToast]);

  const toggleSection = (section: "content" | "shapes" | "colors" | "logo" | "frame" | "poster") => {
    setOpenSection(openSection === section ? null : section);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bgImageInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mobile view detection for floating preview
  useEffect(() => {
    const check = () => setIsMobileView(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // DB-enforced limit state via /api/check-limit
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
  const getLimitToastMessage = () => limitToastMessage;

  // Handle PDF/Audio Uploads using secure backend ImageKit api
  const handleCloudFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "pdf" | "audio") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === "pdf" && file.type !== "application/pdf") {
      showToast("Please select a valid PDF file.", "error");
      return;
    }
    if (type === "audio" && !file.type.startsWith("audio/")) {
      showToast("Please select a valid audio file.", "error");
      return;
    }

    setIsUploading(true);
    showToast(`Uploading ${file.name} to cloud...`, "info");

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Secure upload to ImageKit
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (res.ok && json.url) {
        const directUrl = json.url;
        if (type === "pdf") {
          setPdfUrl(directUrl);
          setPdfName(file.name);
        } else {
          setAudioUrl(directUrl);
          setAudioName(file.name);
        }
        showToast("File uploaded and QR Code generated!", "success");
      } else {
        throw new Error(json.error || "Upload response error");
      }
    } catch (err: any) {
      console.error(err);
      showToast("Upload failed. Try a smaller file size.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const getShareLink = () => {
    const configObj: Partial<SharedConfig> = {
      c: text,
      ct: contentType,
      m: customStyle.moduleType,
      co: customStyle.cornerOuter,
      ci: customStyle.cornerInner,
      fg: settings.fgColor,
      bg: settings.bgColor,
      fgs: customStyle.fgStyle,
      gs: customStyle.gradientStart,
      ge: customStyle.gradientEnd,
      gt: customStyle.gradientType,
      gd: customStyle.gradientDir,
      fs: customStyle.frameStyle,
      fc: customStyle.frameColor,
      lt: customStyle.labelText,
      lc: customStyle.labelColor,
      bt: customStyle.qrBorderType,
      bc: customStyle.qrBorderColor,
      bs: customStyle.qrBorderSize,
      br: customStyle.qrBorderRadius,
    };
    try {
      const jsonStr = JSON.stringify(configObj);
      const b64 = btoa(encodeURIComponent(jsonStr));
      return `${window.location.origin}${window.location.pathname}?qr=${b64}`;
    } catch (e) {
      return window.location.href;
    }
  };

  const handleShareQR = async () => {
    if (!qrDataUrl) return;
    const shareLink = window.location.origin;
    const title = "HappyQR — Free Custom QR Code Generator";
    const shareText = "Create your own customized QR codes with logo, frames, shapes and colors for free at HappyQR!";
    
    if (navigator.share) {
      try {
        const response = await fetch(qrDataUrl);
        const blob = await response.blob();
        const file = new File([blob], "happyqr.png", { type: "image/png" });
        
        const shareData: ShareData = {
          title,
          text: shareText,
          url: shareLink,
        };
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          shareData.files = [file];
        }
        
        await navigator.share(shareData);
        showToast("Shared successfully!", "success");
      } catch (err: any) {
        if (err.name !== "AbortError") {
          showToast("Sharing failed.", "error");
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareLink);
        showToast("Website link copied to clipboard!", "success");
      } catch {
        showToast("Failed to copy link.", "error");
      }
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const urlParams = new URLSearchParams(window.location.search);
    const qrParam = urlParams.get("qr");
    if (qrParam) {
      try {
        const decoded = decodeURIComponent(atob(qrParam));
        const config: Partial<SharedConfig> = JSON.parse(decoded);
        
        if (config.c !== undefined) setText(config.c);
        if (config.ct !== undefined) setContentType(config.ct as any);
        
        // Update input field values based on type
        if (config.ct === "url") {
          setUrlVal(config.c || "");
        } else if (config.ct === "text") {
          setTextVal(config.c || "");
        } else if (config.ct === "phone") {
          const matched = config.c?.match(/^tel:(.*)$/);
          if (matched) setPhoneVal(matched[1]);
        } else if (config.ct === "email") {
          const matched = config.c?.match(/^mailto:([^?]*)(?:\?subject=([^&]*))?(?:&body=(.*))?$/);
          if (matched) {
            setEmailVal(matched[1] || "");
            setEmailSubject(matched[2] ? decodeURIComponent(matched[2]) : "");
            setEmailBody(matched[3] ? decodeURIComponent(matched[3]) : "");
          }
        } else if (config.ct === "wifi") {
          const matched = config.c?.match(/^WIFI:T:([^;]*);S:([^;]*);P:([^;]*);;$/);
          if (matched) {
            setWifiSecurity(matched[1] || "WPA");
            setWifiSsid(matched[2] || "");
            setWifiPassword(matched[3] || "");
          }
        } else if (config.ct === "vcard") {
          const lines = config.c?.split("\n") || [];
          lines.forEach(line => {
            if (line.startsWith("N:")) {
              const parts = line.substring(2).split(";");
              setVLastName(parts[0] || "");
              setVFirstName(parts[1] || "");
            } else if (line.startsWith("ORG:")) {
              setVOrg(line.substring(4));
            } else if (line.startsWith("TEL;TYPE=CELL:")) {
              setVPhone(line.substring(14));
            } else if (line.startsWith("EMAIL:")) {
              setVEmail(line.substring(6));
            } else if (line.startsWith("URL:")) {
              setVWebsite(line.substring(4));
            }
          });
        } else if (config.ct === "pdf") {
          setPdfUrl(config.c || "");
          setPdfName("Shared Document.pdf");
        } else if (config.ct === "audio") {
          setAudioUrl(config.c || "");
          setAudioName("Shared Audio.mp3");
        }
        
        // Update settings
        setSettings(prev => ({
          ...prev,
          fgColor: config.fg || prev.fgColor,
          bgColor: config.bg || prev.bgColor,
        }));
        
        if (config.fg) setFgHex(config.fg);
        if (config.bg) setBgHex(config.bg);
        
        // Update customStyle
        setCustomStyle(prev => ({
          ...prev,
          moduleType: (config.m || prev.moduleType) as any,
          cornerOuter: (config.co || prev.cornerOuter) as any,
          cornerInner: (config.ci || prev.cornerInner) as any,
          fgStyle: (config.fgs || prev.fgStyle) as any,
          gradientStart: config.gs || prev.gradientStart,
          gradientEnd: config.ge || prev.gradientEnd,
          gradientType: (config.gt || prev.gradientType) as any,
          gradientDir: (config.gd || prev.gradientDir) as any,
          frameStyle: (config.fs || prev.frameStyle) as any,
          frameColor: config.fc || prev.frameColor,
          labelText: config.lt || prev.labelText,
          labelColor: config.lc || prev.labelColor,
          qrBorderType: (config.bt || prev.qrBorderType) as any,
          qrBorderColor: config.bc || prev.qrBorderColor,
          qrBorderSize: config.bs !== undefined ? config.bs : prev.qrBorderSize,
          qrBorderRadius: config.br !== undefined ? config.br : prev.qrBorderRadius,
        }));
        
        showToast("Custom QR design loaded from link!", "success");
      } catch (e) {
        console.error("Failed to parse shared QR config:", e);
      }
    }
  }, []);

  const applyTemplate = useCallback((tpl: QRTemplate) => {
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
    showToast(`Applied "${tpl.name}" template!`, "success");
  }, [showToast]);

  useEffect(() => {
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const posterParam = initialPosterId || params?.get("poster");
    if (posterParam) {
      const foundPoster = POSTER_TEMPLATES.find((p) => p.id === posterParam);
      if (foundPoster) {
        setSelectedPoster(foundPoster);
        setOpenSection("poster");
      }
    }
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

  // Compile inputs states into the main text string reactively
  useEffect(() => {
    if (contentType === "url") {
      setText(urlVal || "https://happyqr.vercel.app");
    } else if (contentType === "text") {
      setText(textVal || "HappyQR Code");
    } else if (contentType === "email") {
      if (emailVal) {
        setText(`mailto:${emailVal}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`);
      } else {
        setText("");
      }
    } else if (contentType === "phone") {
      setText(phoneVal ? `tel:${phoneVal}` : "");
    } else if (contentType === "wifi") {
      if (wifiSsid) {
        setText(`WIFI:T:${wifiSecurity};S:${wifiSsid};P:${wifiPassword};;`);
      } else {
        setText("");
      }
    } else if (contentType === "vcard") {
      if (vFirstName || vLastName) {
        const card = `BEGIN:VCARD\nVERSION:3.0\nN:${vLastName};${vFirstName};;;\nFN:${vFirstName} ${vLastName}\nORG:${vOrg}\nTEL;TYPE=CELL:${vPhone}\nEMAIL:${vEmail}\nURL:${vWebsite}\nEND:VCARD`;
        setText(card);
      } else {
        setText("");
      }
    } else if (contentType === "pdf") {
      setText(pdfUrl || "https://happyqr.vercel.app/sample-menu.pdf");
    } else if (contentType === "audio") {
      setText(audioUrl || "https://happyqr.vercel.app/sample-audio.mp3");
    } else if (contentType === "sms") {
      setText(smsPhone ? `SMSTO:${smsPhone}:${smsBody}` : "");
    } else if (contentType === "whatsapp") {
      const digits = waPhone.replace(/\D/g, "");
      setText(digits ? `https://wa.me/${digits}?text=${encodeURIComponent(waMessage)}` : "");
    } else if (contentType === "google-review") {
      setText(googleReviewUrl || "");
    } else if (contentType === "upi") {
      if (upiId) {
        const amtPart = upiAmount ? `&am=${encodeURIComponent(upiAmount)}` : "";
        setText(`upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName || "Merchant")}${amtPart}&cu=INR`);
      } else {
        setText("");
      }
    } else if (contentType === "location") {
      if (locQuery.trim()) {
        setText(locQuery.startsWith("http") ? locQuery : `https://maps.google.com/?q=${encodeURIComponent(locQuery)}`);
      } else {
        setText("");
      }
    } else if (contentType === "event") {
      if (evTitle.trim()) {
        const fmt = (d: string) => d ? d.replace(/[-:]/g, "") + "00" : "";
        setText(`BEGIN:VEVENT\nSUMMARY:${evTitle}\nDTSTART:${fmt(evStart)}\nDTEND:${fmt(evEnd)}\nLOCATION:${evLocation}\nEND:VEVENT`);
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
      setText(couponCode ? `COUPON: ${couponCode} — ${couponOffer}` : "");
    }
  }, [
    contentType, urlVal, textVal, emailVal, emailSubject, emailBody, phoneVal,
    wifiSsid, wifiPassword, wifiSecurity, vFirstName, vLastName, vPhone, vEmail,
    vOrg, vWebsite, pdfUrl, audioUrl, smsPhone, smsBody, waPhone, waMessage,
    googleReviewUrl, upiId, upiName, upiAmount, locQuery, evTitle, evStart, evEnd,
    evLocation, appPlatform, appPlayUrl, appIosUrl, socialPlatform, socialHandle,
    menuUrl, couponCode, couponOffer
  ]);

  // Canvas Compositor Drawing Logic
  const generateStyledQR = useCallback(async () => {
    if (!text.trim()) {
      setQrDataUrl(null);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    try {
      const effectiveLevel = logoPreview ? "H" : customStyle.errorCorrection;
      const qr = QRCode.create(text, { errorCorrectionLevel: effectiveLevel });
      const { modules } = qr;
      const N = modules.size;

      const baseQRSize = customStyle.downloadSize;
      
      const fMargins = getFrameMargins(customStyle.frameStyle, baseQRSize);
      let extraTop = fMargins.top;
      let extraBottom = fMargins.bottom;
      let extraLeft = fMargins.left;
      let extraRight = fMargins.right;

      let textSpacing = 0;
      if (customStyle.frameStyle === "none" && customStyle.labelText.trim()) {
        textSpacing = customStyle.labelFontSize * 2;
        if (customStyle.labelPosition === "top") extraTop = textSpacing;
        else if (customStyle.labelPosition === "bottom") extraBottom = textSpacing;
        else if (customStyle.labelPosition === "left") extraLeft = textSpacing;
        else if (customStyle.labelPosition === "right") extraRight = textSpacing;
      }

      const canvasW = baseQRSize + extraLeft + extraRight;
      const canvasH = baseQRSize + extraTop + extraBottom;

      canvas.width = canvasW;
      canvas.height = canvasH;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (customStyle.isTransparent) {
        ctx.clearRect(0, 0, canvasW, canvasH);
      } else {
        ctx.fillStyle = settings.bgColor;
        ctx.fillRect(0, 0, canvasW, canvasH);
      }

      if (bgImagePreview && !customStyle.isTransparent) {
        const bgImg = new Image();
        bgImg.src = bgImagePreview;
        await new Promise((resolve) => {
          bgImg.onload = resolve;
        });
        ctx.save();
        ctx.globalAlpha = customStyle.bgImageOpacity;
        const bgRadius = customStyle.bgImageRadius ?? 0;
        if (bgRadius > 0) {
          ctx.beginPath();
          ctx.roundRect(extraLeft, extraTop, baseQRSize, baseQRSize, bgRadius);
          ctx.clip();
        }
        ctx.drawImage(bgImg, extraLeft, extraTop, baseQRSize, baseQRSize);
        ctx.restore();
      }

      // Draw Custom QR Border
      if (customStyle.qrBorderType && customStyle.qrBorderType !== "none") {
        ctx.save();
        ctx.strokeStyle = customStyle.qrBorderColor;
        ctx.lineWidth = customStyle.qrBorderSize;
        
        const strokeOffset = customStyle.qrBorderSize / 2;
        const bx = extraLeft + strokeOffset;
        const by = extraTop + strokeOffset;
        const bw = baseQRSize - customStyle.qrBorderSize;
        const bh = baseQRSize - customStyle.qrBorderSize;
        const br = customStyle.qrBorderRadius;

        if (customStyle.qrBorderType === "dashed") {
          ctx.setLineDash([customStyle.qrBorderSize * 3, customStyle.qrBorderSize * 1.5]);
        } else if (customStyle.qrBorderType === "dotted") {
          ctx.setLineDash([customStyle.qrBorderSize, customStyle.qrBorderSize]);
        } else if (customStyle.qrBorderType === "double") {
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, br);
          ctx.stroke();
          
          const innerOffset = Math.max(3, customStyle.qrBorderSize);
          ctx.lineWidth = Math.max(1, customStyle.qrBorderSize / 2.5);
          ctx.beginPath();
          ctx.roundRect(
            bx + innerOffset, 
            by + innerOffset, 
            bw - 2 * innerOffset, 
            bh - 2 * innerOffset, 
            Math.max(0, br - innerOffset)
          );
          ctx.stroke();
          ctx.restore();
        } else {
          // Solid
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, br);
          ctx.stroke();
          ctx.restore();
        }
      }

      const qrOffsetX = extraLeft;
      const qrOffsetY = extraTop;
      const qrGridSize = baseQRSize - 2 * customStyle.marginSize;
      const cellSize = qrGridSize / N;
      const startX = qrOffsetX + customStyle.marginSize;
      const startY = qrOffsetY + customStyle.marginSize;

      let fgStyle: string | CanvasGradient = settings.fgColor;
      if (customStyle.fgStyle === "gradient") {
        if (customStyle.gradientType === "radial") {
          const cx = startX + qrGridSize / 2;
          const cy = startY + qrGridSize / 2;
          const r = qrGridSize / 2;
          const radialGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
          radialGrad.addColorStop(0, customStyle.gradientStart);
          radialGrad.addColorStop(1, customStyle.gradientEnd);
          fgStyle = radialGrad;
        } else {
          let x0 = startX;
          let y0 = startY;
          let x1 = startX + qrGridSize;
          let y1 = startY + qrGridSize;
          
          if (customStyle.gradientDir === "horizontal") {
            x0 = startX;
            y0 = startY + qrGridSize / 2;
            x1 = startX + qrGridSize;
            y1 = startY + qrGridSize / 2;
          } else if (customStyle.gradientDir === "vertical") {
            x0 = startX + qrGridSize / 2;
            y0 = startY;
            x1 = startX + qrGridSize / 2;
            y1 = startY + qrGridSize;
          }
          const linearGrad = ctx.createLinearGradient(x0, y0, x1, y1);
          linearGrad.addColorStop(0, customStyle.gradientStart);
          linearGrad.addColorStop(1, customStyle.gradientEnd);
          fgStyle = linearGrad;
        }
      }

      ctx.fillStyle = fgStyle;
      ctx.strokeStyle = fgStyle;

      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const isTopLeft = r < 7 && c < 7;
          const isTopRight = r < 7 && c >= N - 7;
          const isBottomLeft = r >= N - 7 && c < 7;
          if (isTopLeft || isTopRight || isBottomLeft) continue;

          if (logoPreview) {
            const centerStart = Math.floor(N / 2) - 3;
            const centerEnd = Math.floor(N / 2) + 3;
            if (r >= centerStart && r <= centerEnd && c >= centerStart && c <= centerEnd) {
              continue;
            }
          }

          if (modules.get(r, c)) {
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
          }
        }
      }

      function drawRoundedRect(
        c: CanvasRenderingContext2D,
        x: number,
        y: number,
        w: number,
        h: number,
        r: number
      ) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
        c.fill();
      }

      const finders = [
        { r: 0, c: 0 },
        { r: 0, c: N - 7 },
        { r: N - 7, c: 0 },
      ];

      finders.forEach((f) => {
        const x = startX + f.c * cellSize;
        const y = startY + f.r * cellSize;
        const size = 7 * cellSize;
        ctx.strokeStyle = fgStyle;
        ctx.fillStyle = fgStyle;
        drawOuterEyeOnCanvas(ctx, customStyle.cornerOuter, x, y, size, cellSize);
        drawInnerEyeOnCanvas(ctx, customStyle.cornerInner, x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, cellSize);
      });

      if (logoPreview) {
        const logoImg = new Image();
        logoImg.src = logoPreview;
        await new Promise((resolve) => {
          logoImg.onload = resolve;
        });

        const logoWidth = (baseQRSize * customStyle.logoScale) / 100;
        const logoHeight = (logoWidth * logoImg.height) / logoImg.width;
        const logoX = startX + qrGridSize / 2 - logoWidth / 2;
        const logoY = startY + qrGridSize / 2 - logoHeight / 2;

        ctx.save();
        ctx.fillStyle = customStyle.logoBgColor;
        const pad = customStyle.logoPadding;
        const radius = customStyle.logoRadius ?? 8;
        
        ctx.beginPath();
        ctx.roundRect(logoX - pad, logoY - pad, logoWidth + pad * 2, logoHeight + pad * 2, radius);
        ctx.fill();

        // Clip the logo image concentric to the outer background
        ctx.beginPath();
        ctx.roundRect(logoX, logoY, logoWidth, logoHeight, Math.max(0, radius - pad));
        ctx.clip();
        ctx.drawImage(logoImg, logoX, logoY, logoWidth, logoHeight);
        ctx.restore();
      }

      if (customStyle.frameStyle !== "none") {
        drawBoldFrameOnCanvas(
          ctx,
          customStyle.frameStyle,
          customStyle.frameColor,
          customStyle.labelText,
          customStyle.labelFont,
          canvasW,
          canvasH,
          baseQRSize,
          fMargins
        );
      }

      if (customStyle.frameStyle === "none" && customStyle.labelText.trim()) {
        ctx.fillStyle = customStyle.labelColor;
        ctx.font = `bold ${customStyle.labelFontSize}px ${customStyle.labelFont}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        let textX = canvasW / 2;
        let textY = canvasH / 2;

        if (customStyle.labelPosition === "top") {
          textY = textSpacing / 2;
        } else if (customStyle.labelPosition === "bottom") {
          textY = canvasH - textSpacing / 2;
        } else if (customStyle.labelPosition === "left") {
          textX = textSpacing / 2;
        } else if (customStyle.labelPosition === "right") {
          textX = canvasW - textSpacing / 2;
        }

        if (customStyle.labelOrientation === "vertical") {
          ctx.save();
          ctx.translate(textX, textY);
          ctx.rotate(-Math.PI / 2);
          ctx.fillText(customStyle.labelText, 0, 0);
          ctx.restore();
        } else {
          ctx.fillText(customStyle.labelText, textX, textY);
        }
      }

      setQrDataUrl(canvas.toDataURL("image/png"));
      try {
        const imgData = ctx.getImageData(0, 0, canvasW, canvasH);
        const { default: jsQR } = await import("jsqr");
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
      }
    } catch (err) {
      console.error(err);
      showToast("Design drawing failed", "error");
    } finally {
      setIsGenerating(false);
    }
  }, [text, settings, customStyle, logoPreview, bgImagePreview, showToast]);

  // 80ms throttled + rAF rendering hook (Part A6)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    let rafId: number | null = null;
    debounceRef.current = setTimeout(() => {
      rafId = requestAnimationFrame(() => {
        generateStyledQR();
      });
    }, 80);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [text, settings, customStyle, logoPreview, bgImagePreview, generateStyledQR]);

  // File uploading handlers
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setLogoPreview(event.target?.result as string);
      showToast("Logo uploaded!", "success");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    showToast("Logo removed.", "info");
  };

  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid background image.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setBgImagePreview(event.target?.result as string);
      showToast("Background image uploaded!", "success");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBgImage = () => {
    setBgImagePreview(null);
    if (bgImageInputRef.current) bgImageInputRef.current.value = "";
    showToast("Background image removed.", "info");
  };

  const handleFgChange = (val: string) => {
    setFgHex(val);
    if (/^#[0-9a-fA-F]{6}$/.test(val)) setSettings((p) => ({ ...p, fgColor: val }));
  };

  const handleBgChange = (val: string) => {
    setBgHex(val);
    if (/^#[0-9a-fA-F]{6}$/.test(val)) setSettings((p) => ({ ...p, bgColor: val }));
  };

  const handleSwapColors = () => {
    const prevFg = settings.fgColor;
    const prevBg = settings.bgColor;
    setSettings((p) => ({ ...p, fgColor: prevBg, bgColor: prevFg }));
    setFgHex(prevBg);
    setBgHex(prevFg);
  };

  const colorPresets = [
    "#000000", "#16161F", "#2E2E3D", "#4B5563", "#9CA3AF", "#FFFFFF",
    "#4C1D95", "#5B21B6", "#6D28D9", "#7C3AED", "#8B5CF6", "#A78BFA"
  ];


  const handleColorPreset = (color: string) => {
    setSettings((p) => ({ ...p, fgColor: color }));
    setFgHex(color);
  };

  const handleCopyText = async () => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Content copied to clipboard!", "success");
    } catch {
      showToast("Could not copy text.", "error");
    }
  };

  const verifyAndProceedWithLimit = async (): Promise<boolean> => {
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
    a.download = `happyqr-${contentType}-${Date.now()}.png`;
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
          defs = `<defs><radialGradient id="qrGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${customStyle.gradientStart}"/><stop offset="100%" stop-color="${customStyle.gradientEnd}"/></radialGradient></defs>`;
        } else {
          const x2 = customStyle.gradientDir === "vertical" ? "0%" : "100%";
          const y2 = customStyle.gradientDir === "horizontal" ? "0%" : "100%";
          defs = `<defs><linearGradient id="qrGrad" x1="0%" y1="0%" x2="${x2}" y2="${y2}"><stop offset="0%" stop-color="${customStyle.gradientStart}"/><stop offset="100%" stop-color="${customStyle.gradientEnd}"/></linearGradient></defs>`;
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
        frameEls = `<rect x="6" y="6" width="${svgW - 12}" height="${svgH - 12}" rx="18" fill="none" stroke="${customStyle.frameColor}" stroke-width="6"/><rect x="12" y="${svgH - extraBottom + 6}" width="${svgW - 24}" height="${extraBottom - 16}" rx="12" fill="${customStyle.frameColor}"/><text x="${svgW / 2}" y="${svgH - extraBottom / 2}" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="24" text-anchor="middle" dominant-baseline="central">${cta}</text>`;
      }

      const bgEl = customStyle.isTransparent
        ? ""
        : `<rect width="${svgW}" height="${svgH}" fill="${settings.bgColor}"/>`;

      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}">${defs}${bgEl}${frameEls}${bodyEls}${eyeEls}</svg>`;
      const blob = new Blob([svgStr], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `happyqr-${contentType}-${Date.now()}.svg`;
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

  // Re-composite selected print poster whenever QR canvas updates (Part E3)
  useEffect(() => {
    if (!selectedPoster || !qrDataUrl || !canvasRef.current) {
      setPosterPreviewUrl(null);
      return;
    }
    let cancelled = false;
    setIsCompositingPoster(true);
    compositePosterWithQR(selectedPoster, canvasRef.current, 1)
      .then((res) => {
        if (cancelled) return;
        setPosterPreviewUrl(res.dataUrl);
        setPosterScanPassed(res.passed);
        setPosterScanError(res.error);
      })
      .catch(() => {
        if (!cancelled) {
          setPosterScanPassed(false);
          setPosterScanError("Could not render poster template.");
        }
      })
      .finally(() => {
        if (!cancelled) setIsCompositingPoster(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedPoster, qrDataUrl]);

  const handleDownloadPosterComposite = async (scale: 1 | 2) => {
    if (!selectedPoster || !canvasRef.current) return;
    if (!posterScanPassed) {
      showToast(posterScanError || "Poster composite failed scannability check.", "error");
      return;
    }
    try {
      const checkRes = await fetch("/api/check-limit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature: "poster" }),
      });
      const d = await checkRes.json();
      if (d.allowed === false) {
        showToast(d.reason || "Poster limit reached.", "error");
        if (d.tier === "anon") onLoginClick();
        return;
      }
    } catch {
      // continue if check fails
    }

    setIsCompositingPoster(true);
    try {
      const res = await compositePosterWithQR(selectedPoster, canvasRef.current, scale);
      if (!res.passed) {
        setPosterScanPassed(false);
        setPosterScanError(res.error);
        showToast(res.error || "Poster QR failed self-decode.", "error");
        return;
      }
      const a = document.createElement("a");
      a.href = res.dataUrl;
      a.download = `happyqr-poster-${selectedPoster.id}-${Date.now()}.png`;
      a.click();
      track("download_png", contentType, { poster: selectedPoster.id, scale });
      showToast(`Poster exported (${1408 * scale}×${1760 * scale}px)!`, "success");
    } finally {
      setIsCompositingPoster(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!(await verifyAndProceedWithLimit())) return;
    if (!qrDataUrl || !canvasRef.current) return;
    try {
      const { jsPDF } = await import("jspdf");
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
      pdf.save(`happyqr-${contentType}-${Date.now()}.pdf`);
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
  };

  const saveToHistory = (format?: string, svgString?: string) => {
    if (!text.trim() || !qrDataUrl) return;
    const entry: QRHistoryEntry = {
      id: Math.random().toString(36).slice(2),
      type: text.startsWith("http") ? "url" : "text",
      content: text,
      dataUrl: qrDataUrl,
      svgString,
      settings,
      createdAt: new Date(),
    };
    onGenerate(entry);
  };

  // ── Shape Picker Data ──
  const moduleShapes: { value: ModulePatternType; label: string; preview: React.ReactNode }[] = PATTERN_CATALOG.map((p) => ({
    value: p.id,
    label: p.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderPatternPreviewSVG(p.id) }} />,
  }));

  const outerShapes: { value: CornerOuterType; label: string; preview: React.ReactNode }[] = OUTER_EYE_CATALOG.map((o) => ({
    value: o.id,
    label: o.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderOuterEyePreviewSVG(o.id) }} />,
  }));

  const innerDots: { value: CornerInnerType; label: string; preview: React.ReactNode }[] = INNER_EYE_CATALOG.map((inn) => ({
    value: inn.id,
    label: inn.name,
    preview: <span dangerouslySetInnerHTML={{ __html: renderInnerEyePreviewSVG(inn.id) }} />,
  }));

  const icons = {

    square: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="7" height="7" rx="0.5" />
        <rect x="14" y="3" width="7" height="7" rx="0.5" />
        <rect x="3" y="14" width="7" height="7" rx="0.5" />
        <rect x="14" y="14" width="7" height="7" rx="0.5" />
      </svg>
    ),
    dot: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6.5" cy="6.5" r="3.5" />
        <circle cx="17.5" cy="6.5" r="3.5" />
        <circle cx="6.5" cy="17.5" r="3.5" />
        <circle cx="17.5" cy="17.5" r="3.5" />
      </svg>
    ),
    rounded: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="7" height="7" rx="2.5" />
        <rect x="14" y="3" width="7" height="7" rx="2.5" />
        <rect x="3" y="14" width="7" height="7" rx="2.5" />
        <rect x="14" y="14" width="7" height="7" rx="2.5" />
      </svg>
    ),
    diamond: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L22 12L12 22L2 12Z" />
      </svg>
    ),
    star: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L15 9H22L17 14L19 21L12 17L5 21L7 14L2 9H9Z" />
      </svg>
    ),
    lines: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <rect x="4" y="2" width="6" height="20" rx="1" />
        <rect x="14" y="2" width="6" height="20" rx="1" />
      </svg>
    ),
    outlineSquare: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <rect x="4" y="4" width="16" height="16" rx="1" />
      </svg>
    ),
    outlineRounded: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <rect x="4" y="4" width="16" height="16" rx="5" />
      </svg>
    ),
    outlineCircle: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="12" cy="12" r="8" />
      </svg>
    ),
    outlineLeaf: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M12 2C6 2 2 6 2 12C2 18 6 22 12 22C18 22 22 18 22 12C22 6 18 2 12 2Z" />
        <path d="M2 12C2 6 12 2 12 2" />
        <path d="M12 22C12 22 22 18 22 12" />
      </svg>
    ),
    outlineShield: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    outlineFlower: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="12" cy="12" r="8" strokeDasharray="3 3" />
        <rect x="4" y="4" width="16" height="16" rx="3" />
      </svg>
    ),
    arrowUp: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 19V5M12 5l-6 6M12 5l6 6" />
      </svg>
    ),
    arrowDown: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 5v14M12 19l-6-6M12 19l6-6" />
      </svg>
    ),
    arrowLeft: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M19 12H5M5 12l6-6M5 12l6 6" />
      </svg>
    ),
    arrowRight: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12h14M19 12l-6-6M19 12l6 6" />
      </svg>
    ),
    gradient: (
      <svg width="14" height="14" viewBox="0 0 24 24">
        <defs>
          <linearGradient id="grad-icon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <rect width="24" height="24" rx="4" fill="url(#grad-icon)" />
      </svg>
    ),
    solid: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <rect width="24" height="24" rx="4" />
      </svg>
    ),
  };

  const contentStatus = 
    contentType === "url" ? "Link" :
    contentType === "text" ? "Text" :
    contentType === "email" ? "Email" :
    contentType === "phone" ? "Phone" :
    contentType === "wifi" ? "WiFi" :
    contentType === "vcard" ? "Contact" :
    contentType === "pdf" ? "PDF File" :
    contentType === "audio" ? "Audio" : "";

  const shapesStatus = `${customStyle.moduleType.charAt(0).toUpperCase() + customStyle.moduleType.slice(1)}`;

  const colorsStatus = customStyle.isTransparent 
    ? "Transparent" 
    : customStyle.fgStyle === "solid" 
      ? settings.fgColor.toUpperCase() 
      : "Gradient";

  const logoStatus = logoPreview && bgImagePreview 
    ? "Logo + Wallpaper" 
    : logoPreview 
      ? "Logo Active" 
      : bgImagePreview 
        ? "Wallpaper Active" 
        : "None";

  const frameStatus = customStyle.frameStyle === "none" 
    ? "No Frame" 
    : "Frame Active";

  return (
    <>
      {/*/* ── Mobile Sticky Download Bar (while editing controls) ── */}
      {isMobileView && (
        <aside className="mobile-sticky-preview-bar" aria-label="Quick download bar">
          <button
            type="button"
            className="mobile-sticky-thumb"
            onClick={() => {
              const el = document.getElementById("qr-preview-panel");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            title="Scroll down to full preview"
            aria-label="Scroll down to full preview"
          >
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="QR Thumbnail" width={38} height={38} style={{ objectFit: "contain", borderRadius: "6px" }} />
            ) : (
              <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="spinner" style={{ width: 18, height: 18 }} />
              </div>
            )}
          </button>
          <div className="mobile-sticky-info">
            <span className="mobile-sticky-title">Ready to Export</span>
            <span className="mobile-sticky-sub">{contentType.toUpperCase()} · {customStyle.downloadSize}px</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm mobile-sticky-dl-btn"
            disabled={!qrDataUrl}
            onClick={handleDownloadPNG}
          >
            <Download size={14} />
            <span>Download</span>
          </button>
        </aside>
      )}

      {/* ── One-Click Templates Gallery (Part A4) ── */}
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
                className={`btn btn-sm ${templateCategory === cat ? "btn-primary" : "btn-ghost"}`}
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
      <div className="generator-grid fade-in">
      {/* Left controls panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {/* Slim 5-step progress rail (Part D5) */}
        <nav aria-label="QR Creation Steps" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4px", padding: "10px 14px", marginBottom: "8px", borderRadius: "12px", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", overflowX: "auto" }}>
          {[
            { id: "content", label: "1. Content" },
            { id: "shapes", label: "2. Design" },
            { id: "logo", label: "3. Logo" },
            { id: "frame", label: "4. Frame" },
            { id: "poster", label: "5. Poster" },
          ].map((step) => {
            const active = openSection === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setOpenSection(step.id as any)}
                style={{
                  fontSize: "12px",
                  fontWeight: active ? 700 : 500,
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                  background: active ? "var(--accent-tint)" : "transparent",
                  border: "none",
                  borderRadius: "8px",
                  padding: "6px 10px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 150ms ease",
                }}
              >
                {step.label}
              </button>
            );
          })}
        </nav>

        
        {/* Limitation Notification if reached */}
        {isLimitReached && (
          <div
            style={{
              background: "var(--accent-red)",
              color: "#ffffff",
              padding: "12px 18px",
              borderRadius: "var(--radius-md)",
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              {currentRole === "anon" && "Anonymous limit reached. Sign in for more QR codes!"}
              {currentRole === "free" && `Daily generation limit reached for Free users (${limitMax} per day). Upgrade to PRO!`}
              {currentRole === "pro" && `Daily generation limit reached for PRO users (${limitMax} per day).`}
            </span>
            {currentRole === "anon" && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={onLoginClick}
                style={{ height: "26px", fontSize: "11px", padding: "0 10px" }}
              >
                Sign In
              </button>
            )}
            {currentRole === "free" && (
              <a
                href="/pricing"
                className="btn btn-primary btn-sm"
                style={{ height: "26px", fontSize: "11px", padding: "0 10px" }}
              >
                View Pro Plan
              </a>
            )}
          </div>
        )}

        {/* Accordion Section 1: Content Input */}
        <div className={`collapsible-section ${openSection === "content" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "content" ? "expanded" : ""}`}
            onClick={() => toggleSection("content")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge section-badge-content">
                <Layers size={18} />
                <span className="badge-number">1</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">1. Content & Formats</span>
                  <span className={`section-status-chip ${openSection === "content" ? "chip-active" : "chip-default"}`}>
                    {contentStatus}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Choose your input type (URL, WiFi, Contact) or upload PDF/Audio documents to auto-host online.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {openSection === "content" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              
              {/* Content Formats Selector Grid */}
              <div>
                <label className="form-label">Select QR Format Type</label>
                <div className="format-switcher-grid">
                  {[
                    { id: "url", label: "Link", icon: <LinkIcon size={20} /> },
                    { id: "text", label: "Text", icon: <FileText size={20} /> },
                    { id: "email", label: "Email", icon: <Mail size={20} /> },
                    { id: "phone", label: "Phone", icon: <PhoneIcon size={20} /> },
                    { id: "wifi", label: "WiFi", icon: <WifiIcon size={20} /> },
                    { id: "vcard", label: "Contact", icon: <UserIcon size={20} /> },
                    { id: "pdf", label: "PDF File", icon: <FileIcon size={20} /> },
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
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`format-switcher-btn ${contentType === item.id ? "active" : ""}`}
                      onClick={() => setContentType(item.id as any)}
                    >
                      <span className="format-switcher-icon">{item.icon}</span>
                      <span className="format-switcher-label">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                {/* 1. URL LINK */}
                {contentType === "url" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="url-input">Website URL Link</label>
                    <input
                      id="url-input"
                      type="url"
                      className="form-input"
                      value={urlVal}
                      onChange={(e) => setUrlVal(e.target.value)}
                      placeholder="e.g. https://happyqr.vercel.app"
                    />
                  </div>
                )}

                {/* 2. TEXT */}
                {contentType === "text" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="text-input">Plain Text Message</label>
                    <textarea
                      id="text-input"
                      className="form-textarea"
                      value={textVal}
                      onChange={(e) => setTextVal(e.target.value)}
                      placeholder="Type your message text here..."
                    />
                  </div>
                )}

                {/* 3. EMAIL */}
                {contentType === "email" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="email-address">Recipient Email</label>
                      <input
                        id="email-address"
                        type="email"
                        className="form-input"
                        placeholder="recipient@example.com"
                        value={emailVal}
                        onChange={(e) => setEmailVal(e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="email-subject">Subject</label>
                      <input
                        id="email-subject"
                        type="text"
                        className="form-input"
                        placeholder="Subject title"
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="email-body">Message Body</label>
                      <textarea
                        id="email-body"
                        className="form-textarea"
                        placeholder="Write your email body message here..."
                        value={emailBody}
                        onChange={(e) => setEmailBody(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {/* 4. PHONE */}
                {contentType === "phone" && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="phone-number">Phone Number</label>
                    <input
                      id="phone-number"
                      type="tel"
                      className="form-input"
                      placeholder="e.g. +91 9999999999"
                      value={phoneVal}
                      onChange={(e) => setPhoneVal(e.target.value)}
                    />
                  </div>
                )}

                {/* 5. WIFI */}
                {contentType === "wifi" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="wifi-ssid">Network SSID (Name)</label>
                      <input
                        id="wifi-ssid"
                        type="text"
                        className="form-input"
                        placeholder="SSID Name"
                        value={wifiSsid}
                        onChange={(e) => setWifiSsid(e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="wifi-password">Password</label>
                      <input
                        id="wifi-password"
                        type="password"
                        className="form-input"
                        placeholder="Security Password"
                        value={wifiPassword}
                        onChange={(e) => setWifiPassword(e.target.value)}
                      />
                    </div>
                    <CustomDropdown
                      label="Security Type"
                      value={wifiSecurity}
                      onChange={(val) => setWifiSecurity(val)}
                      options={[
                        { value: "WPA", label: "WPA/WPA2" },
                        { value: "WEP", label: "WEP Security" },
                        { value: "nopass", label: "Open Network (No Password)" },
                      ]}
                    />
                  </div>
                )}

                {/* 6. VCARD CONTACT */}
                {contentType === "vcard" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div className="responsive-grid-2" style={{ gap: 10 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="first-name">First Name</label>
                        <input
                          id="first-name"
                          type="text"
                          className="form-input"
                          value={vFirstName}
                          onChange={(e) => setVFirstName(e.target.value)}
                        />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="last-name">Last Name</label>
                        <input
                          id="last-name"
                          type="text"
                          className="form-input"
                          value={vLastName}
                          onChange={(e) => setVLastName(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="responsive-grid-2" style={{ gap: 10 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="contact-phone">Phone</label>
                        <input
                          id="contact-phone"
                          type="tel"
                          className="form-input"
                          value={vPhone}
                          onChange={(e) => setVPhone(e.target.value)}
                        />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="contact-email">Email</label>
                        <input
                          id="contact-email"
                          type="email"
                          className="form-input"
                          value={vEmail}
                          onChange={(e) => setVEmail(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="responsive-grid-2" style={{ gap: 10 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="contact-org">Organization</label>
                        <input
                          id="contact-org"
                          type="text"
                          className="form-input"
                          value={vOrg}
                          onChange={(e) => setVOrg(e.target.value)}
                        />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="contact-web">Website</label>
                        <input
                          id="contact-web"
                          type="url"
                          className="form-input"
                          value={vWebsite}
                          onChange={(e) => setVWebsite(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. PDF FILE UPLOAD */}
                {contentType === "pdf" && (
                  <div>
                    <label className="form-label" htmlFor="pdf-file-upload">Upload PDF Document</label>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        id="pdf-file-upload"
                        ref={pdfInputRef}
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleCloudFileUpload(e, "pdf")}
                        style={{ display: "none" }}
                      />
                      <button
                        className="btn btn-secondary"
                        onClick={() => pdfInputRef.current?.click()}
                        style={{ flex: 1 }}
                        disabled={isUploading}
                      >
                        {isUploading ? <div className="spinner" /> : "Choose PDF File"}
                      </button>
                    </div>
                    {pdfUrl && (
                      <div style={{ marginTop: 12, fontSize: 12, color: "var(--accent-green)", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                        Active: {pdfName || "Document uploaded successfully"}
                      </div>
                    )}
                  </div>
                )}

                {/* 8. AUDIO FILE UPLOAD */}
                {contentType === "audio" && (
                  <div>
                    <label className="form-label" htmlFor="audio-file-upload">Upload Audio Track</label>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        id="audio-file-upload"
                        ref={audioInputRef}
                        type="file"
                        accept="audio/*"
                        onChange={(e) => handleCloudFileUpload(e, "audio")}
                        style={{ display: "none" }}
                      />
                      <button
                        className="btn btn-secondary"
                        onClick={() => audioInputRef.current?.click()}
                        style={{ flex: 1 }}
                        disabled={isUploading}
                      >
                        {isUploading ? <div className="spinner" /> : "Choose Audio File"}
                      </button>
                    </div>
                    {audioUrl && (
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
                      <button type="button" className={`btn btn-sm ${appPlatform === "play" ? "btn-primary" : "btn-secondary"}`} onClick={() => setAppPlatform("play")}>Google Play Store</button>
                      <button type="button" className={`btn btn-sm ${appPlatform === "ios" ? "btn-primary" : "btn-secondary"}`} onClick={() => setAppPlatform("ios")}>Apple App Store</button>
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
                        <button key={p} type="button" className={`btn btn-sm ${socialPlatform === p ? "btn-primary" : "btn-secondary"}`} onClick={() => setSocialPlatform(p)} style={{ textTransform: "capitalize" }}>{p}</button>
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
              </div>
            </div>
          )}
        </div>

        {/* Accordion Section 2: Pattern & Shapes */}
        <div className={`collapsible-section ${openSection === "shapes" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "shapes" ? "expanded" : ""}`}
            onClick={() => toggleSection("shapes")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge section-badge-shapes">
                <Shapes size={18} />
                <span className="badge-number">2</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">2. Pattern &amp; Shapes</span>
                  <span className={`section-status-chip ${openSection === "shapes" ? "chip-active" : "chip-default"}`}>
                    {shapesStatus}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Pick QR module shape, outer finder frame, and inner eye dot from visual previews.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openSection === "shapes" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Module Shape Tiles */}
              <div className="shape-picker-section">
                <div className="section-sub-header">
                  <span className="section-sub-title">Module Body Style</span>
                  <div className="section-sub-line" />
                </div>
                <div className="shape-picker-grid">
                  {moduleShapes.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      className={`shape-tile ${customStyle.moduleType === s.value ? "selected" : ""}`}
                      onClick={() => setCustomStyle((p) => ({ ...p, moduleType: s.value }))}
                      title={s.label}
                    >
                      <div className="shape-tile-preview">{s.preview}</div>
                      <span className="shape-tile-label">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Outer Corner Tiles */}
              <div className="shape-picker-section">
                <div className="section-sub-header">
                  <span className="section-sub-title">Outer Finder Frame</span>
                  <div className="section-sub-line" />
                </div>
                <div className="shape-picker-grid">
                  {outerShapes.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      className={`shape-tile ${customStyle.cornerOuter === s.value ? "selected" : ""}`}
                      onClick={() => setCustomStyle((p) => ({ ...p, cornerOuter: s.value }))}
                      title={s.label}
                    >
                      <div className="shape-tile-preview">{s.preview}</div>
                      <span className="shape-tile-label">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Inner Eye Dot Tiles */}
              <div className="shape-picker-section">
                <div className="section-sub-header">
                  <span className="section-sub-title">Inner Eye Dot</span>
                  <div className="section-sub-line" />
                </div>
                <div className="shape-picker-grid">
                  {innerDots.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      className={`shape-tile ${customStyle.cornerInner === s.value ? "selected" : ""}`}
                      onClick={() => setCustomStyle((p) => ({ ...p, cornerInner: s.value }))}
                      title={s.label}
                    >
                      <div className="shape-tile-preview">{s.preview}</div>
                      <span className="shape-tile-label">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Accordion Section 3: Colors & Transparency */}
        <div className={`collapsible-section ${openSection === "colors" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "colors" ? "expanded" : ""}`}
            onClick={() => toggleSection("colors")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge section-badge-colors">
                <Palette size={18} />
                <span className="badge-number">3</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">3. Colors & Transparency</span>
                  <span className={`section-status-chip ${openSection === "colors" ? "chip-active" : "chip-default"}`}>
                    {colorsStatus}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Set solid colors, linear/radial gradients, custom background colors, or enable alpha transparency.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openSection === "colors" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              
              {/* Foreground Coloring Style */}
              <CustomDropdown
                label="QR Foreground Fill Style"
                value={customStyle.fgStyle}
                onChange={(val) => setCustomStyle((p) => ({ ...p, fgStyle: val }))}
                options={[
                  { value: "solid", label: "Solid Fill Color", icon: icons.solid, description: "Applies a single custom solid flat shade across the entire QR matrix." },
                  { value: "gradient", label: "Linear & Radial Gradient", icon: icons.gradient, description: "Blends two custom colors dynamically for an artistic, modern effect." },
                ]}
              />

              {customStyle.fgStyle === "solid" ? (
                /* Solid Color Input with Presets */
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Curated Colour Palettes (12)</label>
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
                    <div className="color-presets-row">
                      {colorPresets.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className={`color-preset-swatch${settings.fgColor === c ? " active-swatch" : ""}`}
                          style={{ background: c }}
                          onClick={() => handleColorPreset(c)}
                          title={c}
                        />
                      ))}
                    </div>
                    <div className="color-picker-row">
                      <input
                        type="color"
                        id="fg-color"
                        className="color-swatch-input"
                        value={settings.fgColor}
                        onChange={(e) => { setSettings((p) => ({ ...p, fgColor: e.target.value })); setFgHex(e.target.value); }}
                      />
                      <input
                        type="text"
                        className="form-input color-hex-input"
                        value={fgHex}
                        onChange={(e) => handleFgChange(e.target.value)}
                        maxLength={7}
                      />
                      <button
                        type="button"
                        className="color-swap-btn"
                        onClick={handleSwapColors}
                        title="Swap FG / BG colors"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Gradient Color Inputs */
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
                          <span style={{ width: 14, height: 14, borderRadius: 4, background: `linear-gradient(135deg, ${gp.start}, ${gp.end})`, flexShrink: 0 }} />
                          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{gp.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="responsive-grid-2">
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Gradient Start</label>
                      <div className="color-picker-row">
                        <input
                          type="color"
                          className="color-swatch-input"
                          value={customStyle.gradientStart}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, gradientStart: e.target.value }))}
                        />
                        <input
                          type="text"
                          className="form-input color-hex-input"
                          value={customStyle.gradientStart}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, gradientStart: e.target.value }))}
                          maxLength={7}
                        />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Gradient End</label>
                      <div className="color-picker-row">
                        <input
                          type="color"
                          className="color-swatch-input"
                          value={customStyle.gradientEnd}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, gradientEnd: e.target.value }))}
                        />
                        <input
                          type="text"
                          className="form-input color-hex-input"
                          value={customStyle.gradientEnd}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, gradientEnd: e.target.value }))}
                          maxLength={7}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="responsive-grid-2">
                    <CustomDropdown
                      label="Gradient Type"
                      value={customStyle.gradientType}
                      onChange={(val) => setCustomStyle((p) => ({ ...p, gradientType: val }))}
                      direction="up"
                      options={[
                        { value: "linear", label: "Linear Gradient Flow", description: "Colors transition along a straight path (horizontal, vertical, diagonal)." },
                        { value: "radial", label: "Radial Gradient Glow", description: "Colors blend in a circular fashion radiating outward from the center." },
                      ]}
                    />

                    {customStyle.gradientType === "linear" && (
                      <CustomDropdown
                        label="Gradient Direction"
                        value={customStyle.gradientDir}
                        onChange={(val) => setCustomStyle((p) => ({ ...p, gradientDir: val }))}
                        direction="up"
                        align="right"
                        options={[
                          { value: "horizontal", label: "Horizontal Flow", icon: icons.arrowRight, description: "Gradient transitions smoothly from left to right." },
                          { value: "vertical", label: "Vertical Flow", icon: icons.arrowDown, description: "Gradient transitions smoothly from top to bottom." },
                          { value: "diagonal", label: "Diagonal Flow", icon: icons.arrowRight, description: "Gradient slides across the canvas from top-left to bottom-right." },
                        ]}
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Background Color & Transparent Toggles */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="form-label" style={{ marginBottom: 0 }}>Transparent Background</span>
                  <label className="switch-toggle-label" style={{ display: "flex", alignItems: "center", cursor: "pointer", gap: 8 }}>
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      checked={customStyle.isTransparent}
                      onChange={(e) => setCustomStyle((p) => ({ ...p, isTransparent: e.target.checked }))}
                    />
                    <span style={{ fontSize: 12, fontWeight: 600 }}>Enable Alpha</span>
                  </label>
                </div>

                {!customStyle.isTransparent && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="bg-color">Background Color</label>
                    <div className="color-picker-row">
                      <input
                        type="color"
                        id="bg-color"
                        className="color-swatch-input"
                        value={settings.bgColor}
                        onChange={(e) => { setSettings((p) => ({ ...p, bgColor: e.target.value })); setBgHex(e.target.value); }}
                      />
                      <input
                        type="text"
                        className="form-input color-hex-input"
                        value={bgHex}
                        onChange={(e) => handleBgChange(e.target.value)}
                        maxLength={7}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* QR Border Styling sub-section */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                <div className="section-sub-header" style={{ marginBottom: 6 }}>
                  <span className="section-sub-title">QR Code Border Outline</span>
                  <div className="section-sub-line" />
                </div>
                
                <CustomDropdown
                  label="QR Border Type"
                  value={customStyle.qrBorderType}
                  onChange={(val) => setCustomStyle((p) => ({ ...p, qrBorderType: val }))}
                  direction="up"
                  options={[
                    { value: "none", label: "No Border", description: "Default layout, no outer boundary outline wraps the QR matrix." },
                    { value: "solid", label: "Solid Border", description: "Wraps the QR code in a clean, solid color outline." },
                    { value: "dashed", label: "Dashed Border", description: "Outline with dash segments." },
                    { value: "dotted", label: "Dotted Border", description: "Outline composed of dotted elements." },
                    { value: "double", label: "Double Border", description: "Elegant double-ring outline wrapping the QR." },
                  ]}
                />

                {customStyle.qrBorderType !== "none" && (
                  <>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Border Outline Color</label>
                      <div className="color-picker-row">
                        <input
                          type="color"
                          className="color-swatch-input"
                          value={customStyle.qrBorderColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, qrBorderColor: e.target.value }))}
                        />
                        <input
                          type="text"
                          className="form-input color-hex-input"
                          value={customStyle.qrBorderColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, qrBorderColor: e.target.value }))}
                          maxLength={7}
                        />
                      </div>
                    </div>

                    <div className="responsive-grid-2">
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Border Thickness ({customStyle.qrBorderSize}px)</label>
                        <div className="slider-row">
                          <input
                            type="range"
                            className="form-slider"
                            min={2}
                            max={20}
                            step={1}
                            value={customStyle.qrBorderSize}
                            onChange={(e) => setCustomStyle((p) => ({ ...p, qrBorderSize: Number(e.target.value) }))}
                          />
                          <span className="slider-value">{customStyle.qrBorderSize}px</span>
                        </div>
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Border Corner Radius ({customStyle.qrBorderRadius}px)</label>
                        <div className="slider-row">
                          <input
                            type="range"
                            className="form-slider"
                            min={0}
                            max={40}
                            step={2}
                            value={customStyle.qrBorderRadius}
                            onChange={(e) => setCustomStyle((p) => ({ ...p, qrBorderRadius: Number(e.target.value) }))}
                          />
                          <span className="slider-value">{customStyle.qrBorderRadius}px</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Accordion Section 4: Logo & Background Images */}
        <div className={`collapsible-section ${openSection === "logo" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "logo" ? "expanded" : ""}`}
            onClick={() => toggleSection("logo")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge section-badge-logo">
                <ImageIcon size={18} />
                <span className="badge-number">4</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">4. Logo & Background Images</span>
                  <span className={`section-status-chip ${openSection === "logo" ? "chip-active" : "chip-default"}`}>
                    {logoStatus}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Embed center branding logos with safe margins, or upload custom background wallpaper images.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openSection === "logo" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Logo upload control */}
              <div>
                <label className="form-label" htmlFor="logo-upload">Center Branding Icon</label>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <input
                    id="logo-upload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    style={{ display: "none" }}
                  />
                  <button
                    className="btn btn-secondary"
                    onClick={() => fileInputRef.current?.click()}
                    style={{ flex: 1 }}
                  >
                    Choose Logo Icon
                  </button>
                  {logoPreview && (
                    <button className="btn btn-danger" onClick={handleRemoveLogo}>
                      Remove
                    </button>
                  )}
                </div>

                {logoPreview && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Logo Scale Size ({customStyle.logoScale}%)</label>
                      <div className="slider-row">
                        <input
                          type="range"
                          className="form-slider"
                          min={10}
                          max={26}
                          step={1}
                          value={customStyle.logoScale}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, logoScale: Number(e.target.value) }))}
                        />
                        <span className="slider-value">{customStyle.logoScale}%</span>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Logo Margin Spacing ({customStyle.logoPadding}px)</label>
                      <div className="slider-row">
                        <input
                          type="range"
                          className="form-slider"
                          min={0}
                          max={16}
                          step={1}
                          value={customStyle.logoPadding}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, logoPadding: Number(e.target.value) }))}
                        />
                        <span className="slider-value">{customStyle.logoPadding}px</span>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Logo Corner Radius ({customStyle.logoRadius ?? 8}px)</label>
                      <div className="slider-row">
                        <input
                          type="range"
                          className="form-slider"
                          min={0}
                          max={24}
                          step={1}
                          value={customStyle.logoRadius ?? 8}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, logoRadius: Number(e.target.value) }))}
                        />
                        <span className="slider-value">{customStyle.logoRadius ?? 8}px</span>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="logo-bg-color">Logo Backing Cover Color</label>
                      <div className="color-picker-row">
                        <input
                          type="color"
                          id="logo-bg-color"
                          className="color-swatch-input"
                          value={customStyle.logoBgColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, logoBgColor: e.target.value }))}
                        />
                        <input
                          type="text"
                          className="form-input color-hex-input"
                          value={customStyle.logoBgColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, logoBgColor: e.target.value }))}
                          maxLength={7}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Background Image Upload */}
              {!customStyle.isTransparent && (
                <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                  <label className="form-label" htmlFor="bg-image-upload">QR Matrix Background Image</label>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <input
                      id="bg-image-upload"
                      ref={bgImageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleBgImageUpload}
                      style={{ display: "none" }}
                    />
                    <button
                      className="btn btn-secondary"
                      onClick={() => bgImageInputRef.current?.click()}
                      style={{ flex: 1 }}
                    >
                      Choose Wallpaper Photo
                    </button>
                    {bgImagePreview && (
                      <button className="btn btn-danger" onClick={handleRemoveBgImage}>
                        Remove
                      </button>
                    )}
                  </div>

                  {bgImagePreview && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Wallpaper Opacity ({Math.round(customStyle.bgImageOpacity * 100)}%)</label>
                        <div className="slider-row">
                          <input
                            type="range"
                            className="form-slider"
                            min={0.1}
                            max={1.0}
                            step={0.05}
                            value={customStyle.bgImageOpacity}
                            onChange={(e) => setCustomStyle((p) => ({ ...p, bgImageOpacity: Number(e.target.value) }))}
                          />
                          <span className="slider-value">{Math.round(customStyle.bgImageOpacity * 100)}%</span>
                        </div>
                      </div>

                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Background Image Corner Radius ({customStyle.bgImageRadius ?? 0}px)</label>
                        <div className="slider-row">
                          <input
                            type="range"
                            className="form-slider"
                            min={0}
                            max={40}
                            step={1}
                            value={customStyle.bgImageRadius ?? 0}
                            onChange={(e) => setCustomStyle((p) => ({ ...p, bgImageRadius: Number(e.target.value) }))}
                          />
                          <span className="slider-value">{customStyle.bgImageRadius ?? 0}px</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          )}
        </div>

        {/* Accordion Section 5: Frames, Labels & Layout */}
        <div className={`collapsible-section ${openSection === "frame" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "frame" ? "expanded" : ""}`}
            onClick={() => toggleSection("frame")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge section-badge-frames">
                <Frame size={18} />
                <span className="badge-number">5</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">5. Frames, Labels &amp; Layout</span>
                  <span className={`section-status-chip ${openSection === "frame" ? "chip-active" : "chip-default"}`}>
                    {frameStatus}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Wrap your QR code in 20+ design frame CTAs, adjust quiet zone margins, and configure high-res quality exports.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openSection === "frame" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              
              {/* Visual Frame Picker (45+ frames in 7 categories) */}
              <div className="frame-picker-outer">
                <label className="form-label">Select Frame Style ({FRAME_CATALOG.length} styles)</label>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "10px" }}>
                  {["All", ...FRAME_CATEGORIES].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`btn btn-sm ${frameCategoryTab === cat ? "btn-primary" : "btn-ghost"}`}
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
                            className={`frame-tile ${customStyle.frameStyle === f.id ? "selected" : ""}`}
                            onClick={() =>
                              setCustomStyle((p) => ({
                                ...p,
                                frameStyle: f.id,
                                labelText: p.labelText && p.labelText !== "SCAN ME" ? p.labelText : f.defaultCta,
                              }))
                            }
                            title={f.name}
                          >
                            <div className="frame-tile-preview" dangerouslySetInnerHTML={{ __html: renderFramePreviewSVG(f) }} />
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
              )}

              {/* Quiet Zone/Margin Slider */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Quiet Zone Margin ({customStyle.marginSize}px)</label>
                <div className="slider-row">
                  <input
                    type="range"
                    className="form-slider"
                    min={0}
                    max={48}
                    step={2}
                    value={customStyle.marginSize}
                    onChange={(e) => setCustomStyle((p) => ({ ...p, marginSize: Number(e.target.value) }))}
                  />
                  <span className="slider-value">{customStyle.marginSize}px</span>
                </div>
              </div>

              {/* Frame Color picker if custom frame active */}
              {customStyle.frameStyle !== "none" && (
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Frame/Bubble Color</label>
                  <div className="color-picker-row">
                    <input
                      type="color"
                      className="color-swatch-input"
                      value={customStyle.frameColor}
                      onChange={(e) => setCustomStyle((p) => ({ ...p, frameColor: e.target.value }))}
                    />
                    <input
                      type="text"
                      className="form-input color-hex-input"
                      value={customStyle.frameColor}
                      onChange={(e) => setCustomStyle((p) => ({ ...p, frameColor: e.target.value }))}
                      maxLength={7}
                    />
                  </div>
                </div>
              )}

              {/* Text Label configuration */}
              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                <div className="form-group" style={{ marginBottom: 12 }}>
                  <label className="form-label" htmlFor="label-text-input">CTA Label Text</label>
                  <input
                    id="label-text-input"
                    type="text"
                    className="form-input"
                    value={customStyle.labelText}
                    onChange={(e) => setCustomStyle((p) => ({ ...p, labelText: e.target.value }))}
                    placeholder="e.g. SCAN TO DOWNLOAD / PAY HERE"
                  />
                </div>

                {customStyle.labelText.trim() && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    
                    {/* Font & Color selection */}
                    <div className="responsive-grid-2">
                      <CustomDropdown
                        label="Label Text Font"
                        value={customStyle.labelFont}
                        onChange={(val) => setCustomStyle((p) => ({ ...p, labelFont: val }))}
                        options={[
                          { value: "sans-serif", label: "Sans-Serif Geometric", description: "Clean, modern typography without serifs, ideal for tech brands." },
                          { value: "serif", label: "Classic Serif Type", description: "Traditional editorial typeface with decorative strokes, looks elegant." },
                          { value: "monospace", label: "Technical Monospace", description: "Fixed-width terminal fonts, excellent for coding and developer aesthetics." },
                        ]}
                      />
                      <CustomDropdown
                        label="Label Font Size"
                        value={customStyle.labelFontSize}
                        onChange={(val) => setCustomStyle((p) => ({ ...p, labelFontSize: val }))}
                        direction="up"
                        align="right"
                        options={[
                          { value: 16, label: "Small Font (16px)", description: "Discreet and compact lettering, keeps the layout subtle." },
                          { value: 20, label: "Compact Font (20px)", description: "Balanced text sizing, fits short CTA prompts perfectly." },
                          { value: 24, label: "Standard Font (24px)", description: "Standard lettering, readable from average scanning distances." },
                          { value: 28, label: "Medium Font (28px)", description: "Prominent text sizing, stands out clearly around the QR." },
                          { value: 32, label: "Large Font (32px)", description: "Bold and oversized lettering, emphasizes call-to-actions strongly." },
                        ]}
                      />
                    </div>

                    <div className="responsive-grid-2">
                      {/* Hide positions if Custom Frame is wrapping the labels */}
                      {customStyle.frameStyle === "none" ? (
                        <>
                          <CustomDropdown
                            label="Text Placement Side"
                            value={customStyle.labelPosition}
                            onChange={(val) => setCustomStyle((p) => ({ ...p, labelPosition: val }))}
                            direction="up"
                            options={[
                              { value: "top", label: "Top Alignment", icon: icons.arrowUp, description: "Places the custom text prompt directly above the QR code matrix." },
                              { value: "bottom", label: "Bottom Alignment", icon: icons.arrowDown, description: "Places the custom text prompt directly below the QR code matrix." },
                              { value: "left", label: "Left Side Alignment", icon: icons.arrowLeft, description: "Places the custom text prompt vertically on the left side of the QR." },
                              { value: "right", label: "Right Side Alignment", icon: icons.arrowRight, description: "Places the custom text prompt vertically on the right side of the QR." },
                            ]}
                          />
                          <CustomDropdown
                            label="Label Text Direction"
                            value={customStyle.labelOrientation}
                            onChange={(val) => setCustomStyle((p) => ({ ...p, labelOrientation: val }))}
                            direction="up"
                            align="right"
                            options={[
                              { value: "horizontal", label: "Horizontal Text Layout", description: "Standard reading alignment, letters read left to right." },
                              { value: "vertical", label: "Vertical Text Layout", description: "Rotates the label text vertically, ideal for side-aligned prompts." },
                            ]}
                          />
                        </>
                      ) : null}
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Label Text Color</label>
                      <div className="color-picker-row">
                        <input
                          type="color"
                          className="color-swatch-input"
                          value={customStyle.labelColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, labelColor: e.target.value }))}
                        />
                        <input
                          type="text"
                          className="form-input color-hex-input"
                          value={customStyle.labelColor}
                          onChange={(e) => setCustomStyle((p) => ({ ...p, labelColor: e.target.value }))}
                          maxLength={7}
                        />
                      </div>
                    </div>

                  </div>
                )}
              </div>

              {/* Advanced settings row (EC level and resolution size) */}
              <div className="responsive-grid-2" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
                <CustomDropdown
                  label="Download Quality Size"
                  value={customStyle.downloadSize}
                  onChange={(val) => setCustomStyle((p) => ({ ...p, downloadSize: val }))}
                  direction="up"
                  options={[
                    { value: 256, label: "Standard (256px)", description: "Compact image size, optimal for lightweight web layouts." },
                    { value: 512, label: "High Definition (512px)", description: "Sharp standard resolution, suitable for digital screens and cards." },
                    { value: 1024, label: "Ultra HD (1024px)", description: "Super high resolution, perfect for medium print sizes." },
                    { value: 2048, label: "Print Quality (2048px)", description: "Max-resolution layout, ideal for billboard posters and large prints." },
                  ]}
                />
                <CustomDropdown
                  label="Error Correction Level"
                  value={customStyle.errorCorrection}
                  onChange={(val) => setCustomStyle((p) => ({ ...p, errorCorrection: val }))}
                  direction="up"
                  align="right"
                  options={[
                    { value: "L", label: "Low Correction (7%)", description: "Fastest scanner response, best if the QR code is plain text." },
                    { value: "M", label: "Medium Correction (15%)", description: "Standard safety buffer, recommended for simple URL links." },
                    { value: "Q", label: "Quartile Correction (25%)", description: "High resilience, remains scannable even with minor scratches." },
                    { value: "H", label: "High Correction (30%)", description: "Maximum safety buffer, essential when overlaying center branding logos." },
                  ]}
                />
              </div>

            </div>
          )}
        </div>

        {/* Accordion Section 6: Print Posters (Part E) */}
        <div className={`collapsible-section ${openSection === "poster" ? "is-open" : ""}`}>
          <button
            className={`collapsible-trigger ${openSection === "poster" ? "expanded" : ""}`}
            onClick={() => toggleSection("poster")}
          >
            <div className="collapsible-trigger-left">
              <div className="section-icon-badge">
                <ImageIcon size={18} strokeWidth={1.8} />
                <span className="badge-number">6</span>
              </div>
              <div className="section-text-block">
                <div className="collapsible-trigger-title-row">
                  <span className="collapsible-trigger-title">6. Print Posters (QR Slot)</span>
                  <span className={`section-status-chip ${openSection === "poster" ? "chip-active" : "chip-default"}`}>
                    {selectedPoster ? selectedPoster.name : "Optional"}
                  </span>
                </div>
                <span className="collapsible-trigger-desc">Composite your QR directly into 1408×1760 print standee posters for UPI, Google Reviews, Maps, or Instagram.</span>
              </div>
            </div>
            <svg className="collapsible-trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          {openSection === "poster" && (
            <div className="collapsible-content" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "6px" }}>
                {POSTER_TEMPLATES.map((poster) => {
                  const isSelected = selectedPoster?.id === poster.id;
                  const isRecommended = poster.recommendedTypes.includes(contentType);
                  return (
                    <button
                      key={poster.id}
                      type="button"
                      onClick={() => {
                        setSelectedPoster(isSelected ? null : poster);
                        if (!isSelected) {
                          setSettings((p) => ({ ...p, bgColor: "#FFFFFF" }));
                          setBgHex("#FFFFFF");
                          setCustomStyle((p) => ({ ...p, isTransparent: false }));
                        }
                      }}
                      style={{
                        minWidth: "136px",
                        padding: "8px",
                        borderRadius: "12px",
                        border: isSelected ? "2px solid var(--accent)" : "1px solid var(--border-default)",
                        background: isSelected ? "var(--accent-tint)" : "var(--bg-input)",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={poster.file}
                        alt={poster.name}
                        width={120}
                        height={150}
                        loading="lazy"
                        style={{ width: "100%", height: "140px", objectFit: "cover", borderRadius: "8px" }}
                      />
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-primary)" }}>{poster.name}</span>
                      {isRecommended && (
                        <span className="pro-chip" style={{ fontSize: "9px", padding: "2px 6px", alignSelf: "flex-start" }}>
                          Perfect for this
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedPoster && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", paddingTop: "8px", borderTop: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: "12.5px", color: "var(--text-secondary)" }}>
                    Selected: <strong>{selectedPoster.name}</strong> (white QR background enforced)
                  </span>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedPoster(null)}>
                    Clear Poster
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* Right side canvas display panel */}
      <div id="qr-preview-panel" className="preview-sticky-wrapper" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Live QR Preview</div>
              <div className="card-subtitle">Aspect ratio 1:1 preview canvas</div>
            </div>
          </div>
          <div className="card-body">
            <div className="qr-preview-container">
              {/* Preview Wrapper Container with Module-Field Backdrop */}
              <div className={`qr-canvas-wrapper ${customStyle.isTransparent ? "checkerboard-bg" : ""}`}>
                <div className="qr-preview-module-backdrop" aria-hidden="true" />
                {isGenerating && (
                  <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10 }}>
                    <div className="spinner" />
                  </div>
                )}
                {/* White quiet-zone card with soft shadow (or composited poster preview) */}
                <div className="qr-quiet-zone-card" style={{ transition: "opacity 120ms ease" }}>
                  <canvas
                    ref={canvasRef}
                    style={{
                      display: qrDataUrl && !selectedPoster ? "block" : "none",
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                  {selectedPoster && posterPreviewUrl && (
                    <img
                      src={posterPreviewUrl}
                      alt={`${selectedPoster.name} QR composite preview`}
                      width={1408}
                      height={1760}
                      style={{ maxWidth: "100%", maxHeight: "340px", width: "auto", height: "auto", borderRadius: "8px", display: "block" }}
                    />
                  )}
                  {selectedPoster && isCompositingPoster && !posterPreviewUrl && (
                    <div className="spinner" />
                  )}
                  {!qrDataUrl && !isGenerating && (
                    <div className="qr-empty-state">
                      <span className="qr-empty-text">Type to generate QR</span>
                    </div>
                  )}
                </div>
              </div>

                {/* Contrast & Scannability Guards (Part A5) */}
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

                {selectedPoster && !posterScanPassed && posterScanError && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "10px", background: "rgba(248, 113, 113, 0.12)", border: "1px solid rgba(248, 113, 113, 0.35)", color: "var(--error)", fontSize: "12px", fontWeight: 600 }}>
                    <AlertCircle size={15} style={{ flexShrink: 0 }} />
                    <span>{posterScanError}</span>
                  </div>
                )}

                {selectedPoster && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ height: "48px" }}
                      disabled={!posterPreviewUrl || !posterScanPassed || isCompositingPoster}
                      onClick={() => handleDownloadPosterComposite(1)}
                    >
                      Download Poster (1×)
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ height: "48px" }}
                      disabled={!posterPreviewUrl || !posterScanPassed || isCompositingPoster}
                      onClick={() => handleDownloadPosterComposite(2)}
                    >
                      2× Print (2816×3520)
                    </button>
                  </div>
                )}

                {/* Action buttons */}
                <div className="qr-actions">
                  <div className="qr-png-split">
                    <button
                      id="btn-qr-dl-png"
                      className="btn btn-primary qr-png-main-btn"
                      disabled={!qrDataUrl || !selfScanPassed}
                      onClick={handleDownloadPNG}
                    >
                      Download PNG ({customStyle.downloadSize}px)
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary qr-png-chevron-btn"
                      disabled={!qrDataUrl}
                      onClick={() => setIsDesktopQualityOpen(!isDesktopQualityOpen)}
                      aria-label="Select PNG resolution"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    
                    {isDesktopQualityOpen && (
                      <div
                        className="custom-dropdown-menu"
                        style={{
                          position: "absolute",
                          bottom: "calc(100% + 6px)",
                          top: "auto",
                          right: 0,
                          zIndex: 1000,
                          width: "180px",
                          background: "var(--bg-card)",
                          border: "1px solid var(--border-default)",
                          borderRadius: "var(--radius-md)",
                          padding: "4px",
                          boxShadow: "var(--shadow-lg)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px",
                        }}
                      >
                        <div style={{ fontSize: "10px", fontWeight: 700, color: "var(--text-tertiary)", padding: "6px 8px", textTransform: "uppercase" }}>PNG Quality</div>
                        {PNG_SIZES.map((size) => (
                          <button
                            key={size}
                            type="button"
                            className={`custom-dropdown-item ${customStyle.downloadSize === size ? "selected" : ""}`}
                            style={{
                              padding: "6px 12px",
                              fontSize: "12px",
                              textAlign: "left",
                              width: "100%",
                              background: customStyle.downloadSize === size ? "var(--bg-elevated)" : "transparent",
                              color: "var(--text-primary)",
                              border: "none",
                              borderRadius: "var(--radius-sm)",
                              cursor: "pointer",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center"
                            }}
                            onClick={() => handleQualitySelect(size, false)}
                          >
                            <span>{size} x {size} px</span>
                            {size === 2048 && <span style={{ fontSize: "8px", background: "var(--accent-blue-muted)", color: "var(--accent-blue)", padding: "1px 4px", borderRadius: "3px" }}>Pro</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    id="btn-qr-dl-svg"
                    className="btn btn-secondary"
                    disabled={!text.trim() || !selfScanPassed}
                    onClick={handleDownloadSVG}
                  >
                    Download SVG
                  </button>
                  <button
                    id="btn-qr-dl-pdf"
                    className="btn btn-secondary"
                    disabled={!qrDataUrl || !selfScanPassed}
                    onClick={handleDownloadPDF}
                    title="Export Print-Ready PDF"
                  >
                    <FileDown size={14} />
                    <span>PDF</span>
                  </button>
                  <div className="qr-secondary-actions">
                    <button
                      id="btn-qr-test-scan"
                      className="btn btn-secondary"
                      style={{ flex: 1 }}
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
                    </button>
                    <button
                      id="btn-qr-share"
                      className="btn btn-secondary"
                      style={{ flex: 1 }}
                      disabled={!qrDataUrl}
                      onClick={handleShareQR}
                      title="Share QR Link & Image"
                    >
                      <Share2 size={14} />
                      <span>Share</span>
                    </button>
                    <button
                      id="btn-qr-copy"
                      className="copy"
                      disabled={!qrDataUrl}
                      onClick={handleCopyPNG}
                      aria-label="Copy QR image"
                    >
                      <span data-text-end="Copied!" data-text-initial="Copy QR" className="tooltip"></span>
                      <span>
                        <svg xmlSpace="preserve" viewBox="0 0 6.35 6.35" y="0" x="0" height="20" width="20" version="1.1" xmlns="http://www.w3.org/2000/svg" className="clipboard">
                          <g>
                            <path fill="currentColor" d="M2.43.265c-.3 0-.548.236-.573.53h-.328a.74.74 0 0 0-.735.734v3.822a.74.74 0 0 0 .735.734H4.82a.74.74 0 0 0 .735-.734V1.529a.74.74 0 0 0-.735-.735h-.328a.58.58 0 0 0-.573-.53zm0 .529h1.49c.032 0 .049.017.049.049v.431c0 .032-.017.049-.049.049H2.43c-.032 0-.05-.017-.05-.049V.843c0-.032.018-.05.05-.05zm-.901.53h.328c.026.292.274.528.573.528h1.49a.58.58 0 0 0 .573-.529h.328a.2.2 0 0 1 .206.206v3.822a.2.2 0 0 1-.206.205H1.53a.2.2 0 0 1-.206-.205V1.529a.2.2 0 0 1 .206-.206z"></path>
                          </g>
                        </svg>
                        <svg xmlSpace="preserve" viewBox="0 0 24 24" y="0" x="0" height="18" width="18" version="1.1" xmlns="http://www.w3.org/2000/svg" className="checkmark">
                          <g>
                            <path fill="currentColor" d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"></path>
                          </g>
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Content preview & copy text */}
                {text.trim() && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <div className="copy-text-row" style={{ flex: 1, minWidth: 0 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, opacity: 0.5 }}>
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                      </svg>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                        {text.length > 60 ? text.slice(0, 60) + "…" : text}
                      </span>
                    </div>
                    <button
                      id="btn-copy-text"
                      className="copy"
                      onClick={handleCopyText}
                    >
                      <span data-text-end="Copied!" data-text-initial="Copy Text" className="tooltip"></span>
                      <span>
                        <svg xmlSpace="preserve" viewBox="0 0 6.35 6.35" y="0" x="0" height="20" width="20" version="1.1" xmlns="http://www.w3.org/2000/svg" className="clipboard">
                          <g>
                            <path fill="currentColor" d="M2.43.265c-.3 0-.548.236-.573.53h-.328a.74.74 0 0 0-.735.734v3.822a.74.74 0 0 0 .735.734H4.82a.74.74 0 0 0 .735-.734V1.529a.74.74 0 0 0-.735-.735h-.328a.58.58 0 0 0-.573-.53zm0 .529h1.49c.032 0 .049.017.049.049v.431c0 .032-.017.049-.049.049H2.43c-.032 0-.05-.017-.05-.049V.843c0-.032.018-.05.05-.05zm-.901.53h.328c.026.292.274.528.573.528h1.49a.58.58 0 0 0 .573-.529h.328a.2.2 0 0 1 .206.206v3.822a.2.2 0 0 1-.206.205H1.53a.2.2 0 0 1-.206-.205V1.529a.2.2 0 0 1 .206-.206z"></path>
                          </g>
                        </svg>
                        <svg xmlSpace="preserve" viewBox="0 0 24 24" y="0" x="0" height="18" width="18" version="1.1" xmlns="http://www.w3.org/2000/svg" className="checkmark">
                          <g>
                            <path fill="currentColor" d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"></path>
                          </g>
                        </svg>
                      </span>
                    </button>
                  </div>
                )}

                {/* Pro Tips Card */}
                <div className="pro-tips-card">
                  <div className="pro-tips-header">
                    <Sparkles size={14} className="pro-tips-icon" />
                    <span className="pro-tips-title">Pro Tip</span>
                  </div>
                  <p className="pro-tips-body">
                    QR codes scan fastest when printed on a clean white quiet zone with high contrast. Use SVG vector export for sharp physical printing at any scale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Test Scan Modal (Part A5) */}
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
                {selfScanPassed ? `Decoded payload: ${text}` : selfScanError}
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
                      const { default: jsQR } = await import("jsqr");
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
}
