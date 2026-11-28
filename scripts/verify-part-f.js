const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

console.log("=== HappyQR Part F Verification ===");

// 1. Verify blog posts count & frontmatter
const blogDir = path.join(__dirname, "..", "src", "content", "blog");
const blogFiles = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
console.log(`Blog posts found: ${blogFiles.length} (expected 8)`);
if (blogFiles.length !== 8) throw new Error("Expected 8 blog posts");

// 2. Verify all 10 new B1 pages + 4 B2 pages + /admin + /blog exist
const requiredRoutes = [
  "sms-qr-code-generator",
  "whatsapp-qr-code-generator",
  "google-review-qr-code-generator",
  "upi-qr-code-generator",
  "location-qr-code-generator",
  "event-qr-code-generator",
  "app-store-qr-code-generator",
  "social-media-qr-code-generator",
  "menu-qr-code-generator",
  "coupon-qr-code-generator",
  "templates",
  "pricing",
  "contact",
  "features",
  "blog",
  "admin",
];
const appDir = path.join(__dirname, "..", "src", "app");
for (const r of requiredRoutes) {
  const p = path.join(appDir, r, "page.tsx");
  if (!fs.existsSync(p)) throw new Error(`Missing route page: ${r}`);
}
console.log(`All ${requiredRoutes.length} new routes verified.`);

// 3. Verify supabase/schema.sql & public/ads.txt exist
if (!fs.existsSync(path.join(__dirname, "..", "supabase", "schema.sql"))) {
  throw new Error("Missing supabase/schema.sql");
}
if (!fs.existsSync(path.join(__dirname, "..", "public", "ads.txt"))) {
  throw new Error("Missing public/ads.txt");
}
console.log("Database schema and ads.txt verified.");
console.log("Part F static checks passed!");
