const path = require("path");
const sharp = require("sharp");
const QRCode = require("qrcode");
const jsQR = require("jsqr");

const posters = [
  { id: "poster-instagram", file: "public/templates/poster-instagram.webp", qrBox: { x: 21.9, y: 32.9, w: 56.3, h: 44.7 }, url: "https://instagram.com/happyqr" },
  { id: "poster-google-review", file: "public/templates/poster-google-review.webp", qrBox: { x: 23.7, y: 43.8, w: 52.2, h: 41.2 }, url: "https://g.page/r/happyqr/review" },
  { id: "poster-maps", file: "public/templates/poster-maps.webp", qrBox: { x: 22.2, y: 38.9, w: 55.5, h: 43.8 }, url: "https://maps.google.com/?q=28.6139,77.2090" },
  { id: "poster-upi-pay", file: "public/templates/poster-upi-pay.webp", qrBox: { x: 22.8, y: 35.7, w: 54.0, h: 41.6 }, url: "upi://pay?pa=happyqr@okaxis&pn=HappyQR&cu=INR" },
  { id: "poster-menu", file: "public/templates/poster-menu.webp", qrBox: { x: 23.7, y: 31.3, w: 52.8, h: 41.8 }, url: "https://happyqr.io/menu" },
  { id: "poster-whatsapp", file: "public/templates/poster-whatsapp.webp", qrBox: { x: 21.2, y: 25.9, w: 57.7, h: 45.5 }, url: "https://wa.me/919876543210" },
  { id: "poster-telegram", file: "public/templates/poster-telegram.webp", qrBox: { x: 21.3, y: 29.7, w: 57.5, h: 45.1 }, url: "https://t.me/happyqr" },
  { id: "poster-website", file: "public/templates/poster-website.webp", qrBox: { x: 23.2, y: 29.2, w: 53.8, h: 42.2 }, url: "https://happyqr.io" },
  { id: "poster-youtube", file: "public/templates/poster-youtube.webp", qrBox: { x: 23.4, y: 29.1, w: 53.3, h: 41.6 }, url: "https://youtube.com/@happyqr" },
  { id: "poster-wifi", file: "public/templates/poster-wifi.webp", qrBox: { x: 23.1, y: 28.5, w: 53.9, h: 42.8 }, url: "WIFI:T:WPA;S:HappyCafe;P:secret123;;" },
  { id: "poster-appointment", file: "public/templates/poster-appointment.webp", qrBox: { x: 23.3, y: 29.0, w: 52.6, h: 41.6 }, url: "https://happyqr.io/book" },
  { id: "poster-feedback", file: "public/templates/poster-feedback.webp", qrBox: { x: 24.0, y: 28.9, w: 51.9, h: 41.9 }, url: "https://happyqr.io/feedback" },
  { id: "poster-order", file: "public/templates/poster-order.webp", qrBox: { x: 23.5, y: 28.7, w: 52.5, h: 41.9 }, url: "https://happyqr.io/order" },
  { id: "poster-app", file: "public/templates/poster-app.webp", qrBox: { x: 23.5, y: 28.7, w: 52.6, h: 42.2 }, url: "https://happyqr.io/app" },
  { id: "poster-community", file: "public/templates/poster-community.webp", qrBox: { x: 23.4, y: 28.5, w: 53.1, h: 42.7 }, url: "https://happyqr.io/community" },
  { id: "poster-contact", file: "public/templates/poster-contact.webp", qrBox: { x: 23.6, y: 28.9, w: 52.5, h: 42.0 }, url: "https://happyqr.io/contact" },
  { id: "poster-portfolio", file: "public/templates/poster-portfolio.webp", qrBox: { x: 23.6, y: 28.5, w: 52.8, h: 42.5 }, url: "https://happyqr.io/portfolio" },
  { id: "poster-offers", file: "public/templates/poster-offers.webp", qrBox: { x: 23.4, y: 28.7, w: 52.6, h: 42.0 }, url: "https://happyqr.io/offers" },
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
