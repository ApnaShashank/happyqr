import { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://happyqr.io";
  const now = new Date();

  const qrToolSlugs = [
    "url-qr-code-generator",
    "wifi-qr-code-generator",
    "vcard-qr-code-generator",
    "qr-code-generator-with-logo",
    "bulk-qr-code-generator",
    "upi-qr-code-generator",
    "whatsapp-qr-code-generator",
    "google-review-qr-code-generator",
    "menu-qr-code-generator",
    "sms-qr-code-generator",
    "location-qr-code-generator",
    "event-qr-code-generator",
    "app-store-qr-code-generator",
    "social-media-qr-code-generator",
    "coupon-qr-code-generator",
    "pdf-qr-code-generator",
    "email-qr-code-generator",
    "phone-qr-code-generator",
    "text-qr-code-generator",
    "audio-qr-code-generator",
  ];

  const productSlugs = ["templates", "features", "pricing", "contact", "blog"];
  const legalSlugs = ["about", "privacy", "terms"];
  const blogPosts = getAllBlogPosts();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...qrToolSlugs.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...productSlugs.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...legalSlugs.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
