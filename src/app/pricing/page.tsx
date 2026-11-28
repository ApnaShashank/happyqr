import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { getAppSettings } from "@/lib/limits";
import { Check, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing & Daily Limits — Free & Pro | HappyQR",
  description: "Honest, transparent tiers for Guests, Free accounts, and Pro users. Live limits loaded directly from our database.",
  alternates: { canonical: "https://happyqr.io/pricing" },
  openGraph: {
    title: "Pricing & Daily Limits — Free & Pro | HappyQR",
    description: "Compare Guest, Free Account, and Pro QR generation limits on HappyQR.",
    url: "https://happyqr.io/pricing",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function PricingPage() {
  const { limits, dbConnected } = await getAppSettings();

  const tiers = [
    {
      name: "Guest",
      badge: "No Signup",
      desc: "Instant access for quick one-off QR codes with zero registration.",
      cta: "Start Generating",
      href: "/#generator",
      highlight: false,
      rows: [
        { label: "Single QR Codes", val: dbConnected && limits ? `${limits.anon.single} (lifetime)` : "Available" },
        { label: "Bulk QR Generation", val: dbConnected && limits ? `${limits.anon.bulk} / day` : "Account required" },
        { label: "AI Poster Art", val: dbConnected && limits ? `${limits.anon.poster} / day` : "Account required" },
        { label: "PDF / Audio Cloud Uploads", val: dbConnected && limits ? `${limits.anon.uploads} / day` : "Account required" },
        { label: "15 Patterns, 45+ Frames, SVG & PDF", val: "Included" },
      ],
    },
    {
      name: "Free Account",
      badge: "Most Popular",
      desc: "Create a free account to unlock generous daily limits and cloud file QR codes.",
      cta: "Create Free Account",
      href: "/#generator",
      highlight: true,
      rows: [
        { label: "Single QR Codes", val: dbConnected && limits ? `${limits.free.single} / day` : "Extended daily quota" },
        { label: "Bulk QR Generation", val: dbConnected && limits ? `${limits.free.bulk} / day` : "Included" },
        { label: "AI Poster Art", val: dbConnected && limits ? `${limits.free.poster} / day` : "Included" },
        { label: "PDF / Audio Cloud Uploads", val: dbConnected && limits ? `${limits.free.uploads} / day` : "Included" },
        { label: "15 Patterns, 45+ Frames, SVG & PDF", val: "Included" },
      ],
    },
    {
      name: "Pro",
      badge: "Power Users",
      desc: "High-volume daily quotas for agencies, print shops, and marketing teams.",
      cta: "Contact for Pro Access",
      href: "/contact",
      highlight: false,
      rows: [
        { label: "Single QR Codes", val: dbConnected && limits ? `${limits.pro.single} / day` : "High-volume quota" },
        { label: "Bulk QR Generation", val: dbConnected && limits ? `${limits.pro.bulk} / day` : "High-volume quota" },
        { label: "AI Poster Art", val: dbConnected && limits ? `${limits.pro.poster} / day` : "High-volume quota" },
        { label: "PDF / Audio Cloud Uploads", val: dbConnected && limits ? `${limits.pro.uploads} / day` : "High-volume quota" },
        { label: "4K PNG (4096px), SVG & Print PDF", val: "Included" },
      ],
    },
  ];

  return (
    <PageShell>
      <div style={{ maxWidth: "1080px", margin: "0 auto", paddingBottom: "48px" }}>
        <div className="hero" style={{ padding: "24px 0 36px" }}>
          <div className="hero-eyebrow">
            <Sparkles size={12} /> Transparent Quotas
          </div>
          <h1 className="hero-title" style={{ marginBottom: "14px" }}>
            Simple, Honest <span style={{ color: "var(--accent)" }}>Tiers</span>
          </h1>
          <p className="hero-subtitle">
            Every static QR code works forever with zero watermarks. Limits are enforced fairly per tier.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", alignItems: "stretch" }}>
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className="feature-card"
              style={{
                borderColor: tier.highlight ? "var(--accent)" : undefined,
                boxShadow: tier.highlight ? "0 0 0 1px var(--accent)" : undefined,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>{tier.name}</h2>
                <span className="pro-chip">{tier.badge}</span>
              </div>
              <p className="feature-desc" style={{ marginBottom: "20px" }}>{tier.desc}</p>

              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
                {tier.rows.map((r) => (
                  <li key={r.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", fontSize: "13.5px", color: "var(--text-secondary)", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "8px" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Check size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                      {r.label}
                    </span>
                    <strong style={{ color: "var(--text-primary)", whiteSpace: "nowrap" }}>{r.val}</strong>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={`btn ${tier.highlight ? "btn-primary" : "btn-secondary"}`}
                style={{ marginTop: "auto", width: "100%", textAlign: "center" }}
              >
                {tier.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
