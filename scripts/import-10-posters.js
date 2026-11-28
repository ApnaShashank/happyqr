const sharp = require("sharp");
const path = require("path");

const UPLOADS = "C:/Users/brije/.gemini/antigravity/brain/6bbdbb66-4126-4375-bbbb-e895269e783d/.user_uploaded";
const OUT_DIR = path.join(process.cwd(), "public/templates");

const FILES = [
  { src: "media_1795870293553_c831f5bc.jpg", out: "poster-youtube.webp", id: "poster-youtube" },
  { src: "media_1795870301855_0bd15b41.jpg", out: "poster-wifi.webp", id: "poster-wifi" },
  { src: "media_1795870310706_ee7f3a12.jpg", out: "poster-appointment.webp", id: "poster-appointment" },
  { src: "media_1795870319022_a9d5f2a8.jpg", out: "poster-feedback.webp", id: "poster-feedback" },
  { src: "media_1795870328049_ee396b04.jpg", out: "poster-order.webp", id: "poster-order" },
  { src: "media_1795870337174_c80fae70.jpg", out: "poster-app.webp", id: "poster-app" },
  { src: "media_1795870345621_86eb0eb0.jpg", out: "poster-community.webp", id: "poster-community" },
  { src: "media_1795870354166_d559303b.jpg", out: "poster-contact.webp", id: "poster-contact" },
  { src: "media_1795870362424_990dcfbe.jpg", out: "poster-portfolio.webp", id: "poster-portfolio" },
  { src: "media_1795870371288_18b02de5.jpg", out: "poster-offers.webp", id: "poster-offers" },
  { src: "media_1795870409414_c759548d.jpg", out: "poster-instagram.webp", id: "poster-instagram" },
];

async function findWhiteBox(buf, w, h) {
  const isWhite = (x, y) => {
    const idx = (y * w + x) * 3;
    return buf[idx] >= 245 && buf[idx + 1] >= 245 && buf[idx + 2] >= 245;
  };

  // Sample around center (y from 25% to 75%, x = 50%)
  const cx = Math.floor(w * 0.5);
  let startY = Math.floor(h * 0.45);
  // Find a white pixel near center-ish y (30%..65%)
  let foundY = -1;
  for (let y = Math.floor(h * 0.3); y <= Math.floor(h * 0.65); y++) {
    if (isWhite(cx, y)) {
      foundY = y;
      break;
    }
  }
  if (foundY === -1) foundY = startY;

  let top = foundY;
  while (top > 0 && isWhite(cx, top - 1)) top--;
  let bottom = foundY;
  while (bottom < h - 1 && isWhite(cx, bottom + 1)) bottom++;

  const midY = Math.floor((top + bottom) / 2);
  let left = cx;
  while (left > 0 && isWhite(left - 1, midY)) left--;
  let right = cx;
  while (right < w - 1 && isWhite(right + 1, midY)) right++;

  // Add a tiny inset (0.6% padding) so QR sits cleanly inside rounded border
  const xPct = Number((((left + 4) / w) * 100).toFixed(1));
  const yPct = Number((((top + 4) / h) * 100).toFixed(1));
  const wPct = Number((((right - left - 8) / w) * 100).toFixed(1));
  const hPct = Number((((bottom - top - 8) / h) * 100).toFixed(1));
  return { x: xPct, y: yPct, w: wPct, h: hPct };
}

async function run() {
  for (const item of FILES) {
    const srcPath = path.join(UPLOADS, item.src);
    const outPath = path.join(OUT_DIR, item.out);

    const { data, info } = await sharp(srcPath)
      .resize(1408, 1760, { fit: "fill" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const qrBox = await findWhiteBox(data, info.width, info.height);

    await sharp(srcPath)
      .resize(1408, 1760, { fit: "fill" })
      .webp({ quality: 90 })
      .toFile(outPath);

    console.log(`${item.id}: ${JSON.stringify(qrBox)}`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
