import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Restaurant Menu QR Code Generator — Café Standee | HappyQR",
  description: "Create a free digital Restaurant Menu QR code with a café table-tent frame. Link to your online menu or PDF without monthly fees.",
  alternates: { canonical: "https://happyqr.io/menu-qr-code-generator" },
  openGraph: {
    title: "Restaurant Menu QR Code Generator — Café Standee | HappyQR",
    description: "Create a free digital Restaurant Menu QR code with a café table-tent frame. Link to your online menu or PDF without monthly fees.",
    url: "https://happyqr.io/menu-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Menu QR Code Generator — Café Standee | HappyQR",
    description: "Create a free digital Restaurant Menu QR code with a café table-tent frame. Link to your online menu or PDF without monthly fees.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="menu-qr-code-generator"
      badge="Digital Menu & Table Tent"
      h1="Restaurant Menu QR Code Generator"
      h1Subtitle="Replace costly paper reprints with a scannable table-tent QR code linking to your digital or PDF menu."
      initialContentType="menu"
      
      initialTemplateId="chai-wala-cafe"
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>Restaurant Menu QR Code</strong> lets diners view your latest dishes, prices, and daily specials right on their phone. Pair it with HappyQR's built-in <strong>Chai & Café Menu</strong> template and table-tent frame for instant table readiness." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Whether your menu is hosted on your website, Google Drive, or uploaded as a PDF on HappyQR, you can generate print-ready table stickers and acrylic standees in under a minute." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Paste Menu URL (or Use PDF)",
    "desc": "Enter your online menu link, or switch to PDF File to upload a menu PDF directly."
  },
  {
    "step": "02",
    "title": "Customize Table Tent Frame",
    "desc": "Edit the CTA text to 'VIEW MENU', 'ORDER HERE', or 'TODAY'S SPECIALS'."
  },
  {
    "step": "03",
    "title": "Export Print-Ready PDF",
    "desc": "Download PDF or SVG for laminated table tents and counter standees."
  }
]}
      bestPractices={[
  {
    "title": "Ensure Mobile-Friendly Menu Pages",
    "desc": "Make sure the linked menu loads fast on 4G and doesn't require pinch-zooming."
  },
  {
    "title": "Keep Quiet Zone Generous",
    "desc": "Warm cream or white backgrounds behind dark espresso modules scan cleanly in moody restaurant lighting."
  },
  {
    "title": "Pair With a WiFi QR Code",
    "desc": "Place a WiFi QR code beside your menu QR so guests without strong cellular signal can browse easily."
  },
  {
    "title": "Laminate or Acrylic-Mount",
    "desc": "Matte lamination prevents overhead lights from glaring off the QR code surface."
  }
]}
      faqs={[
  {
    "q": "What if I only have a PDF of my menu?",
    "a": "Switch to the 'PDF File' tab in Section 1 to upload your PDF and generate a hosted link automatically."
  },
  {
    "q": "Are there monthly subscription fees for menu scans?",
    "a": "No! Static menu QR codes on HappyQR have zero per-scan limits or monthly fees."
  },
  {
    "q": "Why should I avoid glossy lamination?",
    "a": "Glossy plastic reflects overhead cafe lights into phone cameras, slowing down scans. Matte finish scans much faster."
  },
  {
    "q": "Can I add my café logo to the center?",
    "a": "Yes, upload your logo in Section 4 and HappyQR enforces Error Correction Level H."
  }
]}
      relatedPages={[
  {
    "title": "PDF QR Code Generator",
    "href": "/pdf-qr-code-generator",
    "desc": "Upload a PDF menu and host it directly."
  },
  {
    "title": "WiFi QR Code Generator",
    "href": "/wifi-qr-code-generator",
    "desc": "Share guest WiFi passwords at every table."
  },
  {
    "title": "Restaurant Menu QR Guide",
    "href": "/blog/restaurant-menu-qr-code-guide",
    "desc": "Best practices for café & restaurant table QR codes."
  }
]}
    />
  );
}
