---
title: "QR Code Not Scanning? 7 Common Causes and How to Fix Them"
metaTitle: "QR Code Not Scanning? 7 Proven Fixes | HappyQR"
description: "Fix QR codes that won't scan: troubleshoot low contrast, inverted colours, oversized logos, missing quiet zones, and blurry exports."
date: "2026-11-05"
author: "Team HappyQR"
category: "Troubleshooting"
readTime: "6 min read"
relatedToolTitle: "Test Your QR With HappyQR"
relatedToolHref: "/#generator"
faqs: '[{"q":"Why does my QR code scan on iPhone but not Android?","a":"iPhones have aggressive contrast normalization, whereas some budget Android cameras struggle with inverted (light-on-dark) colours, glossy glare, or low contrast."},{"q":"My QR stopped working after adding a logo — why?","a":"Your logo likely covers more than 25% of the matrix or uses Error Correction Level L/M instead of Level H."},{"q":"How can I verify my QR works before printing 1,000 flyers?","a":"Use HappyQR built-in jsQR self-scan check and Test Scan button, then print a single sample on paper and test under real lighting."}]'
---

Few things are more stressful than printing 500 brochures or laminating 30 table standees only to discover customers cannot scan the QR code. Fortunately, almost every scanning failure comes down to one of seven predictable mistakes — all easy to spot and fix inside [HappyQR](/#generator).

## 1. Inverted Colours (Light Modules on Dark Background)

If you placed white QR dots on a black flyer without a white quiet-zone box, many Android camera apps will ignore the code completely. **Fix:** Keep modules dark on a white or very pale background.

## 2. Low Contrast Between Foreground and Background

Light grey, pastel pink, or yellow modules against white wash out under bright shop lighting. **Fix:** Aim for deep tones (`#0B0B12`, `#4C1D95`, `#1E293B`) on `#FFFFFF` and verify zero contrast warnings appear in the studio.

## 3. Missing Quiet Zone Margin

If your flyer border, background photo, or frame touches the edge of the QR squares, the camera cannot isolate the finder patterns. **Fix:** Keep at least **16px** (4 modules) of uninterrupted white space around all four sides.

## 4. Oversized Center Logo or Low Error Correction

Logos hide data modules in the middle of the code. If your logo exceeds 26% width or your QR was generated with Error Correction `L`, data cannot be recovered. **Fix:** Keep logo scale between **16% and 22%**, use a clean backing pad, and ensure **Error Correction Level H** is active (HappyQR enforces Level H automatically whenever a logo is uploaded).

## 5. Overly Dense Payload Printed Too Small

Encoding a 300-character URL with tracking parameters into a 1.5 cm sticker produces microscopic dots that blur together in ink. **Fix:** Shorten your URL, or print larger following our [QR Size Guide](/blog/qr-code-size-guide-for-printing).

## 6. Low-Resolution Raster Export Stretched in Print

Exporting a 256px thumbnail and stretching it onto an A3 poster creates fuzzy anti-aliased edges. **Fix:** Export **SVG** or **PDF** for print, or use **2048px / 4096px PNG**.

## 7. Specular Glare on Glossy Acrylic or Plastic

Even a mathematically perfect QR code fails if a bright ceiling light reflects directly across one of the three corner finder eyes. **Fix:** Switch to matte paper or matte lamination, and tilt table standees at 45 degrees.

Need a dedicated WiFi or custom-designed code? Try our [WiFi QR Code Generator](/wifi-qr-code-generator) or explore all built-in scannability checks on the [Features page](/features).
