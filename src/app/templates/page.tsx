import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { QR_TEMPLATES } from "@/data/templates";
import { POSTER_TEMPLATES, PosterTemplate } from "@/data/posterTemplates";
import { getMongoDb } from "@/lib/mongodb";
import { Sparkles, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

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

export default async function TemplatesPage() {
  const categories = ["Business", "Restaurant & Café", "Social Media", "Wedding & Events", "Sale & Festival"] as const;
  let allPosters: PosterTemplate[] = [...POSTER_TEMPLATES];
  try {
    const db = await getMongoDb();
    if (db) {
      const custom = await db.collection("posters").find({}).sort({ created_at: -1 }).limit(50).toArray();
      const mapped: PosterTemplate[] = custom.map((d) => ({
        id: String(d.slug || d._id.toString()),
        name: String(d.name || "Custom Poster"),
        useCase: String(d.useCase || "Custom Print Poster"),
        file: String(d.file || ""),
        qrBox: d.qrBox || { x: 22, y: 35, w: 56, h: 44 },
        recommendedTypes: Array.isArray(d.recommendedTypes) ? d.recommendedTypes : [],
      }));
      allPosters = [...POSTER_TEMPLATES, ...mapped];
    }
  } catch {
    // fallback to built-in posters
  }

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

        {/* Print Posters Section (Part E6) */}
        <section style={{ marginBottom: "56px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
            Print Posters (4:5 Standees)
          </h2>
          <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", marginBottom: "20px" }}>
            Ready-to-print 1408×1760 posters with an auto-fitted QR slot. Click &quot;Use this poster&quot; to composite your live QR code.
          </p>
          <div className="features-grid">
            {allPosters.map((poster) => (
              <article key={poster.id} className="feature-card">
                <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", borderRadius: "10px", overflow: "hidden", marginBottom: "14px", border: "1px solid var(--border-subtle)" }}>
                  <Image
                    src={poster.file}
                    alt={`${poster.name} print poster template`}
                    width={1408}
                    height={1760}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <h3 className="feature-title">{poster.name}</h3>
                <p className="feature-desc" style={{ marginBottom: "12px" }}>{poster.useCase}</p>
                <Link href={`/?poster=${poster.id}#generator`} className="feature-action-link">
                  <span>Use this poster</span>
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </section>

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
