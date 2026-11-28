import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Location QR Code Generator — Google Maps Pin | HappyQR",
  description: "Create a free Location QR code from any Google Maps link or latitude/longitude coordinates. Help guests navigate to your venue effortlessly.",
  alternates: { canonical: "https://happyqr.io/location-qr-code-generator" },
  openGraph: {
    title: "Location QR Code Generator — Google Maps Pin | HappyQR",
    description: "Create a free Location QR code from any Google Maps link or latitude/longitude coordinates. Help guests navigate to your venue effortlessly.",
    url: "https://happyqr.io/location-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Location QR Code Generator — Google Maps Pin | HappyQR",
    description: "Create a free Location QR code from any Google Maps link or latitude/longitude coordinates. Help guests navigate to your venue effortlessly.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="location-qr-code-generator"
      badge="GPS & Google Maps Pin"
      h1="Location & Maps QR Code Generator"
      h1Subtitle="Help wedding guests, customers, and delivery drivers open exact turn-by-turn directions in one scan."
      initialContentType="location"
      
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>Location QR Code</strong> opens Google Maps directly to your storefront, warehouse, or event venue. Simply paste a Google Maps share link or enter exact latitude and longitude coordinates." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Wedding invitations, event tickets, business cards, and real estate brochures rely on Location QR codes so guests never get lost typing confusing street addresses." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Paste Maps Link or Coordinates",
    "desc": "Drop a Google Maps URL or type coordinates like 28.6139,77.2090."
  },
  {
    "step": "02",
    "title": "Pick an Event or Business Frame",
    "desc": "Add a 'FIND US' or 'VENUE MAP' callout label around your QR code."
  },
  {
    "step": "03",
    "title": "Download Vector SVG or PDF",
    "desc": "Export crisp files ready for wedding cards, flyers, and signage."
  }
]}
      bestPractices={[
  {
    "title": "Verify the Pin Drop First",
    "desc": "Open your pasted link in a new tab to confirm the pin lands on your actual entrance gate, not behind the building."
  },
  {
    "title": "Use Short Maps Share Links",
    "desc": "Shorter URLs produce simpler QR grids that remain scannable even when printed small on invitation cards."
  },
  {
    "title": "Pair With Event Calendar QR",
    "desc": "On wedding invites, place a Location QR next to an Event QR for date + directions together."
  },
  {
    "title": "Print at Least 2cm × 2cm",
    "desc": "Ensure physical wedding cards or brochures keep the QR code at least 20mm wide for reliable focus."
  }
]}
      faqs={[
  {
    "q": "Can I enter latitude and longitude directly?",
    "a": "Yes! Enter coordinates like 19.0760,72.8777 and HappyQR formats a universal Google Maps link automatically."
  },
  {
    "q": "Does it work on Apple iPhones too?",
    "a": "Yes. iPhones open the link in Safari or Google Maps seamlessly."
  },
  {
    "q": "Can I style it with maroon and gold for wedding cards?",
    "a": "Yes! Try our Maroon & Gold Wedding template in the Quick Templates bar above."
  },
  {
    "q": "Are Location QR codes free?",
    "a": "Yes, 100% free with no watermarks or expiration."
  }
]}
      relatedPages={[
  {
    "title": "Event Calendar QR Generator",
    "href": "/event-qr-code-generator",
    "desc": "Let guests save your event date & time to their calendar."
  },
  {
    "title": "vCard Contact QR Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Share your full office address and phone number."
  },
  {
    "title": "QR Code Size Guide for Printing",
    "href": "/blog/qr-code-size-guide-for-printing",
    "desc": "Learn minimum print sizes for invites, flyers, and banners."
  }
]}
    />
  );
}
