"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QRGenerator from "@/components/QRGenerator";
import ToastContainer from "@/components/Toast";
import { useQRHistory } from "@/hooks/useQRHistory";
import { useToast } from "@/hooks/useToast";
import { ChevronDown, Sparkles } from "lucide-react";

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
  initialContentType?: "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "pdf" | "audio" | "sms" | "whatsapp" | "google-review" | "upi" | "location" | "event" | "app-store" | "social-media" | "menu" | "coupon";
  initialOpenSection?: "content" | "shapes" | "colors" | "logo" | "frame";
  initialFrameStyle?: string;
  initialTemplateId?: string;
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
  initialFrameStyle,
  initialTemplateId,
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
  const [userPlan, setUserPlan] = useState<"free" | "pro">("free");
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

    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user?.email) {
          setUserEmail(d.user.email);
          setUserPlan(d.user.plan === "pro" ? "pro" : "free");
        }
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("happyqr_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleLoginSuccess = (email: string, plan: "free" | "pro" = "free") => {
    setUserEmail(email);
    setUserPlan(plan);
    showToast(`Logged in as ${email}`, "success");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUserEmail(null);
    setUserPlan("free");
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
        userPlan={userPlan}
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
              initialFrameStyle={initialFrameStyle}
              initialTemplateId={initialTemplateId}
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
          <Footer />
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
