import Link from "next/link";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | HappyQR",
  description: "Learn how HappyQR collects, uses, and protects your information. Read our free QR code generator privacy policy.",
  alternates: {
    canonical: "https://happyqr.vercel.app/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px", color: "var(--text-primary)", fontFamily: "var(--font-sans)", lineHeight: "1.6" }}>
      <header style={{ marginBottom: "40px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "20px" }}>
        <Link href="/" style={{ color: "var(--accent-blue)", textDecoration: "none", fontSize: "14px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
          ← Back to Generator
        </Link>
        <h1 style={{ fontSize: "32px", fontWeight: "800", letterSpacing: "-0.5px", margin: 0 }}>Privacy Policy</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>Last Updated: August 9, 2026</p>
      </header>

      <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>1. Introduction</h2>
          <p>
            Welcome to HappyQR (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your data when you use our free online QR Code Generator hosted at <a href="https://happyqr.vercel.app" style={{ color: "var(--accent-blue)" }}>https://happyqr.vercel.app</a>.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>2. Information We Collect</h2>
          <p style={{ marginBottom: "12px" }}>We minimize data collection to offer a secure, private generator experience. The types of data we interact with include:</p>
          <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li><strong>Local Browser Storage:</strong> Your generated QR Code history and custom layout preferences are saved directly inside your browser&apos;s local storage. This data never leaves your device unless you explicitly export or delete it.</li>
            <li><strong>Google Sign-In Account Details:</strong> If you use Google Sign-In to authenticate, we receive your email address and profile name to manage account creation and generation limits. We do not access passwords or private account data.</li>
            <li><strong>Uploaded Assets:</strong> Images or logos you upload to center inside QR codes are processed to insert inside the QR matrix. We do not utilize these files for any other purposes.</li>
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>3. Data Security & Hosting</h2>
          <p>
            HappyQR endpoints use secure SSL/HTTPS encryption. Our backend API routes (like wallpaper background generation and secure image upload) are protected using rate limiters to block automated key credits abuse and security vulnerabilities.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>4. Third-Party Integrations</h2>
          <p>
            We use third-party services like Google API client scripts for OAuth and Vercel Analytics for tracking page speed and Core Web Vitals to deliver a fast, premium user experience. These services process data according to their respective privacy standards.
          </p>
        </div>

        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px" }}>5. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, feel free to reach out to us at <span style={{ color: "var(--accent-blue)" }}>shashank8808108802@gmail.com</span>.
          </p>
        </div>
      </section>
    </div>
  );
}
