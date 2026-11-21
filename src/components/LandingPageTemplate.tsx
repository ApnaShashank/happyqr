"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Navbar, { LogoMark } from "@/components/Navbar";
import QRGenerator from "@/components/QRGenerator";
import ToastContainer from "@/components/Toast";
import { useQRHistory } from "@/hooks/useQRHistory";
import { useToast } from "@/hooks/useToast";
import { ChevronDown, Sparkles, CheckCircle, Ban, Zap } from "lucide-react";

const BulkGenerator = dynamic(() => import("@/components/BulkGenerator"), {
  ssr: false,
  loading: () => <div className="card" style={{ padding: "48px", display: "flex", justifyContent: "center", alignItems: "center" }}><div className="spinner" /></div>
});

const AuthModal = dynamic(() => import("@/components/AuthModal"), {
  ssr: false
});

export interface LandingPageFAQ {
  q: string;
  a: string;
}

export interface RelatedLink {
  title: string;
  href: string;
  desc: string;
}

export interface LandingPageProps {
  slug: string;
  badge: string;
  h1: string;
  h1Subtitle: string;
  initialContentType?: "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio";
  initialOpenSection?: "content" | "shapes" | "colors" | "logo" | "frame";
  isBulk?: boolean;
  introContent: React.ReactNode;
  stepGuide: { step: string; title: string; desc: string }[];
  bestPractices: { title: string; desc: string }[];
  faqs: LandingPageFAQ[];
  relatedPages: RelatedLink[];
}

export default function LandingPageTemplate({
  slug,
  badge,
  h1,
  h1Subtitle,
  initialContentType = "url",
  initialOpenSection = "content",
  isBulk = false,
  introContent,
  stepGuide,
  bestPractices,
  faqs,
  relatedPages,
}: LandingPageProps) {
  const { addToHistory } = useQRHistory();
  const { toasts, showToast } = useToast();
  
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("happyqr_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }

    const savedUser = localStorage.getItem("happyqr_user");
    if (savedUser) {
      setUserEmail(savedUser);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("happyqr_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    localStorage.setItem("happyqr_user", email);
    showToast(`Logged in as ${email}`, "success");
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem("happyqr_user");
    showToast("Logged out successfully", "info");
  };

  const currentUrl = `https://happyqr.vercel.app/${slug}`;

  // Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://happyqr.vercel.app",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": h1,
            "item": currentUrl,
          },
        ],
      },
      {
        "@type": "WebApplication",
        "name": `HappyQR — ${h1}`,
        "url": currentUrl,
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        userEmail={userEmail}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {/* Breadcrumb row */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: "20px" }}>
          <ol style={{ listStyle: "none", display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--text-tertiary)", margin: 0, padding: 0 }}>
            <li>
              <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                Home
              </Link>
            </li>
            <li>/</li>
            <li aria-current="page" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              {badge}
            </li>
          </ol>
        </nav>

        {/* Hero Banner for this generator */}
        <header className="hero" style={{ padding: "32px 0 36px" }}>
          <div className="hero-module-field" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          
          <div className="hero-eyebrow">
            <span>{badge}</span>
          </div>

          <h1 className="hero-title" style={{ maxWidth: "780px", margin: "0 auto 16px" }}>
            {h1}
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: "600px", margin: "0 auto 32px" }}>
            {h1Subtitle}
          </p>
        </header>

        {/* Live Working Generator Pre-Set */}
        <section aria-label="QR Code Generator Studio" style={{ marginBottom: "64px" }}>
          {isBulk ? (
            <BulkGenerator
              onGenerate={(entries) => entries.forEach(addToHistory)}
              showToast={showToast}
              userEmail={userEmail}
              onLoginClick={() => setIsAuthOpen(true)}
            />
          ) : (
            <QRGenerator
              onGenerate={(entry) => addToHistory(entry)}
              showToast={showToast}
              userEmail={userEmail}
              onLoginClick={() => setIsAuthOpen(true)}
              initialContentType={initialContentType}
              initialOpenSection={initialOpenSection}
            />
          )}
        </section>

        {/* SEO Editorial Content Block */}
        <article className="seo-content-block">
          {/* 1. What it is & Deep Dive */}
          <section className="seo-section" style={{ textAlign: "left", paddingTop: "48px" }}>
            <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
              <Sparkles size={12} /> Overview &amp; Guide
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.75", color: "var(--text-secondary)", maxWidth: "800px" }}>
              {introContent}
            </div>
          </section>

          {/* 2. Step-by-Step Guide */}
          <section className="seo-section seo-section-alt" style={{ textAlign: "left" }}>
            <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
              <Sparkles size={12} /> Step-by-Step
            </div>
            <h2 className="seo-heading" style={{ marginBottom: "24px" }}>
              How to Create Your QR Code
            </h2>
            <div className="steps-timeline" role="list">
              {stepGuide.map((s, i) => (
                <div key={i} className="step-card" role="listitem">
                  <div className="step-ghost-number" aria-hidden="true">{s.step}</div>
                  <span className="step-eyebrow">STEP {s.step}</span>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Best Practices */}
          <section className="seo-section" style={{ textAlign: "left" }}>
            <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
              <Sparkles size={12} /> Pro Recommendations
            </div>
            <h2 className="seo-heading" style={{ marginBottom: "28px" }}>
              Best Practices for Printing &amp; Scanning
            </h2>
            <div className="features-grid">
              {bestPractices.map((bp, i) => (
                <div key={i} className="feature-card">
                  <h3 className="feature-title" style={{ color: "var(--accent)", marginBottom: "8px" }}>
                    {bp.title}
                  </h3>
                  <p className="feature-desc">{bp.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Page-Specific FAQs */}
          <section className="seo-section">
            <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
              <Sparkles size={12} /> Questions &amp; Answers
            </div>
            <h2 className="seo-heading">Frequently Asked Questions</h2>
            <p className="seo-subheading">
              Helpful answers regarding format specifications, scannability, and usage.
            </p>
            <div className="faq-list">
              {faqs.map((item, i) => (
                <div key={i} className={`faq-item ${openFaqIdx === i ? "open" : ""}`}>
                  <button
                    className="faq-question"
                    aria-expanded={openFaqIdx === i}
                    onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`faq-chevron ${openFaqIdx === i ? "open" : ""}`} size={18} />
                  </button>
                  <div className="faq-answer" style={{ display: openFaqIdx === i ? "block" : "none" }}>
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Internal Links to 3 Related Generators + Home */}
          <section className="seo-section" style={{ textAlign: "left" }}>
            <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
              <Sparkles size={12} /> Explore More QR Tools
            </div>
            <h2 className="seo-heading" style={{ marginBottom: "24px" }}>
              Related QR Code Generators
            </h2>
            <div className="features-grid">
              {relatedPages.map((rel, i) => (
                <article key={i} className="feature-card">
                  <h3 className="feature-title">{rel.title}</h3>
                  <p className="feature-desc">{rel.desc}</p>
                  <Link href={rel.href} className="feature-action-link">
                    Open Generator →
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* Footer */}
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
                  Free, high-resolution QR code generator with logo embedding and vector SVG downloads. No watermarks. Never expires.
                </p>
                <div className="footer-badges">
                  <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    <CheckCircle size={12} style={{ color: "var(--success)" }} /> Free Forever
                  </span>
                  <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    <Ban size={12} style={{ color: "var(--error)" }} /> No Watermark
                  </span>
                  <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    <Zap size={12} style={{ color: "var(--warning)" }} /> Instant Vector SVG
                  </span>
                </div>
              </div>
              <div className="footer-links-group">
                <h4 className="footer-links-title">QR Code Types</h4>
                <ul className="footer-links">
                  <li><Link href="/url-qr-code-generator">URL / Website QR Code</Link></li>
                  <li><Link href="/wifi-qr-code-generator">WiFi QR Code</Link></li>
                  <li><Link href="/vcard-qr-code-generator">vCard Contact QR Code</Link></li>
                  <li><Link href="/email-qr-code-generator">Email QR Code</Link></li>
                  <li><Link href="/phone-qr-code-generator">Phone Number QR Code</Link></li>
                  <li><Link href="/pdf-qr-code-generator">PDF Document QR Code</Link></li>
                  <li><Link href="/audio-qr-code-generator">Audio File QR Code</Link></li>
                  <li><Link href="/text-qr-code-generator">Plain Text QR Code</Link></li>
                </ul>
              </div>
              <div className="footer-links-group">
                <h4 className="footer-links-title">Design Features</h4>
                <ul className="footer-links">
                  <li><Link href="/bulk-qr-code-generator">Bulk QR Generation (100x)</Link></li>
                  <li><Link href="/qr-code-generator-with-logo">Logo &amp; Brand Embedding</Link></li>
                  <li><Link href="/url-qr-code-generator">Custom Module Shapes</Link></li>
                  <li><Link href="/url-qr-code-generator">Corner &amp; Eye Styles</Link></li>
                  <li><Link href="/url-qr-code-generator">Color Gradients</Link></li>
                  <li><Link href="/url-qr-code-generator">Frames &amp; Labels</Link></li>
                </ul>
              </div>
              <div className="footer-links-group">
                <h4 className="footer-links-title">Download Formats</h4>
                <ul className="footer-links">
                  <li><Link href="/url-qr-code-generator">SVG — Scalable Vector</Link></li>
                  <li><Link href="/url-qr-code-generator">PNG — 2048px (HD Print)</Link></li>
                  <li><Link href="/url-qr-code-generator">PNG — 1024px (Standard)</Link></li>
                  <li><Link href="/url-qr-code-generator">PNG — 512px (Web)</Link></li>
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
              </div>
              <p className="footer-note" style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
                Built with precision for creators, marketers, and businesses. Static QR codes never expire.
              </p>
            </div>
          </footer>
        </article>
      </main>
      <ToastContainer toasts={toasts} />
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
