const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Ensure directories
const publicDir = path.join(__dirname, '..', 'public');
const appDir = path.join(__dirname, '..', 'src', 'app');

// Clean vector mark
// Geometry: 100x100 viewBox
// Outer rounded square: 34x34, rx 9, stroke 4.5. Inner solid square: 14x14, rx 3.5.
// Smile arc: in the empty bottom-right quadrant, smooth curve, stroke 4.5 with round cap.
function getMarkSvg(color = '#8B5CF6') {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" fill="none">
  <!-- Top-Left Finder Eye -->
  <rect x="10" y="10" width="34" height="34" rx="9" stroke="${color}" stroke-width="4.5" fill="none" />
  <rect x="20" y="20" width="14" height="14" rx="3.5" fill="${color}" />

  <!-- Top-Right Finder Eye -->
  <rect x="56" y="10" width="34" height="34" rx="9" stroke="${color}" stroke-width="4.5" fill="none" />
  <rect x="66" y="20" width="14" height="14" rx="3.5" fill="${color}" />

  <!-- Bottom-Left Finder Eye -->
  <rect x="10" y="56" width="34" height="34" rx="9" stroke="${color}" stroke-width="4.5" fill="none" />
  <rect x="20" y="66" width="14" height="14" rx="3.5" fill="${color}" />

  <!-- Bottom-Right Smile Arc -->
  <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="${color}" stroke-width="4.5" stroke-linecap="round" fill="none" />
</svg>`.trim();
}

// Dark tile version
function getDarkTileSvg(size = 512) {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">
  <rect width="100" height="100" rx="22" fill="#0B0B12" />
  <rect x="0.75" y="0.75" width="98.5" height="98.5" rx="21.25" stroke="#2E2E3D" stroke-width="1.5" fill="none" />
  <g transform="translate(6, 6) scale(0.88)">
    <rect x="10" y="10" width="34" height="34" rx="9" stroke="#8B5CF6" stroke-width="4.5" fill="none" />
    <rect x="20" y="20" width="14" height="14" rx="3.5" fill="#8B5CF6" />

    <rect x="56" y="10" width="34" height="34" rx="9" stroke="#8B5CF6" stroke-width="4.5" fill="none" />
    <rect x="66" y="20" width="14" height="14" rx="3.5" fill="#8B5CF6" />

    <rect x="10" y="56" width="34" height="34" rx="9" stroke="#8B5CF6" stroke-width="4.5" fill="none" />
    <rect x="20" y="66" width="14" height="14" rx="3.5" fill="#8B5CF6" />

    <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="#8B5CF6" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
</svg>`.trim();
}

// Violet tile version
function getVioletTileSvg(size = 512) {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">
  <rect width="100" height="100" rx="22" fill="#7C3AED" />
  <g transform="translate(6, 6) scale(0.88)">
    <rect x="10" y="10" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
    <rect x="20" y="20" width="14" height="14" rx="3.5" fill="#FFFFFF" />

    <rect x="56" y="10" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
    <rect x="66" y="20" width="14" height="14" rx="3.5" fill="#FFFFFF" />

    <rect x="10" y="56" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
    <rect x="20" y="66" width="14" height="14" rx="3.5" fill="#FFFFFF" />

    <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
</svg>`.trim();
}

// Full Header / Logo with Wordmark SVG
function getLogoWithWordmarkSvg(theme = 'dark') {
  const isDark = theme === 'dark';
  const markColor = isDark ? '#8B5CF6' : '#7C3AED';
  const textColor = isDark ? '#F4F4F6' : '#14141C';
  const accentColor = isDark ? '#8B5CF6' : '#7C3AED';

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 48" width="220" height="48" fill="none">
  <!-- Mark (40x40 at x=4, y=4) -->
  <g transform="translate(4, 4) scale(0.4)">
    <rect x="10" y="10" width="34" height="34" rx="9" stroke="${markColor}" stroke-width="4.5" fill="none" />
    <rect x="20" y="20" width="14" height="14" rx="3.5" fill="${markColor}" />
    <rect x="56" y="10" width="34" height="34" rx="9" stroke="${markColor}" stroke-width="4.5" fill="none" />
    <rect x="66" y="20" width="14" height="14" rx="3.5" fill="${markColor}" />
    <rect x="10" y="56" width="34" height="34" rx="9" stroke="${markColor}" stroke-width="4.5" fill="none" />
    <rect x="20" y="66" width="14" height="14" rx="3.5" fill="${markColor}" />
    <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="${markColor}" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
  <!-- Wordmark -->
  <text x="50" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="-0.5">
    <tspan fill="${textColor}">Happy</tspan><tspan fill="${accentColor}">QR</tspan>
  </text>
</svg>`.trim();
}

// 1200x630 Open Graph Image
function getOgImageSvg() {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B0B12" />
      <stop offset="100%" stop-color="#10101A" />
    </linearGradient>
    <!-- Soft Violet Radial Glow -->
    <radialGradient id="glow" cx="600" cy="240" r="500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.14" />
      <stop offset="60%" stop-color="#7C3AED" stop-opacity="0.03" />
      <stop offset="100%" stop-color="#0B0B12" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />
  <circle cx="600" cy="240" r="500" fill="url(#glow)" />

  <!-- Module field subtle pattern in corners -->
  <g opacity="0.25">
    <rect x="60" y="60" width="22" height="22" rx="6" fill="#8B5CF6" />
    <rect x="92" y="60" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="60" y="92" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="124" y="92" width="22" height="22" rx="6" fill="#8B5CF6" />
    <rect x="1080" y="60" width="22" height="22" rx="6" fill="#8B5CF6" />
    <rect x="1112" y="92" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="1080" y="124" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="70" y="490" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="102" y="522" width="22" height="22" rx="6" fill="#8B5CF6" />
    <rect x="1070" y="490" width="22" height="22" rx="6" fill="#2E2E3D" />
    <rect x="1102" y="522" width="22" height="22" rx="6" fill="#8B5CF6" />
  </g>

  <!-- Centered Brand Logo Mark in Violet App Squircle -->
  <g transform="translate(540, 80)">
    <rect width="120" height="120" rx="30" fill="#7C3AED" />
    <g transform="translate(10, 10)">
      <rect x="10" y="10" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
      <rect x="20" y="20" width="14" height="14" rx="3.5" fill="#FFFFFF" />
      <rect x="56" y="10" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
      <rect x="66" y="20" width="14" height="14" rx="3.5" fill="#FFFFFF" />
      <rect x="10" y="56" width="34" height="34" rx="9" stroke="#FFFFFF" stroke-width="4.5" fill="none" />
      <rect x="20" y="66" width="14" height="14" rx="3.5" fill="#FFFFFF" />
      <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" fill="none" />
    </g>
  </g>

  <!-- Big Headline -->
  <text x="600" y="280" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="48" font-weight="800" fill="#F4F4F6" letter-spacing="-1.5">
    Free <tspan fill="#8B5CF6">QR Code Generator</tspan>
  </text>
  <text x="600" y="340" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="28" font-weight="600" fill="#A6A6B3" letter-spacing="-0.5">
    With Logo, Custom Design &amp; SVG Vector Export
  </text>

  <!-- Value Pill Chips -->
  <g transform="translate(355, 400)">
    <rect x="0" y="0" width="145" height="40" rx="20" fill="#16161F" stroke="#2E2E3D" stroke-width="1.5" />
    <text x="72.5" y="25" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#F4F4F6">No Watermark</text>

    <rect x="165" y="0" width="165" height="40" rx="20" fill="#16161F" stroke="#2E2E3D" stroke-width="1.5" />
    <text x="247.5" y="25" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#F4F4F6">100% Free Forever</text>

    <rect x="350" y="0" width="140" height="40" rx="20" fill="#16161F" stroke="#2E2E3D" stroke-width="1.5" />
    <text x="420" y="25" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#8B5CF6">Print-Ready SVG</text>
  </g>

  <!-- Domain Badge -->
  <g transform="translate(500, 500)">
    <rect width="200" height="40" rx="20" fill="rgba(139, 92, 246, 0.12)" stroke="#8B5CF6" stroke-width="1" />
    <text x="100" y="25" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#F4F4F6">
      Happy<tspan fill="#8B5CF6">QR</tspan>.vercel.app
    </text>
  </g>
</svg>`.trim();
}

async function buildAll() {
  console.log('Generating brand assets...');

  const markSvgDark = getMarkSvg('#8B5CF6');
  const markSvgLight = getMarkSvg('#7C3AED');
  const darkTile = getDarkTileSvg(512);
  const violetTile = getVioletTileSvg(512);
  const logoWithWordmarkDark = getLogoWithWordmarkSvg('dark');
  const logoWithWordmarkLight = getLogoWithWordmarkSvg('light');
  const ogImageSvg = getOgImageSvg();

  fs.writeFileSync(path.join(publicDir, 'logo-mark.svg'), markSvgDark);
  fs.writeFileSync(path.join(publicDir, 'logo-dark-tile.svg'), darkTile);
  fs.writeFileSync(path.join(publicDir, 'logo-violet-tile.svg'), violetTile);
  fs.writeFileSync(path.join(publicDir, 'logo.svg'), logoWithWordmarkDark);
  fs.writeFileSync(path.join(publicDir, 'logo-light.svg'), logoWithWordmarkLight);
  fs.writeFileSync(path.join(publicDir, 'og-image.svg'), ogImageSvg);

  // Favicons
  await sharp(Buffer.from(darkTile)).resize(16, 16).png().toFile(path.join(publicDir, 'favicon-16x16.png'));
  await sharp(Buffer.from(darkTile)).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
  await sharp(Buffer.from(violetTile)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(Buffer.from(violetTile)).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
  await sharp(Buffer.from(violetTile)).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
  
  // App icons
  await sharp(Buffer.from(violetTile)).resize(512, 512).png().toFile(path.join(appDir, 'icon.png'));
  await sharp(Buffer.from(darkTile)).resize(512, 512).png().toFile(path.join(publicDir, 'logo.png'));

  // Open Graph Image (1200x630)
  await sharp(Buffer.from(ogImageSvg)).resize(1200, 630).png().toFile(path.join(publicDir, 'og-image.png'));

  // Favicon.ico
  const ico32 = await sharp(Buffer.from(darkTile)).resize(32, 32).png().toBuffer();
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), ico32);

  console.log('✓ All brand assets successfully generated!');
}

buildAll().catch(console.error);
