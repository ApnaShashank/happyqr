import Link from "next/link";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | HappyQR",
  description: "Read the Terms of Service for using HappyQR's free custom QR code generator, bulk generation tools, and AI templates.",
  alternates: {
    canonical: "https://happyqr.vercel.app/terms",
  },
};

export default function TermsPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px", color: "var(--text-primary)", fontFamily: "var(--font-sans)", lineHeight: "1.6" }}>
      <header style={{ marginBottom: "40px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "20px" }}>
        <Link href="/" style={{ color: "var(--accent-blue)", textDecoration: "none", fontSize: "14px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
          ← Back to Generator
        </Link>
        <h1 style={{ fontSize: "32px", fontWeight: "800", letterSpacing: "-0.5px", margin: 0 }}>Terms of Service</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>Last Updated: August 9, 2026</p>
      </header>

      <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>1. Acceptance of Terms</h2>
          <p>
            By accessing and using HappyQR (<a href="https://happyqr.vercel.app" style={{ color: "var(--accent-blue)" }}>https://happyqr.vercel.app</a>), you agree to be bound by these Terms of Service. If you do not agree, please discontinue using the service.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>2. Use of the Service</h2>
          <p style={{ marginBottom: "12px" }}>You are granted a free, non-exclusive license to generate static QR codes for personal and commercial usage. You agree to use the generator responsibly:</p>
          <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>You may not use the platform to generate QR codes containing malicious URLs, phishing links, or illegal content.</li>
            <li>You may not run scripts or automated tools (scrapers, bulk bots) to abuse our AI background generation or image upload APIs.</li>
            <li>We implement strict rate limits to guarantee quality of service. Circumventing rate-limiting checks constitutes a violation of these terms.</li>
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>3. Intellectual Property</h2>
          <p>
            The generated QR codes, templates, layouts, and SVG vector outlines created by you are entirely your property. HappyQR claims no rights or ownership over codes you generate. All site source codes, styling assets, and branding logos are copyrighted properties of HappyQR.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>4. Disclaimers & Limitation of Liability</h2>
          <p>
            HappyQR is provided &quot;as is&quot; and &quot;as available&quot;. We do not guarantee uninterrupted availability of API endpoints, nor do we assume responsibility for scannability defects caused by user-input configurations or low-contrast custom colors.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>5. Term Modifications</h2>
          <p>
            We reserve the right to modify these Terms of Service at any time. Your continued use of the website after updates constitutes acceptance of the modified terms.
          </p>
        </div>
      </section>
    </div>
  );
}
