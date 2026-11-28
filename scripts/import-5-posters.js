const path = require("path");
const sharp = require("sharp");

const uploadsDir = "C:\\Users\\brije\\.gemini\\antigravity\\brain\\6bbdbb66-4126-4375-bbbb-e895269e783d\\.user_uploaded";
const outDir = path.join(__dirname, "..", "public", "templates");

const mapping = [
  { src: "media_1795869215323_07e976b4.jpg", dest: "poster-instagram.webp", cy: 0.55 },
  { src: "media_1795869230526_cc6cf670.jpg", dest: "poster-menu.webp", cy: 0.52 },
  { src: "media_1795869237883_961db954.jpg", dest: "poster-whatsapp.webp", cy: 0.48 },
  { src: "media_1795869245329_41a7c145.jpg", dest: "poster-telegram.webp", cy: 0.52 },
  { src: "media_1795869252135_368ca93b.jpg", dest: "poster-website.webp", cy: 0.50 },
];

async function measureWhiteBox(file, cxFrac, cyFrac) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const cx = Math.round(W * cxFrac), cy = Math.round(H * cyFrac);
  const isWhite = (x, y) => {
    const i = (y * W + x) * 4;
    return data[i] > 235 && data[i + 1] > 235 && data[i + 2] > 235;
  };
  let l = cx, r = cx, t = cy, b = cy;
  while (l > 0 && isWhite(l - 1, cy)) l--;
  while (r < W - 1 && isWhite(r + 1, cy)) r++;
  while (t > 0 && isWhite(cx, t - 1)) t--;
  while (b < H - 1 && isWhite(cx, b + 1)) b++;
  return {
    x: +(l / W * 100).toFixed(1),
    y: +(t / H * 100).toFixed(1),
    w: +((r - l) / W * 100).toFixed(1),
    h: +((b - t) / H * 100).toFixed(1),
  };
}

async function run() {
  for (const m of mapping) {
    const srcPath = path.join(uploadsDir, m.src);
    const destPath = path.join(outDir, m.dest);
    const meta = await sharp(srcPath).metadata();
    await sharp(srcPath)
      .resize(1408, 1760, { fit: "fill" })
      .webp({ quality: 92 })
      .toFile(destPath);
    const box = await measureWhiteBox(destPath, 0.5, m.cy);
    console.log(`✓ ${m.dest} (${meta.width}x${meta.height} -> 1408x1760) qrBox:`, JSON.stringify(box));
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
