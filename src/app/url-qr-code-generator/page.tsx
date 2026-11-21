import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "URL QR Code Generator — Link to Any Website | HappyQR",
  description: "Generate free URL QR codes for websites, landing pages, menus & social media. Download high-resolution PNG & vector SVG. No watermarks, never expires.",
  alternates: {
    canonical: "https://happyqr.vercel.app/url-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/url-qr-code-generator",
    siteName: "HappyQR",
    title: "URL QR Code Generator — Link to Any Website | HappyQR",
    description: "Generate free URL QR codes for websites, landing pages, menus & social media. Download high-resolution PNG & vector SVG. No watermarks, never expires.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "URL QR Code Generator — Link to Any Website | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "URL QR Code Generator — Link to Any Website | HappyQR",
    description: "Generate free URL QR codes for websites, landing pages, menus & social media. Download high-resolution PNG & vector SVG. No watermarks, never expires.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="url-qr-code-generator"
      badge="URL & Website QR Generator"
      h1="Free URL & Website QR Code Generator"
      h1Subtitle="Direct customers and visitors straight to your website, product page, online portfolio, or digital menu with a quick camera scan."
      initialContentType="url"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>URL QR Code</strong> is the most widely utilized format worldwide. When scanned by any smartphone camera, it immediately opens the embedded webpage link in the default browser without requiring the user to type a web address.
      </p>
      <p style={{ marginBottom: "16px" }}>
        HappyQR creates static URL QR codes that link directly to your destination. There are no intermediary advertising redirects, no tracking delays, and zero expiration dates. Your codes remain live permanently as long as the destination URL remains active.
      </p>
      <p>
        Whether you are printing packaging labels, conference posters, restaurant table tents, or vehicle wraps, our vector SVG and high-resolution PNG exports guarantee flawless scanning.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Paste Destination Link",
    "desc": "Enter any valid website URL (e.g. https://yourbrand.com/menu) into the Link input field."
  },
  {
    "step": "02",
    "title": "Customize Appearance",
    "desc": "Select module shapes, custom corner styles, and brand colors or gradients that match your visual identity."
  },
  {
    "step": "03",
    "title": "Download Vector or PNG",
    "desc": "Export scalable vector SVG for commercial printing or high-density PNG up to 2048px."
  }
]}
      bestPractices={[
  {
    "title": "Use HTTPS Links",
    "desc": "Always use secure https:// URLs to prevent browser security warnings from appearing during mobile scanning."
  },
  {
    "title": "Maintain Quiet Zone Margin",
    "desc": "Keep at least 4 modules of quiet space around the outer border so camera scanners can detect the finder eye squares."
  },
  {
    "title": "Optimize Mobile Landing Page",
    "desc": "Ensure the destination webpage loads fast and is fully responsive on mobile screens for the best visitor conversion."
  }
]}
      faqs={[
  {
    "q": "Do your URL QR codes ever expire?",
    "a": "Never. HappyQR generates static QR codes where the URL is encoded directly into the pixel matrix. They work forever without any recurring fees."
  },
  {
    "q": "Can I link to social media profiles or YouTube videos?",
    "a": "Yes. You can paste links to Instagram, TikTok, YouTube, LinkedIn, Spotify, Google Maps locations, or any web URL."
  },
  {
    "q": "Is there a scan limit on free URL QR codes?",
    "a": "There are zero scan limits. Your generated QR code can be scanned millions of times with zero restrictions."
  },
  {
    "q": "What is the best format for physical printing?",
    "a": "SVG (Scalable Vector Graphics) is the gold standard for print. It scales infinitely to billboards, banners, and brochures without pixelation."
  }
]}
      relatedPages={[
  {
    "title": "Bulk QR Code Generator",
    "href": "/bulk-qr-code-generator",
    "desc": "Generate up to 100 URL QR codes simultaneously from a spreadsheet or list."
  },
  {
    "title": "QR Code Generator with Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Embed your company logo at the center with adjustable padding and radius."
  },
  {
    "title": "PDF QR Code Generator",
    "href": "/pdf-qr-code-generator",
    "desc": "Host and share downloadable PDF documents and menus via QR code."
  }
]}
    />
  );
}
