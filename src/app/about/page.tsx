import Link from "next/link";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | HappyQR Free QR Code Generator",
  description: "Learn about HappyQR, the free online custom QR code generator and QR maker. Discover how we create print-ready static QR codes with gradients, logos, and custom borders.",
  alternates: {
    canonical: "https://happyqr.vercel.app/about",
  },
};

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px", color: "var(--text-primary)", fontFamily: "var(--font-sans)", lineHeight: "1.6" }}>
      <header style={{ marginBottom: "40px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "20px" }}>
        <Link href="/" style={{ color: "var(--accent-blue)", textDecoration: "none", fontSize: "14px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
          ← Back to Generator
        </Link>
        <h1 style={{ fontSize: "32px", fontWeight: "800", letterSpacing: "-0.5px", margin: 0 }}>About HappyQR</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>The free custom QR maker built for businesses, designers, and creators.</p>
      </header>

      <section style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        <div>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "12px", color: "var(--accent-blue)" }}>Our Mission</h2>
          <p>
            HappyQR was designed with a simple mission: to build the most flexible, beautiful, and complete <strong>free QR code generator</strong> on the web. Many generators hide advanced features, high-resolution formats, or vector SVGs behind expensive subscription walls or force watermarks on your designs. We believe that generating clean, custom QR codes for your marketing, menus, or personal profiles should be completely free and accessible without a sign-up.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "12px", color: "var(--accent-blue)" }}>Why Choose HappyQR?</h2>
          <p style={{ marginBottom: "12px" }}>Unlike standard black-and-white QR code makers, HappyQR equips you with premium design tools at no cost:</p>
          <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong>Premium Custom Design:</strong> Customize module shapes, select custom eye frame styles, add background colors, or implement beautiful color gradients.</li>
            <li><strong>Brand Logo Integration:</strong> Center your company logo inside the QR code. The error correction levels are automatically optimized to maintain high scannability.</li>
            <li><strong>AI Wallpapers & Poster Backdrops:</strong> Generate stunning custom backgrounds using AI prompt generation to make your QR code pop in print flyers or social posts.</li>
            <li><strong>Bulk QR Generation:</strong> Generate up to 100 QR codes simultaneously from a list of links or text blocks, saving massive administration hours.</li>
            <li><strong>High-Resolution Vector Downloads:</strong> Download print-ready HD PNGs (up to 2048px) and fully scalable vector SVGs that can be resized for banners, billboards, and menus.</li>
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "12px", color: "var(--accent-blue)" }}>Static QR Codes That Never Expire</h2>
          <p>
            All QR codes created with HappyQR are static. This means they encode your text, email, or URL data directly into the pixel matrix. Since there is no redirect server in between, your QR codes will remain scannable forever and have zero expiration constraints.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "12px", color: "var(--accent-blue)" }}>Contact & Support</h2>
          <p>
            Have suggestions or feature requests? We’d love to hear from you. Get in touch with us at <span style={{ color: "var(--accent-blue)" }}>shashank8808108802@gmail.com</span>.
          </p>
        </div>
      </section>
    </div>
  );
}
