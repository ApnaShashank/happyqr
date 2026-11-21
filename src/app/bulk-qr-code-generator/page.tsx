import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Bulk QR Code Generator — 100 Codes in 1 Click | HappyQR",
  description: "Generate up to 100 QR codes in parallel from a list of links or text. Download all generated QR codes in one click. 100% free, no watermarks.",
  alternates: {
    canonical: "https://happyqr.vercel.app/bulk-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/bulk-qr-code-generator",
    siteName: "HappyQR",
    title: "Bulk QR Code Generator — 100 Codes in 1 Click | HappyQR",
    description: "Generate up to 100 QR codes in parallel from a list of links or text. Download all generated QR codes in one click. 100% free, no watermarks.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bulk QR Code Generator — 100 Codes in 1 Click | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bulk QR Code Generator — 100 Codes in 1 Click | HappyQR",
    description: "Generate up to 100 QR codes in parallel from a list of links or text. Download all generated QR codes in one click. 100% free, no watermarks.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="bulk-qr-code-generator"
      badge="Bulk QR Code Generator"
      h1="Free Bulk QR Code Generator"
      h1Subtitle="Generate up to 100 unique QR codes simultaneously in seconds. Perfect for inventory batches, ticketing, marketing campaigns, and print runs."
      initialContentType="url"
      initialOpenSection="content"
      isBulk={true}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        The <strong>Bulk QR Code Generator</strong> solves the tedious bottleneck of creating QR codes one by one. Paste or upload a list of URLs, serial numbers, product SKUs, or attendee IDs, and HappyQR generates up to 100 customized QR codes simultaneously in parallel.
      </p>
      <p style={{ marginBottom: "16px" }}>
        Unlike competitors that charge premium subscriptions or place restrictive daily limits on bulk creation, HappyQR processes your batch locally in your browser for maximum speed and absolute privacy.
      </p>
      <p>
        Download all your generated codes in one convenient click, with clean file naming and high resolution ready for packaging runs, badge printing, or asset tracking.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Paste Your List of Links",
    "desc": "Paste a list of URLs or text values (one per line) into the bulk input editor."
  },
  {
    "step": "02",
    "title": "Configure Design Styling",
    "desc": "Choose your preferred module shapes, corner styling, and color theme to apply across the entire batch."
  },
  {
    "step": "03",
    "title": "Generate and Download All",
    "desc": "Click Generate to process all items in parallel. Download your complete collection in seconds."
  }
]}
      bestPractices={[
  {
    "title": "Format Input One Item Per Line",
    "desc": "Ensure each unique URL or text block sits on its own line without extra blank rows or commas."
  },
  {
    "title": "Standardize Design Settings",
    "desc": "Applying consistent module colors and corner shapes across a product line creates cohesive branding on retail packaging."
  },
  {
    "title": "Verify Batch Samples",
    "desc": "Always test-scan 3 to 5 random sample QR codes from your batch before printing thousands of physical product labels."
  }
]}
      faqs={[
  {
    "q": "How many QR codes can I generate at once?",
    "a": "You can generate up to 100 QR codes simultaneously in a single batch session."
  },
  {
    "q": "Is bulk QR code generation free on HappyQR?",
    "a": "Yes! Bulk generation is completely free with generous daily usage. No credit card or subscription is required."
  },
  {
    "q": "How are downloaded bulk files organized?",
    "a": "Each QR code is generated as an individual high-resolution PNG image, named after its content for easy sorting and cataloging."
  },
  {
    "q": "Is my data secure when using the bulk tool?",
    "a": "Yes. Bulk generation takes place directly in your browser using modern client-side rendering. Your list of links is never sent to a third-party server."
  }
]}
      relatedPages={[
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Create highly customized single URL QR codes with custom frames and gradients."
  },
  {
    "title": "QR Code Generator with Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Embed your company logo with automatic 30% damage recovery level."
  },
  {
    "title": "vCard QR Code Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Create digital business card QR codes for your sales team."
  }
]}
    />
  );
}
