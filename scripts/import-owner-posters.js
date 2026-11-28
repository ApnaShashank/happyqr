const path = require("path");
const sharp = require("sharp");

const uploadsDir = "C:\\Users\\brije\\.gemini\\antigravity\\brain\\6bbdbb66-4126-4375-bbbb-e895269e783d\\.user_uploaded";
const outDir = path.join(__dirname, "..", "public", "templates");

const mapping = [
  { src: "media_1795866204367_54722233.jpg", dest: "poster-instagram.webp" },
  { src: "media_1795866214224_f6bef82c.jpg", dest: "poster-google-review.webp" },
  { src: "media_1795866225735_1e374627.jpg", dest: "poster-maps.webp" },
  { src: "media_1795866235722_bb83895d.jpg", dest: "poster-upi-pay.webp" },
];

async function run() {
  for (const m of mapping) {
    const srcPath = path.join(uploadsDir, m.src);
    const destPath = path.join(outDir, m.dest);
    const meta = await sharp(srcPath).metadata();
    await sharp(srcPath)
      .resize(1408, 1760, { fit: "fill" })
      .webp({ quality: 92 })
      .toFile(destPath);
    console.log(`✓ Converted ${m.src} (${meta.width}x${meta.height}) -> ${m.dest} (1408x1760)`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
