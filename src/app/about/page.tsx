import Link from "next/link";
import React from "react";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About Us | HappyQR — Free QR Code Generator & Maker",
  description:
    "Learn about HappyQR, the free online custom QR code generator. Discover how we create print-ready static QR codes with logos, custom borders, and SVG vector export.",
  alternates: {
    canonical: "https://happyqr.vercel.app/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/about",
    siteName: "HappyQR",
    title: "About Us | HappyQR — Free QR Code Generator & Maker",
    description:
      "Learn about HappyQR, the free online custom QR code generator with logos, custom borders, and SVG vector export.",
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
      name: "About Us",
      item: "https://happyqr.vercel.app/about",
    },
  ],
};

export default function AboutPage() {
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
            <span>About HappyQR</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: "800", letterSpacing: "-0.03em", margin: 0 }}>
            About HappyQR
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "16px", marginTop: "10px" }}>
            The free custom QR maker built for businesses, designers, and creators worldwide.
          </p>
        </header>

        <section style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              Our Mission
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              HappyQR was designed with a single commitment: to build the most flexible, reliable, and beautiful <strong>free QR code generator</strong> on the web. Many generators hide essential vector SVGs, high-resolution downloads, or logo embedding behind expensive subscriptions, or force ugly watermarks onto your codes. We believe generating clean, custom QR codes for marketing, menus, and personal profiles should be 100% free, private, and accessible without forced registration.
            </p>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "16px", color: "var(--accent)" }}>
              Why Choose HappyQR?
            </h2>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-secondary)", fontSize: "15px" }}>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Disciplined Visual Design:</strong> Customize module shapes, select custom eye frame styles, add background colors, or implement elegant color gradients.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Brand Logo Integration:</strong> Center your company logo inside the QR code. Error Correction Level H is applied automatically to maintain high scannability.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Bulk QR Generation:</strong> Generate up to 100 QR codes simultaneously from a list of links or text blocks, saving valuable production hours.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>High-Resolution Vector Downloads:</strong> Download print-ready HD PNGs (up to 2048px) and scalable vector SVGs that can be resized for banners, billboards, and menus.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No Watermarks, Ever:</strong> Your designs remain 100% yours, clean and unbranded by third-party ads.
              </li>
            </ul>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              Static QR Codes That Never Expire
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              All QR codes created with HappyQR are static. All destination data is encoded directly into the pixel matrix. Because there is no intermediary redirect server in between, your QR codes remain scannable forever with zero expiration constraints.
            </p>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", color: "var(--accent)" }}>
              Contact & Support
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              Have suggestions or questions? We would love to hear from you. Get in touch with us at{" "}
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
