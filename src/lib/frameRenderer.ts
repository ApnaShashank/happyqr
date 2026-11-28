import { FRAME_CATALOG } from "@/lib/qrEngine";

export interface FrameMargins {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/**
 * Part C4: Breathing room — QR sits inside the frame with >= 6% padding on all sides,
 * and labelled frames reserve >= 11% of frame height for the bold CTA bar.
 */
export function getFrameMargins(frameStyle: string, baseQRSize: number): FrameMargins {
  if (frameStyle === "none") {
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }
  const pad = Math.round(baseQRSize * 0.07); // >= 6% breathing room
  const ctaH = Math.round(baseQRSize * 0.16); // >= 11% bold CTA bar height

  if (frameStyle === "banner-top" || frameStyle === "minimal-top-dark" || frameStyle === "minimal-top-light" || frameStyle === "bubble-top") {
    return { top: ctaH + pad * 0.5, bottom: pad, left: pad, right: pad };
  }
  if (frameStyle === "corners-only" || frameStyle === "double-border") {
    return { top: pad, bottom: pad, left: pad, right: pad };
  }
  if (
    frameStyle === "pay-here-upi" ||
    frameStyle === "wifi-here" ||
    frameStyle === "menu-tent" ||
    frameStyle === "follow-us-social" ||
    frameStyle === "review-us-stars" ||
    frameStyle === "shopping-bag" ||
    frameStyle === "tag-pendant" ||
    frameStyle === "gift-box" ||
    frameStyle === "trophy"
  ) {
    return { top: Math.round(baseQRSize * 0.11), bottom: ctaH, left: pad, right: pad };
  }

  return { top: pad, bottom: ctaH, left: pad, right: pad };
}

function drawAutoFitUppercaseCTA(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  cx: number,
  cy: number,
  maxW: number,
  textColor: string,
  baseQRSize: number,
  fontFamily: string
) {
  const text = rawText.toUpperCase();
  let sz = Math.round(baseQRSize * 0.062);
  ctx.font = `800 ${sz}px ${fontFamily}`;
  while (sz > 12 && ctx.measureText(text).width > maxW) {
    sz -= 1;
    ctx.font = `800 ${sz}px ${fontFamily}`;
  }
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "1px";
  }
  ctx.fillText(text, cx, cy);
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  }
}

function drawSmallSolidStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a1 = ((i * 2 - 0.5) / 5) * Math.PI * 2;
    const a2 = ((i * 2 + 0.5) / 5) * Math.PI * 2;
    if (i === 0) ctx.moveTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
    else ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
    ctx.lineTo(cx + Math.cos(a2) * r * 0.42, cy + Math.sin(a2) * r * 0.42);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Part C: BOLD and CLEAN frame renderer.
 * - Thick solid strokes only (>= 4px minimum visual weight; scaled with baseQRSize)
 * - Flat single-colour artwork (frameColor + white/neutral)
 * - Solid filled CTA bar with bold white uppercase text
 */
export function drawBoldFrameOnCanvas(
  ctx: CanvasRenderingContext2D,
  frameStyle: string,
  frameColor: string,
  rawCtaText: string,
  fontFamily: string,
  canvasW: number,
  canvasH: number,
  baseQRSize: number,
  margins: FrameMargins
) {
  if (frameStyle === "none") return;

  const meta = FRAME_CATALOG.find((f) => f.id === frameStyle);
  const cta = (rawCtaText || meta?.defaultCta || "SCAN ME").trim();
  const strokeW = Math.max(6, Math.round(baseQRSize * 0.016)); // ~8px at 512px
  const half = strokeW / 2 + 2;
  const radius = frameStyle.includes("sticker") || frameStyle.includes("bubble") ? Math.round(baseQRSize * 0.065) : Math.round(baseQRSize * 0.04);

  ctx.save();
  ctx.strokeStyle = frameColor;
  ctx.fillStyle = frameColor;
  ctx.lineWidth = strokeW;

  // Special corner-only frame
  if (frameStyle === "corners-only") {
    const len = Math.round(baseQRSize * 0.12);
    const p = half;
    const drawCorner = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();
    };
    drawCorner(p, p + len, p, p, p + len, p);
    drawCorner(canvasW - p - len, p, canvasW - p, p, canvasW - p, p + len);
    drawCorner(p, canvasH - p - len, p, canvasH - p, p + len, canvasH - p);
    drawCorner(canvasW - p - len, canvasH - p, canvasW - p, canvasH - p, canvasW - p, canvasH - p - len);
    ctx.restore();
    return;
  }

  // Outer bold frame border
  ctx.beginPath();
  ctx.roundRect(half, half, canvasW - half * 2, canvasH - half * 2, radius);
  ctx.stroke();

  // Optional top badge for specialized categories
  if (
    frameStyle === "pay-here-upi" ||
    frameStyle === "wifi-here" ||
    frameStyle === "menu-tent" ||
    frameStyle === "follow-us-social" ||
    frameStyle === "review-us-stars"
  ) {
    if (frameStyle === "review-us-stars") {
      const starY = margins.top * 0.52;
      const gap = baseQRSize * 0.075;
      for (let i = -2; i <= 2; i++) {
        drawSmallSolidStar(ctx, canvasW / 2 + i * gap, starY, baseQRSize * 0.028, frameColor);
      }
    } else {
      const badgeW = canvasW * 0.48;
      const badgeH = margins.top * 0.72;
      ctx.fillStyle = frameColor;
      ctx.beginPath();
      ctx.roundRect((canvasW - badgeW) / 2, half, badgeW, badgeH, [0, 0, 12, 12]);
      ctx.fill();
      const topTxt =
        frameStyle === "pay-here-upi"
          ? "UPI / BHIM"
          : frameStyle === "wifi-here"
            ? "FREE WIFI"
            : frameStyle === "menu-tent"
              ? "MENU"
              : "CONNECT";
      drawAutoFitUppercaseCTA(ctx, topTxt, canvasW / 2, half + badgeH / 2, badgeW - 20, "#FFFFFF", baseQRSize * 0.7, fontFamily);
    }
  } else if (frameStyle === "shopping-bag") {
    // Solid handle arc at top
    ctx.beginPath();
    ctx.arc(canvasW / 2, half + margins.top * 0.55, baseQRSize * 0.09, Math.PI, 0);
    ctx.stroke();
  } else if (frameStyle === "tag-pendant") {
    ctx.beginPath();
    ctx.arc(canvasW / 2, half + margins.top * 0.45, baseQRSize * 0.025, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Bold CTA bar (top or bottom)
  if (!meta || meta.hasCta) {
    const isTop =
      frameStyle === "banner-top" ||
      frameStyle === "minimal-top-dark" ||
      frameStyle === "minimal-top-light" ||
      frameStyle === "bubble-top";

    const isLightBar = frameStyle === "minimal-bottom-light" || frameStyle === "minimal-top-light";
    const barH = isTop ? margins.top - half : margins.bottom - half;
    const barY = isTop ? half : canvasH - margins.bottom;

    ctx.fillStyle = isLightBar ? "#F4F4F6" : frameColor;
    ctx.beginPath();
    ctx.roundRect(
      half,
      barY,
      canvasW - half * 2,
      barH,
      isTop ? [radius - 2, radius - 2, 0, 0] : [0, 0, radius - 2, radius - 2]
    );
    ctx.fill();

    drawAutoFitUppercaseCTA(
      ctx,
      cta,
      canvasW / 2,
      barY + barH / 2,
      canvasW - half * 4,
      isLightBar ? frameColor : "#FFFFFF",
      baseQRSize,
      fontFamily
    );
  }

  ctx.restore();
}
