---
title: "QR Code Size Guide for Printing: Flyers, Posters, and Billboards"
metaTitle: "QR Code Size Guide for Printing (Exact Chart) | HappyQR"
description: "Learn the exact minimum QR code print sizes, 10:1 distance rule, DPI settings, and quiet zone margins for flyers, menus, and banners."
date: "2026-11-16"
author: "Team HappyQR"
category: "Print & Design"
readTime: "5 min read"
relatedToolTitle: "Export Print-Ready SVG & PDF"
relatedToolHref: "/#generator"
faqs: '[{"q":"What is the absolute minimum size for a printed QR code?","a":"Never print a QR code smaller than 2 cm x 2 cm (0.8 in x 0.8 in). Anything smaller risks camera focus failure on standard smartphones."},{"q":"What is the 10:1 scanning distance rule?","a":"Divide the expected scanning distance by 10 to find the minimum QR width. If someone scans from 1 meter (100 cm) away, print the QR at least 10 cm wide."},{"q":"Should I export PNG or SVG for printing?","a":"Always prefer SVG or PDF for professional printing because vectors stay razor-sharp at any scale. If using PNG, export at 2048px or 4096px."}]'
---

One of the most common reasons a printed QR code fails to scan has nothing to do with the link — it is simply printed **too small** for the camera's focal distance or exported at low resolution so the edges blur on paper.

Whether you are designing a 2-inch product sticker, a restaurant table tent, or a 6-foot storefront banner, following the **10:1 distance ratio** and exporting vector files from [HappyQR](/#generator) or our [Bulk QR Code Generator](/bulk-qr-code-generator) guarantees crisp, instant scans.

## The Golden Rule: The 10:1 Distance Ratio

Smartphone cameras need the QR code to fill enough pixels in the viewfinder to resolve every individual module. A reliable industry formula is:

**Minimum QR Width = Scanning Distance ÷ 10**

Here is how that translates to real-world print items:

- **Visiting Cards & Product Packaging (15–20 cm away):** Print at **2 cm × 2 cm** (minimum) to **3 cm × 3 cm**.
- **Restaurant Table Tents & Flyers (30–50 cm away):** Print at **4 cm × 4 cm** to **6 cm × 6 cm**.
- **Storefront Counter Standees (50–80 cm away):** Print at **7 cm × 7 cm** to **10 cm × 10 cm**.
- **Wall Posters & Roll-Up Banners (1.5–2 m away):** Print at **15 cm × 15 cm** to **20 cm × 20 cm**.
- **Hoardings & Window Signage (5 m away):** Print at **50 cm × 50 cm** or larger.

## Why Quiet Zone Margin Matters Just as Much as Size

Even a large QR code will fail to scan if text, borders, or background photos touch the outer modules. Every QR code requires an empty **Quiet Zone** — a clean margin around all four sides equal to at least **4 modules wide**.

In Section 5 of the HappyQR studio, keep your Quiet Zone margin at **16px or higher**, and ensure the white quiet-zone card remains intact when placing the QR onto colourful flyer layouts.

## Payload Density Affects Minimum Size

Not all QR codes have the same number of squares:

- A short URL like `https://shop.in/m` creates a sparse **21×21** or **25×25** grid with large, chunky modules that scan easily even at 2 cm.
- A long URL with UTM tracking parameters or a full vCard with 6 fields creates a dense **41×41+** grid with tiny modules.

If you are printing on small stickers or jewellery tags, shorten your URL or encode only essential fields, and inspect all available customization options on our [Features page](/features).

## PNG vs SVG vs PDF for Print Shops

- **SVG (Scalable Vector Graphics):** Best for Adobe Illustrator, Figma, CorelDRAW, and Canva. Scales infinitely with zero pixelation.
- **PDF (Print-Ready):** HappyQR exports centered A4 PDFs with your frame and CTA text intact — ideal for sending straight to a local print shop or printing on an office laser printer.
- **4K PNG (2048px or 4096px):** Use when your print layout software only accepts raster images, and always export at 300 DPI equivalent.
