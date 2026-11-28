import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import {
  Shapes,
  Eye,
  Frame,
  Sparkles,
  Zap,
  FileDown,
  ScanLine,
  Palette,
} from "lucide-react";

export const metadata: Metadata = {
  title: "QR Code Features — Patterns, Eyes, Frames & PDF | HappyQR",
  description: "Explore HappyQR's 15 module patterns, 10 outer eyes, 8 inner eyes, 45+ editable CTA frames, 24 templates, bulk generator, and PDF/SVG exports.",
  alternates: { canonical: "https://happyqr.io/features" },
  openGraph: {
    title: "QR Code Features — Patterns, Eyes, Frames & PDF | HappyQR",
    description: "Deep design control with guaranteed scannability: patterns, eyes, frames, templates, bulk generation, and print PDFs.",
    url: "https://happyqr.io/features",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
};

const FEATURE_BLOCKS = [
  {
    icon: <Shapes size={24} />,
    title: "15 Module Body Patterns",
    desc: "From Classic Squares and Classy connected joins to Extra Rounded, Vertical/Horizontal Bars, Mosaic, Wave, Diamonds, and Hearts — rendered crisply in both Canvas PNG and vector SVG.",
    href: "/#generator",
    cta: "Try Patterns",
  },
  {
    icon: <Eye size={24} />,
    title: "10 Outer & 8 Inner Finder Eyes",
    desc: "Mix and match Dot Ring, Almond, Plus Frame, Cut Corner, Leaf, Shield, and Flower outer frames with Diamond Dot, Leaf Dot, and Star Dot centers.",
    href: "/#generator",
    cta: "Customize Eyes",
  },
  {
    icon: <Frame size={24} />,
    title: "45+ Frames With Editable CTA Text",
    desc: "Organized across 7 categories (Minimal, Business, Restaurant, Social, Sale, Wedding, Stickers). Every frame supports live editable CTA text like 'PAY HERE' or 'VIEW MENU' with auto-fit sizing.",
    href: "/upi-qr-code-generator",
    cta: "Explore Frames",
  },
  {
    icon: <Sparkles size={24} />,
    title: "24 One-Click Templates",
    desc: "Apply full colour palettes, gradients, patterns, and frames in one click — including Indian context presets like Diwali Festive Sale, Maroon & Gold Wedding, and Chai & Café Menu.",
    href: "/templates",
    cta: "Browse Templates",
  },
  {
    icon: <ScanLine size={24} />,
    title: "Built-In Scannability Guard & Test Scan",
    desc: "Live fg/bg contrast checks, automatic Error Correction Level H whenever a logo is embedded, and local jsQR self-decode verification before PNG/SVG/PDF export.",
    href: "/qr-code-generator-with-logo",
    cta: "Test With Logo",
  },
  {
    icon: <FileDown size={24} />,
    title: "4K PNG, Vector SVG & Print-Ready PDF",
    desc: "Download 512px to 4096px PNGs, infinite-scale custom SVGs preserving your exact patterns and frames, or centered print-ready A4 PDFs.",
    href: "/#generator",
    cta: "Export Now",
  },
  {
    icon: <Zap size={24} />,
    title: "Bulk QR Generation (Up to 100)",
    desc: "Paste up to 100 URLs or SKU codes and generate your entire batch in seconds with unified styling.",
    href: "/bulk-qr-code-generator",
    cta: "Open Bulk Tool",
  },
  {
    icon: <Palette size={24} />,
    title: "12 Curated Palettes & 8 Gradients",
    desc: "Choose from scannable designer palettes and linear/radial gradients, or dial in any custom hex code with instant contrast feedback.",
    href: "/#generator",
    cta: "Pick Colors",
  },
];

export default function FeaturesPage() {
  return (
    <PageShell>
      <div style={{ maxWidth: "1100px", margin: "0 auto", paddingBottom: "48px" }}>
        <div className="hero" style={{ padding: "24px 0 36px" }}>
          <div className="hero-eyebrow">
            <Sparkles size={12} /> Complete QR Studio
          </div>
          <h1 className="hero-title" style={{ marginBottom: "14px" }}>
            Everything You Need to Design <span style={{ color: "var(--accent)" }}>Scannable QR Codes</span>
          </h1>
          <p className="hero-subtitle">
            Built for print shops, restaurants, creators, and developers — zero watermarks and zero forced subscriptions.
          </p>
        </div>

        <div className="features-grid">
          {FEATURE_BLOCKS.map((item) => (
            <article key={item.title} className="feature-card">
              <div className="feature-icon-chip" aria-hidden="true">
                {item.icon}
              </div>
              <h2 className="feature-title">{item.title}</h2>
              <p className="feature-desc">{item.desc}</p>
              <Link href={item.href} className="feature-action-link">
                {item.cta} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
