import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { ArrowRight, Sparkles } from "lucide-react";

export async function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: `https://happyqr.io/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: `https://happyqr.io/blog/${post.slug}`,
      type: "article",
      images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: ["https://happyqr.io/og-image.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://happyqr.io" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://happyqr.io/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: `https://happyqr.io/blog/${post.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { "@type": "Organization", name: post.author },
        publisher: { "@type": "Organization", name: "HappyQR" },
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article style={{ maxWidth: "780px", margin: "0 auto", paddingBottom: "48px" }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: "20px" }}>
          <ol style={{ listStyle: "none", display: "flex", gap: "8px", fontSize: "13px", color: "var(--text-tertiary)", margin: 0, padding: 0 }}>
            <li><Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link></li>
            <li>/</li>
            <li><Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link></li>
            <li>/</li>
            <li aria-current="page" style={{ color: "var(--text-primary)", fontWeight: 600 }}>{post.category}</li>
          </ol>
        </nav>

        <header style={{ marginBottom: "28px" }}>
          <span className="pro-chip" style={{ marginBottom: "12px", display: "inline-block" }}>{post.category}</span>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "12px" }}>
            {post.title}
          </h1>
          <div style={{ fontSize: "13.5px", color: "var(--text-tertiary)", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <span>By <strong style={{ color: "var(--text-secondary)" }}>{post.author}</strong></span>
            <span>·</span>
            <time dateTime={post.date}>{post.date}</time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        {/* Intro */}
        <div dangerouslySetInnerHTML={{ __html: post.introHtml }} />

        {/* Top CTA Box */}
        <div className="card" style={{ padding: "20px 24px", margin: "24px 0 32px", background: "var(--accent-tint)", borderColor: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Sparkles size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
            <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "15px" }}>
              {post.relatedToolTitle}
            </span>
          </div>
          <Link href={post.relatedToolHref} className="btn btn-primary btn-sm">
            <span>Open Tool</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Main H2 Sections */}
        <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        {/* FAQ Block */}
        {post.faqs.length > 0 && (
          <section style={{ marginTop: "40px" }}>
            <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {post.faqs.map((f, i) => (
                <div key={i} className="card" style={{ padding: "18px 20px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "6px", color: "var(--text-primary)" }}>{f.q}</h3>
                  <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.65 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA Box */}
        <div className="card" style={{ padding: "24px", marginTop: "40px", textAlign: "center" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
            Ready to Generate Your QR Code?
          </h2>
          <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", marginBottom: "18px" }}>
            Free, watermark-free, and verified with automatic self-scan checks before download.
          </p>
          <Link href={post.relatedToolHref} className="btn btn-primary">
            <span>{post.relatedToolTitle}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
