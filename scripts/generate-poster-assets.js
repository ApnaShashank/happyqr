const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const outDir = path.join(__dirname, "..", "public", "templates");
fs.mkdirSync(outDir, { recursive: true });

const W = 1408;
const H = 1760;

const posters = [
  {
    file: "poster-instagram.webp",
    bg: "#4C1D95",
    accent: "#EC4899",
    title: "FOLLOW US ON",
    subtitle: "INSTAGRAM",
    footer: "SCAN TO CONNECT &amp; SEE LATEST UPDATES",
    qrBox: { x: 19, y: 33.5, w: 62, h: 47.5 },
    border: false,
  },
  {
    file: "poster-google-review.webp",
    bg: "#1E3A8A",
    accent: "#FBBF24",
    title: "LOVED YOUR VISIT?",
    subtitle: "REVIEW US ON GOOGLE",
    footer: "★★★★★  YOUR FEEDBACK HELPS US GROW",
    qrBox: { x: 19, y: 39, w: 62, h: 48.5 },
    border: false,
  },
  {
    file: "poster-maps.webp",
    bg: "#064E3B",
    accent: "#34D399",
    title: "FIND US EASILY",
    subtitle: "SCAN FOR DIRECTIONS",
    footer: "OPEN IN GOOGLE MAPS IN ONE TAP",
    qrBox: { x: 17.5, y: 31, w: 65, h: 52.5 },
    border: false,
  },
  {
    file: "poster-upi-pay.webp",
    bg: "#0F172A",
    accent: "#2563EB",
    title: "ACCEPTED HERE",
    subtitle: "SCAN &amp; PAY VIA UPI",
    footer: "GPAY · PHONEPE · PAYTM · BHIM",
    qrBox: { x: 23, y: 36, w: 54, h: 42.5 },
    border: true,
  },
];

async function run() {
  for (const p of posters) {
    const bx = Math.round((p.qrBox.x / 100) * W);
    const by = Math.round((p.qrBox.y / 100) * H);
    const bw = Math.round((p.qrBox.w / 100) * W);
    const bh = Math.round((p.qrBox.h / 100) * H);

    const blueBorder = p.border
      ? `<rect x="${bx - 36}" y="${by - 36}" width="${bw + 72}" height="${bh + 72}" rx="48" fill="${p.accent}"/>`
      : "";

    const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="${p.bg}"/>
      <rect x="48" y="48" width="${W - 96}" height="${H - 96}" rx="48" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="8"/>
      <text x="${W / 2}" y="220" fill="${p.accent}" font-family="Arial, sans-serif" font-weight="800" font-size="48" letter-spacing="6" text-anchor="middle">${p.title}</text>
      <text x="${W / 2}" y="330" fill="#ffffff" font-family="Arial, sans-serif" font-weight="900" font-size="84" letter-spacing="-1" text-anchor="middle">${p.subtitle}</text>
      ${blueBorder}
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="36" fill="#FFFFFF"/>
      <text x="${W / 2}" y="${H - 130}" fill="#ffffff" fill-opacity="0.9" font-family="Arial, sans-serif" font-weight="700" font-size="34" letter-spacing="3" text-anchor="middle">${p.footer}</text>
    </svg>`;

    await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(path.join(outDir, p.file));
    console.log("✓ Generated", p.file);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
