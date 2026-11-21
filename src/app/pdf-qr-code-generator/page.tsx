import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "PDF QR Code Generator — Share Menus & Docs | HappyQR",
  description: "Upload and convert PDF files into scannable QR codes. Perfect for restaurant menus, catalogs, manuals & flyers. Download free SVG or PNG.",
  alternates: {
    canonical: "https://happyqr.vercel.app/pdf-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/pdf-qr-code-generator",
    siteName: "HappyQR",
    title: "PDF QR Code Generator — Share Menus & Docs | HappyQR",
    description: "Upload and convert PDF files into scannable QR codes. Perfect for restaurant menus, catalogs, manuals & flyers. Download free SVG or PNG.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PDF QR Code Generator — Share Menus & Docs | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF QR Code Generator — Share Menus & Docs | HappyQR",
    description: "Upload and convert PDF files into scannable QR codes. Perfect for restaurant menus, catalogs, manuals & flyers. Download free SVG or PNG.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="pdf-qr-code-generator"
      badge="PDF Document QR Generator"
      h1="Free PDF QR Code Generator"
      h1Subtitle="Upload PDF documents, restaurant menus, product catalogs, and brochures to create instant scannable links for mobile readers."
      initialContentType="pdf"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>PDF QR Code</strong> gives customers and clients instant mobile access to menus, brochures, product manuals, real estate listings, and event programs without needing to download large email attachments or distribute paper printouts.
      </p>
      <p style={{ marginBottom: "16px" }}>
        With HappyQR, you can upload your PDF document directly to auto-host it in the cloud. We generate a clean, shareable link encoded directly into a high-resolution QR code that opens instantly in mobile browsers.
      </p>
      <p>
        Save thousands of dollars on paper reprinting costs. Simply update your digital PDF while keeping your physical QR code signs, table displays, and posters unchanged.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Upload Your PDF File",
    "desc": "Select your PDF document (menus, user manuals, brochures). HappyQR securely hosts your file online."
  },
  {
    "step": "02",
    "title": "Style With Custom Frame",
    "desc": "Select a \"Menu\" or \"Scan to View\" frame banner in Section 5 with your brand colors to encourage scans."
  },
  {
    "step": "03",
    "title": "Download and Display",
    "desc": "Download in print-ready vector SVG or 300 DPI PNG to print on table tents, counter cards, or packaging."
  }
]}
      bestPractices={[
  {
    "title": "Compress PDFs Before Uploading",
    "desc": "Keep your PDF file size under 5MB for lightning-fast loading over mobile cellular networks."
  },
  {
    "title": "Include Clear Call to Action",
    "desc": "Add a visible callout like \"Scan for Digital Menu\" or \"Scan for Catalog\" next to the code so visitors know what to expect."
  },
  {
    "title": "Test Across Multiple Devices",
    "desc": "Scan the code with both iPhone Safari and Android Chrome to verify fast rendering before printing 500 copies."
  }
]}
      faqs={[
  {
    "q": "How do users view the PDF when scanning?",
    "a": "Scanning opens the document in the phone default mobile browser (Safari, Chrome, Samsung Internet) with an immediate view and download option."
  },
  {
    "q": "Is there a limit on how many people can view my PDF?",
    "a": "No. Your hosted PDF link can be accessed and downloaded by unlimited visitors without bandwidth throttling."
  },
  {
    "q": "What types of documents work best with PDF QR codes?",
    "a": "Restaurant menus, wine lists, event schedules, product instruction manuals, real estate floor plans, and company whitepapers."
  },
  {
    "q": "Can I add my restaurant logo to the QR code?",
    "a": "Yes. In Section 4 (Logo & Background), you can upload any square or circular logo to center inside the code."
  }
]}
      relatedPages={[
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Direct scans directly to your primary website or online ordering system."
  },
  {
    "title": "Audio QR Code Generator",
    "href": "/audio-qr-code-generator",
    "desc": "Upload audio files and podcast tracks to create playable sound QR codes."
  },
  {
    "title": "QR Code Generator with Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Design custom branded QR codes with high error correction recovery."
  }
]}
    />
  );
}
