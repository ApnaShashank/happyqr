const path = require("path");
const sharp = require("sharp");
const QRCode = require("qrcode");
const jsQR = require("jsqr");

const posters = [
  { id: "poster-instagram", file: "public/templates/poster-instagram.webp", qrBox: { x: 19, y: 33.5, w: 62, h: 47.5 }, url: "https://instagram.com/happyqr" },
  { id: "poster-google-review", file: "public/templates/poster-google-review.webp", qrBox: { x: 19, y: 39, w: 62, h: 48.5 }, url: "https://g.page/r/happyqr/review" },
  { id: "poster-maps", file: "public/templates/poster-maps.webp", qrBox: { x: 17.5, y: 31, w: 65, h: 52.5 }, url: "https://maps.google.com/?q=28.6139,77.2090" },
  { id: "poster-upi-pay", file: "public/templates/poster-upi-pay.webp", qrBox: { x: 23, y: 36, w: 54, h: 42.5 }, url: "upi://pay?pa=happyqr@okaxis&pn=HappyQR&cu=INR" },
];

async function run() {
  const W = 1408;
  const H = 1760;
  for (const p of posters) {
    const bx = Math.round((p.qrBox.x / 100) * W);
    const by = Math.round((p.qrBox.y / 100) * H);
    const bw = Math.round((p.qrBox.w / 100) * W);
    const bh = Math.round((p.qrBox.h / 100) * H);
    const pad = Math.round(bw * 0.07);
    const qrSize = Math.min(bw - pad * 2, bh - pad * 2);

    const qrBuf = await QRCode.toBuffer(p.url, { width: qrSize, margin: 2, errorCorrectionLevel: "H" });
    const dx = Math.round(bx + (bw - qrSize) / 2);
    const dy = Math.round(by + (bh - qrSize) / 2);

    const composite = await sharp(path.join(__dirname, "..", p.file))
      .composite([{ input: qrBuf, left: dx, top: dy }])
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const decoded = jsQR(new Uint8ClampedArray(composite.data), composite.info.width, composite.info.height);
    if (!decoded || decoded.data !== p.url) {
      throw new Error(`Self-decode failed for ${p.id}`);
    }
    console.log(`✓ ${p.id}: composited (${W}x${H}) & decoded "${decoded.data}"`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
