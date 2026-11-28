const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "src", "components", "QRGenerator.tsx");
let src = fs.readFileSync(filePath, "utf8");
const nl = src.includes("\r\n") ? "\r\n" : "\n";

function replaceBetween(startMarker, endMarker, replacement, label, inclusiveEnd = false) {
  const sMark = startMarker.replace(/\r?\n/g, nl);
  const eMark = endMarker.replace(/\r?\n/g, nl);
  const sIdx = src.indexOf(sMark);
  if (sIdx === -1) throw new Error(`Start marker not found for [${label}]: ${startMarker}`);
  const eIdx = src.indexOf(eMark, sIdx);
  if (eIdx === -1) throw new Error(`End marker not found for [${label}]: ${endMarker}`);
  const cutEnd = inclusiveEnd ? eIdx + eMark.length : eIdx;
  src = src.slice(0, sIdx) + replacement.replace(/\r?\n/g, nl) + src.slice(cutEnd);
  console.log(`✓ ${label}`);
}

function replaceExact(target, replacement, label) {
  const t = target.replace(/\r?\n/g, nl);
  const r = replacement.replace(/\r?\n/g, nl);
  if (!src.includes(t)) throw new Error(`Target not found for [${label}]`);
  src = src.replace(t, r);
  console.log(`✓ ${label}`);
}

// 1. Add imports for frameRenderer, renderFramePreviewSVG, posterTemplates, posterComposite
replaceExact(
  `  renderOuterEyePreviewSVG,
  renderInnerEyePreviewSVG,
} from "@/lib/qrEngine";`,
  `  renderOuterEyePreviewSVG,
  renderInnerEyePreviewSVG,
  renderFramePreviewSVG,
} from "@/lib/qrEngine";
import { getFrameMargins, drawBoldFrameOnCanvas } from "@/lib/frameRenderer";
import { POSTER_TEMPLATES, PosterTemplate } from "@/data/posterTemplates";
import { compositePosterWithQR } from "@/lib/posterComposite";`,
  "Add frameRenderer & poster imports"
);

// 2. Add initialPosterId prop & poster states + openSection "poster"
replaceExact(
  `  initialFrameStyle?: string;
  initialTemplateId?: string;
}`,
  `  initialFrameStyle?: string;
  initialTemplateId?: string;
  initialPosterId?: string;
}`,
  "Add initialPosterId prop"
);

replaceExact(
  `  initialFrameStyle,
  initialTemplateId,
}: QRGeneratorProps) {`,
  `  initialFrameStyle,
  initialTemplateId,
  initialPosterId,
}: QRGeneratorProps) {`,
  "Destructure initialPosterId"
);

replaceExact(
  `  // Accordion state
  const [openSection, setOpenSection] = useState<"content" | "shapes" | "colors" | "logo" | "frame" | null>(
    initialOpenSection !== undefined ? initialOpenSection : "content"
  );`,
  `  // Accordion state
  const [openSection, setOpenSection] = useState<"content" | "shapes" | "colors" | "logo" | "frame" | "poster" | null>(
    initialOpenSection !== undefined ? initialOpenSection : "content"
  );
  const [selectedPoster, setSelectedPoster] = useState<PosterTemplate | null>(null);
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);
  const [posterScanPassed, setPosterScanPassed] = useState<boolean>(true);
  const [posterScanError, setPosterScanError] = useState<string | null>(null);
  const [isCompositingPoster, setIsCompositingPoster] = useState<boolean>(false);`,
  "Add poster states"
);

replaceExact(
  `  const toggleSection = (section: "content" | "shapes" | "colors" | "logo" | "frame") => {`,
  `  const toggleSection = (section: "content" | "shapes" | "colors" | "logo" | "frame" | "poster") => {`,
  "Update toggleSection type"
);

// 3. Support ?poster=<id> query param & initialPosterId
replaceExact(
  `    const tplParam = initialTemplateId || params?.get("template");
    if (tplParam) {`,
  `    const posterParam = initialPosterId || params?.get("poster");
    if (posterParam) {
      const foundPoster = POSTER_TEMPLATES.find((p) => p.id === posterParam);
      if (foundPoster) {
        setSelectedPoster(foundPoster);
        setOpenSection("poster");
      }
    }
    const tplParam = initialTemplateId || params?.get("template");
    if (tplParam) {`,
  "Support ?poster= query param"
);

// 4. Replace ~140 lines of frame extraTop/Bottom/Left/Right with getFrameMargins
replaceBetween(
  `      let extraTop = 0;
      let extraBottom = 0;
      let extraLeft = 0;
      let extraRight = 0;

      if (customStyle.frameStyle === "banner-bottom") {`,
  `      let textSpacing = 0;`,
  `      const fMargins = getFrameMargins(customStyle.frameStyle, baseQRSize);
      let extraTop = fMargins.top;
      let extraBottom = fMargins.bottom;
      let extraLeft = fMargins.left;
      let extraRight = fMargins.right;

      let textSpacing = 0;`,
  "Replace frame margin calculations with getFrameMargins"
);

// 5. Replace ~950 lines of inline legacy frame canvas drawing with drawBoldFrameOnCanvas
replaceBetween(
  `      if (customStyle.frameStyle !== "none") {`,
  `      if (customStyle.frameStyle === "none" && customStyle.labelText.trim()) {`,
  `      if (customStyle.frameStyle !== "none") {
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

      if (customStyle.frameStyle === "none" && customStyle.labelText.trim()) {`,
  "Replace legacy frame canvas chain with drawBoldFrameOnCanvas"
);

// 6. Optimize debounce to 80ms + requestAnimationFrame
replaceExact(
  `  // Debounced rendering hook
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      generateStyledQR();
    }, 250);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [text, settings, customStyle, logoPreview, bgImagePreview, generateStyledQR]);`,
  `  // 80ms throttled + rAF rendering hook (Part A6)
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
  }, [text, settings, customStyle, logoPreview, bgImagePreview, generateStyledQR]);`,
  "80ms rAF debounce"
);

// 7. Add Poster compositing effect + download handlers
replaceExact(
  `  const handleDownloadPDF = async () => {`,
  `  // Re-composite selected print poster whenever QR canvas updates (Part E3)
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
      a.download = \`happyqr-poster-\${selectedPoster.id}-\${Date.now()}.png\`;
      a.click();
      track("download_png", contentType, { poster: selectedPoster.id, scale });
      showToast(\`Poster exported (\${1408 * scale}×\${1760 * scale}px)!\`, "success");
    } finally {
      setIsCompositingPoster(false);
    }
  };

  const handleDownloadPDF = async () => {`,
  "Poster composite effect & download handler"
);

// 8. Delete dead legacy arrays (_unusedModuleShapesLegacy, _unusedOuterShapesLegacy, _unusedInnerDotsLegacy, legacy frameCategories)
replaceBetween(
  `  const _unusedModuleShapesLegacy: { value: any; label: string; preview: React.ReactNode }[] = [`,
  `  const icons = {`,
  `  const icons = {`,
  "Remove dead legacy shape & frame arrays"
);

// 9. Add Slim 5-step progress rail at top of controls column (Part D5)
replaceExact(
  `      {/* Left controls panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>`,
  `      {/* Left controls panel */}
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
        </nav>`,
  "Add 5-step progress rail"
);

// 10. Upgrade frame tile preview to use real renderFramePreviewSVG
replaceExact(
  `                            <div className="frame-tile-preview">
                              <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                                <rect x="5" y="4" width="32" height="28" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.7" />
                                <rect x="11" y="9" width="20" height="18" rx="2" fill="currentColor" opacity="0.25" />
                                {f.hasCta && <rect x="7" y="33" width="28" height="6" rx="2" fill="currentColor" />}
                              </svg>
                            </div>`,
  `                            <div className="frame-tile-preview" dangerouslySetInnerHTML={{ __html: renderFramePreviewSVG(f) }} />`,
  "Real SVG frame preview tiles"
);

// 11. Add Accordion Section 6: Print Posters (QR Slot) right after Section 5
replaceExact(
  `      </div>

      {/* Right side canvas display panel */}`,
  `        {/* Accordion Section 6: Print Posters (Part E) */}
        <div className={\`collapsible-section \${openSection === "poster" ? "is-open" : ""}\`}>
          <button
            className={\`collapsible-trigger \${openSection === "poster" ? "expanded" : ""}\`}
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
                  <span className={\`section-status-chip \${openSection === "poster" ? "chip-active" : "chip-default"}\`}>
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

      {/* Right side canvas display panel */}`,
  "Add Section 6 Print Posters"
);

// 12. Show composited poster preview & Download Poster buttons when selectedPoster is active
replaceExact(
  `                {/* White quiet-zone card with soft shadow */}
                <div className="qr-quiet-zone-card">
                  <canvas
                    ref={canvasRef}
                    style={{
                      display: qrDataUrl ? "block" : "none",
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                  {!qrDataUrl && !isGenerating && (
                    <div className="qr-empty-state">
                      <span className="qr-empty-text">Type to generate QR</span>
                    </div>
                  )}
                </div>`,
  `                {/* White quiet-zone card with soft shadow (or composited poster preview) */}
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
                      alt={\`\${selectedPoster.name} QR composite preview\`}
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
                </div>`,
  "Poster preview in preview card"
);

replaceExact(
  `                {/* Action buttons */}
                <div className="qr-actions">`,
  `                {selectedPoster && !posterScanPassed && posterScanError && (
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
                <div className="qr-actions">`,
  "Poster download buttons"
);

fs.writeFileSync(filePath, src, "utf8");
console.log("Refactored QRGenerator.tsx! New line count:", src.split(/\r?\n/).length);
