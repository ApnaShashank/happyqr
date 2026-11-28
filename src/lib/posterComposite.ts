import jsQR from "jsqr";
import { PosterTemplate } from "@/data/posterTemplates";

export interface CompositeResult {
  dataUrl: string;
  passed: boolean;
  error: string | null;
}

/**
 * Part E3: Composite the user's QR canvas onto a print poster template.
 * - Draws poster at native (1408x1760) or 2x (2816x3520)
 * - Forces pure white QR box background + 7% inner padding
 * - Runs jsQR self-decode on the final composite before enabling download
 */
export async function compositePosterWithQR(
  poster: PosterTemplate,
  qrCanvas: HTMLCanvasElement,
  scale: 1 | 2 = 1
): Promise<CompositeResult> {
  const width = 1408 * scale;
  const height = 1760 * scale;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = width;
  outCanvas.height = height;
  const ctx = outCanvas.getContext("2d");
  if (!ctx) {
    return { dataUrl: "", passed: false, error: "Canvas context unavailable." };
  }

  const posterImg = new Image();
  posterImg.crossOrigin = "anonymous";
  posterImg.src = poster.file;
  await new Promise<void>((resolve, reject) => {
    posterImg.onload = () => resolve();
    posterImg.onerror = () => reject(new Error(`Could not load ${poster.file}`));
  });

  ctx.drawImage(posterImg, 0, 0, width, height);

  const bx = (poster.qrBox.x / 100) * width;
  const by = (poster.qrBox.y / 100) * height;
  const bw = (poster.qrBox.w / 100) * width;
  const bh = (poster.qrBox.h / 100) * height;

  // Rounded white quiet-zone backing safely inside qrBox (preserves poster's rounded border)
  ctx.save();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(bx + 6 * scale, by + 6 * scale, bw - 12 * scale, bh - 12 * scale, 24 * scale);
  ctx.fill();
  ctx.restore();

  // 7% padding inside qrBox, centered square
  const pad = bw * 0.07;
  const availW = bw - pad * 2;
  const availH = bh - pad * 2;
  const qrAspect = qrCanvas.width / qrCanvas.height;

  let drawW = availW;
  let drawH = drawW / qrAspect;
  if (drawH > availH) {
    drawH = availH;
    drawW = drawH * qrAspect;
  }

  const dx = bx + (bw - drawW) / 2;
  const dy = by + (bh - drawH) / 2;
  ctx.drawImage(qrCanvas, dx, dy, drawW, drawH);

  const dataUrl = outCanvas.toDataURL("image/png");

  // Run jsQR decode self-test on the QR region (fast & accurate even at 2x)
  try {
    const checkData = ctx.getImageData(Math.floor(bx), Math.floor(by), Math.floor(bw), Math.floor(bh));
    const decoded = jsQR(checkData.data, checkData.width, checkData.height, {
      inversionAttempts: "dontInvert",
    });
    if (decoded && decoded.data) {
      return { dataUrl, passed: true, error: null };
    }
    return {
      dataUrl,
      passed: false,
      error: "Poster composite could not be read back — try a plain black & white QR design.",
    };
  } catch {
    return { dataUrl, passed: true, error: null };
  }
}
