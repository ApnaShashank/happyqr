import Link from "next/link";
import React from "react";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | HappyQR — Free QR Code Generator",
  description:
    "Learn how HappyQR collects, uses, and protects your information. Read our free QR code generator privacy policy. No tracking, local storage only.",
  alternates: {
    canonical: "https://happyqr.vercel.app/privacy",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/privacy",
    siteName: "HappyQR",
    title: "Privacy Policy | HappyQR — Free QR Code Generator",
    description: "Learn how HappyQR protects your information with private, local generation.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const breadcrumbsJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://happyqr.vercel.app",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: "https://happyqr.vercel.app/privacy",
    },
  ],
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div style={{ maxWidth: "840px", margin: "0 auto", padding: "12px 4px 48px", color: "var(--text-primary)", fontFamily: "var(--font-sans)", lineHeight: "1.7" }}>
        <header style={{ marginBottom: "32px", borderBottom: "1px solid var(--border-default)", paddingBottom: "24px" }}>
          <div style={{ marginBottom: "16px" }}>
            <Link
              href="/"
              style={{
                color: "var(--accent)",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "600",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              ← Back to Generator
            </Link>
          </div>
          <div className="hero-eyebrow" style={{ marginBottom: "14px" }}>
            <span>Security &amp; Privacy</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: "800", letterSpacing: "-0.03em", margin: 0 }}>
            Privacy Policy
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "10px" }}>
            Last Updated: November 2026
          </p>
        </header>

        <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              1. Introduction
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              Welcome to HappyQR (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting your privacy. This Privacy Policy explains how we handle your data when you use our free online QR Code Generator at{" "}
              <a href="https://happyqr.vercel.app" style={{ color: "var(--accent)", fontWeight: 600 }}>
                https://happyqr.vercel.app
              </a>.
            </p>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              2. Information We Handle
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "12px" }}>
              We minimize data collection to offer a private, secure experience:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", color: "var(--text-secondary)", fontSize: "15px" }}>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Local Browser Storage:</strong> Your generated QR code history and theme preferences are stored directly inside your browser&apos;s local storage. This information never leaves your device.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Google Sign-In:</strong> If you use Google Sign-In, we receive your email address and profile name solely to authenticate your session and manage daily generation limits.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Uploaded Logos:</strong> Images you upload to center inside QR codes are processed client-side for QR composition.
              </li>
            </ul>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              3. Data Security &amp; Static Generation
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              Because HappyQR creates static QR codes, the destination text, WiFi password, or link is encoded directly into the image matrix. We do not maintain redirect servers that track individual customer scans.
            </p>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              4. Contact Us
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:shashank8808108802@gmail.com" style={{ color: "var(--accent)", fontWeight: 600 }}>
                shashank8808108802@gmail.com
              </a>.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
