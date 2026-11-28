import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { QR_TEMPLATES } from "@/data/templates";
import { Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "24 QR Code Templates Gallery — One-Click | HappyQR",
  description: "Browse 24 curated, scannable QR code templates for Business, Restaurants, Social Media, Indian Weddings, and Festive Sales.",
  alternates: { canonical: "https://happyqr.io/templates" },
  openGraph: {
    title: "24 QR Code Templates Gallery — One-Click | HappyQR",
    description: "Browse 24 curated, scannable QR code templates for Business, Restaurants, Social Media, Weddings, and Sales.",
    url: "https://happyqr.io/templates",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
};

export default function TemplatesPage() {
  const categories = ["Business", "Restaurant & Café", "Social Media", "Wedding & Events", "Sale & Festival"] as const;

  return (
    <PageShell>
      <div style={{ maxWidth: "1100px", margin: "0 auto", paddingBottom: "48px" }}>
        <div className="hero" style={{ padding: "24px 0 36px" }}>
          <div className="hero-eyebrow">
            <Sparkles size={12} /> 24 Scannable Presets
          </div>
          <h1 className="hero-title" style={{ marginBottom: "14px" }}>
            QR Code <span style={{ color: "var(--accent)" }}>Templates Gallery</span>
          </h1>
          <p className="hero-subtitle">
            Click any template to open the studio with patterns, eyes, colours, and CTA frames pre-applied.
          </p>
        </div>

        {categories.map((cat) => {
          const items = QR_TEMPLATES.filter((t) => t.category === cat);
          return (
            <section key={cat} style={{ marginBottom: "48px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "20px", color: "var(--text-primary)" }}>
                {cat}
              </h2>
              <div className="features-grid">
                {items.map((tpl) => (
                  <article key={tpl.id} className="feature-card">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        <span style={{ width: 22, height: 22, borderRadius: 6, background: tpl.fgColor, border: "1px solid var(--border-default)" }} />
                        <span style={{ width: 22, height: 22, borderRadius: 6, background: tpl.bgColor, border: "1px solid var(--border-default)" }} />
                        <span style={{ width: 22, height: 22, borderRadius: 6, background: tpl.frameColor, border: "1px solid var(--border-default)" }} />
                      </div>
                      {tpl.trending && (
                        <span className="pro-chip" style={{ fontSize: "10px" }}>TRENDING</span>
                      )}
                    </div>
                    <h3 className="feature-title">{tpl.name}</h3>
                    <p className="feature-desc" style={{ marginBottom: "12px" }}>
                      Pattern: <strong>{tpl.moduleShape}</strong> · Outer eye: <strong>{tpl.cornerOuter}</strong> · CTA: <strong>{tpl.ctaText}</strong>
                    </p>
                    <Link
                      href={`/?template=${tpl.id}#generator`}
                      className="feature-action-link"
                    >
                      <span>Use this design</span>
                      <ArrowRight size={14} />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
