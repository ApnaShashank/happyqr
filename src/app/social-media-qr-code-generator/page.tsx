import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Social Media QR Code Generator — Instagram, YouTube | HappyQR",
  description: "Create a free Social Media QR code for Instagram, YouTube, LinkedIn, or X. Grow followers from business cards, packaging, and storefronts.",
  alternates: { canonical: "https://happyqr.io/social-media-qr-code-generator" },
  openGraph: {
    title: "Social Media QR Code Generator — Instagram, YouTube | HappyQR",
    description: "Create a free Social Media QR code for Instagram, YouTube, LinkedIn, or X. Grow followers from business cards, packaging, and storefronts.",
    url: "https://happyqr.io/social-media-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media QR Code Generator — Instagram, YouTube | HappyQR",
    description: "Create a free Social Media QR code for Instagram, YouTube, LinkedIn, or X. Grow followers from business cards, packaging, and storefronts.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="social-media-qr-code-generator"
      badge="Instagram · YouTube · LinkedIn · X"
      h1="Social Media QR Code Generator"
      h1Subtitle="Turn offline customers and event attendees into followers on Instagram, YouTube, LinkedIn, or X."
      initialContentType="social-media"
      initialFrameStyle="follow-us-social"
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>Social Media QR Code</strong> sends scanners straight to your Instagram handle, YouTube channel, LinkedIn profile, or X account with zero typing mistakes." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Creators, cafés, boutiques, and speakers print Follow Us QR codes on unboxing inserts, table tents, slide decks, and booth banners to convert real-world impressions into long-term followers." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Pick Platform & Handle",
    "desc": "Choose Instagram, YouTube, LinkedIn, or X and enter your @username or full URL."
  },
  {
    "step": "02",
    "title": "Apply 'FOLLOW US' Frame",
    "desc": "Customize the CTA text (e.g. 'FOLLOW @YOURBRAND') and pick a gradient preset."
  },
  {
    "step": "03",
    "title": "Export Print or Social Files",
    "desc": "Download high-res PNG, SVG, or PDF."
  }
]}
      bestPractices={[
  {
    "title": "Match Brand Colors With High Contrast",
    "desc": "Use deep violet, berry, or indigo gradients on a crisp white quiet zone."
  },
  {
    "title": "Spell Out the Handle in CTA",
    "desc": "Adding your @handle or 'FOLLOW US' boosts scan rates by setting clear expectations."
  },
  {
    "title": "Test Deep Linking",
    "desc": "Scan on mobile to verify the URL opens your profile cleanly in the browser or native app."
  },
  {
    "title": "Use SVG for Merchandise",
    "desc": "Printing on stickers or tote bags? Export SVG so edges stay sharp."
  }
]}
      faqs={[
  {
    "q": "Do I need to enter the full URL or just my username?",
    "a": "Either works! Type your @username (like @happyqr) and HappyQR builds the full platform URL automatically."
  },
  {
    "q": "Can I customize the colors to match Instagram or YouTube?",
    "a": "Yes, choose from 12 curated palettes, 8 gradient presets, or any custom hex color."
  },
  {
    "q": "Will my Social QR code expire?",
    "a": "Never. Static profile links stay active as long as your handle remains the same."
  },
  {
    "q": "Can I add my profile photo or logo in the middle?",
    "a": "Yes! Upload any PNG/JPG in Section 4 with automatic Level H error correction."
  }
]}
      relatedPages={[
  {
    "title": "WhatsApp QR Code Generator",
    "href": "/whatsapp-qr-code-generator",
    "desc": "Connect followers to your WhatsApp Business chat."
  },
  {
    "title": "Google Review QR Generator",
    "href": "/google-review-qr-code-generator",
    "desc": "Collect 5-star Google reviews from happy fans."
  },
  {
    "title": "QR Code Not Scanning? 7 Fixes",
    "href": "/blog/qr-code-not-scanning-fixes",
    "desc": "Troubleshoot contrast, size, and logo issues."
  }
]}
    />
  );
}
