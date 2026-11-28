import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { getAllBlogPosts } from "@/lib/blog";
import { BookOpen, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "QR Code Guides & Best Practices Blog | HappyQR",
  description: "Practical guides on creating scannable QR codes, print sizing, UPI merchant standees, restaurant menus, and Google Review QR strategies.",
  alternates: { canonical: "https://happyqr.io/blog" },
  openGraph: {
    title: "QR Code Guides & Best Practices Blog | HappyQR",
    description: "Practical QR code tutorials for shops, restaurants, designers, and marketers.",
    url: "https://happyqr.io/blog",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <PageShell>
      <div style={{ maxWidth: "1060px", margin: "0 auto", paddingBottom: "48px" }}>
        <div className="hero" style={{ padding: "24px 0 36px" }}>
          <div className="hero-eyebrow">
            <BookOpen size={12} /> Practical Playbooks
          </div>
          <h1 className="hero-title" style={{ marginBottom: "14px" }}>
            HappyQR <span style={{ color: "var(--accent)" }}>Guides &amp; Blog</span>
          </h1>
          <p className="hero-subtitle">
            Actionable tutorials on print sizing, UPI &amp; restaurant QR setups, scannable colours, and troubleshooting.
          </p>
        </div>

        <div className="features-grid">
          {posts.map((post) => (
            <article key={post.slug} className="feature-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                <span className="pro-chip" style={{ fontSize: "10px" }}>{post.category}</span>
                <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{post.readTime}</span>
              </div>
              <h2 className="feature-title" style={{ fontSize: "18px" }}>{post.title}</h2>
              <p className="feature-desc" style={{ marginBottom: "14px" }}>{post.description}</p>
              <Link href={`/blog/${post.slug}`} className="feature-action-link">
                <span>Read guide</span>
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
