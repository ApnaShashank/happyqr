"use client";

import Link from "next/link";
import { LogoMark } from "@/components/Navbar";
import { CheckCircle, Ban, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-module-field" aria-hidden="true" />
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <LogoMark size={28} />
            <span className="navbar-wordmark" style={{ fontSize: "20px" }}>
              Happy<span className="navbar-wordmark-accent">QR</span>
            </span>
          </div>
          <p className="footer-tagline">
            Free, high-resolution QR code generator with logo embedding, 45+ frames, and vector SVG &amp; PDF exports. No watermarks. Never expires.
          </p>
          <div className="footer-badges">
            <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <CheckCircle size={12} style={{ color: "var(--success)" }} /> Free Forever
            </span>
            <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <Ban size={12} style={{ color: "var(--error)" }} /> No Watermark
            </span>
            <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <Zap size={12} style={{ color: "var(--warning)" }} /> SVG &amp; PDF Export
            </span>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-links-title">QR Code Types</h4>
          <ul className="footer-links">
            <li><Link href="/url-qr-code-generator">URL / Website QR</Link></li>
            <li><Link href="/wifi-qr-code-generator">WiFi QR Code</Link></li>
            <li><Link href="/vcard-qr-code-generator">vCard Contact QR</Link></li>
            <li><Link href="/upi-qr-code-generator">UPI Payment QR</Link></li>
            <li><Link href="/whatsapp-qr-code-generator">WhatsApp QR Code</Link></li>
            <li><Link href="/google-review-qr-code-generator">Google Review QR</Link></li>
            <li><Link href="/menu-qr-code-generator">Restaurant Menu QR</Link></li>
            <li><Link href="/pdf-qr-code-generator">PDF Document QR</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-links-title">Popular Tools</h4>
          <ul className="footer-links">
            <li><Link href="/qr-code-generator-with-logo">QR with Logo</Link></li>
            <li><Link href="/bulk-qr-code-generator">Bulk QR Generator</Link></li>
            <li><Link href="/templates">Templates Gallery</Link></li>
            <li><Link href="/sms-qr-code-generator">SMS QR Code</Link></li>
            <li><Link href="/location-qr-code-generator">Location Map QR</Link></li>
            <li><Link href="/event-qr-code-generator">Event Calendar QR</Link></li>
            <li><Link href="/app-store-qr-code-generator">App Store QR</Link></li>
            <li><Link href="/social-media-qr-code-generator">Social Media QR</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-links-title">Company &amp; Guides</h4>
          <ul className="footer-links">
            <li><Link href="/features">All Features</Link></li>
            <li><Link href="/pricing">Pricing &amp; Limits</Link></li>
            <li><Link href="/blog">QR Code Guides (Blog)</Link></li>
            <li><Link href="/coupon-qr-code-generator">Coupon Offer QR</Link></li>
            <li><Link href="/email-qr-code-generator">Email QR Code</Link></li>
            <li><Link href="/phone-qr-code-generator">Phone Call QR</Link></li>
            <li><Link href="/audio-qr-code-generator">Audio File QR</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} HappyQR — Free QR Code Generator. All rights reserved.
        </p>
        <div className="footer-legal-links" style={{ display: "flex", gap: "16px", marginTop: "8px", marginBottom: "8px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/about" className="hover-underline">About Us</Link>
          <Link href="/privacy" className="hover-underline">Privacy Policy</Link>
          <Link href="/terms" className="hover-underline">Terms of Service</Link>
          <Link href="/contact" className="hover-underline">Contact</Link>
        </div>
        <p className="footer-note" style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
          Built with precision for creators, shops, and businesses. Static QR codes never expire.
        </p>
      </div>
    </footer>
  );
}
