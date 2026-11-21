import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Text QR Code Generator — Encode Offline Notes | HappyQR",
  description: "Encode alphanumeric text, serial keys, promo codes & instructions into offline plain text QR codes. 100% free, no watermarks, vector SVG download.",
  alternates: {
    canonical: "https://happyqr.vercel.app/text-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/text-qr-code-generator",
    siteName: "HappyQR",
    title: "Text QR Code Generator — Encode Offline Notes | HappyQR",
    description: "Encode alphanumeric text, serial keys, promo codes & instructions into offline plain text QR codes. 100% free, no watermarks, vector SVG download.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Text QR Code Generator — Encode Offline Notes | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Text QR Code Generator — Encode Offline Notes | HappyQR",
    description: "Encode alphanumeric text, serial keys, promo codes & instructions into offline plain text QR codes. 100% free, no watermarks, vector SVG download.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="text-qr-code-generator"
      badge="Plain Text QR Code Generator"
      h1="Free Plain Text QR Code Generator"
      h1Subtitle="Encode serial numbers, WiFi passwords, secret notes, promotional voucher codes, and product instructions into instantly readable offline text."
      initialContentType="text"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>Plain Text QR Code</strong> directly encodes raw alphanumeric characters into the optical matrix. Unlike URL QR codes that require web connectivity to load an online page, a plain text code is read and displayed on screen 100% offline.
      </p>
      <p style={{ marginBottom: "16px" }}>
        Plain text codes are extensively used for manufacturing part tracking, warehouse inventory labels, software activation keys, scavenger hunt clues, and offline product documentation.
      </p>
      <p>
        HappyQR lets you customize shapes, corner styles, and colors while keeping your text matrix readable by any industrial barcode imager or smartphone camera scanner.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Type or Paste Text",
    "desc": "Input your message, serial number, voucher code, or instructions into the text area."
  },
  {
    "step": "02",
    "title": "Customize Design",
    "desc": "Pick your module shapes, corner eyes, and brand colors or gradients in Sections 2 and 3."
  },
  {
    "step": "03",
    "title": "Download Free SVG / PNG",
    "desc": "Export high-definition PNG up to 2048px or vector SVG for inventory stickers and product labels."
  }
]}
      bestPractices={[
  {
    "title": "Keep Text Under 300 Characters",
    "desc": "Shorter text keeps the QR grid cleaner and faster to read. For very long documents, consider using our PDF QR code generator instead."
  },
  {
    "title": "Choose High Error Correction (H)",
    "desc": "If labels are exposed to dirt, grease, or warehouse wear-and-tear, use Error Correction Level H for 30% damage tolerance."
  },
  {
    "title": "Verify Scanner Support",
    "desc": "Virtually all handheld barcode scanners and phone camera apps display plain text in an on-screen dialog immediately upon scanning."
  }
]}
      faqs={[
  {
    "q": "Does a plain text QR code require internet access to read?",
    "a": "No. The entire message is encoded into the pattern. Anyone can read it in remote locations with zero cellular reception or internet."
  },
  {
    "q": "Can I encode special characters and emojis?",
    "a": "Yes. HappyQR supports UTF-8 character encoding, including accents, non-Latin alphabets, and common emojis."
  },
  {
    "q": "Can the text be edited after downloading?",
    "a": "Static QR codes permanently encode data. If you need to change your text, generate a new code in seconds on HappyQR for free."
  },
  {
    "q": "How many characters can I encode?",
    "a": "Standard QR codes can technically hold up to 4,000 characters, though we recommend keeping text under 500 characters for optimal camera focus speed."
  }
]}
      relatedPages={[
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Convert any web address into an instant mobile website link."
  },
  {
    "title": "Bulk QR Code Generator",
    "href": "/bulk-qr-code-generator",
    "desc": "Generate up to 100 serial codes or plain text blocks simultaneously."
  },
  {
    "title": "PDF QR Code Generator",
    "href": "/pdf-qr-code-generator",
    "desc": "Host and share lengthy documents and multi-page manuals online."
  }
]}
    />
  );
}
