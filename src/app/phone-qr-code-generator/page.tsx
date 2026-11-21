import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Phone Number QR Code Generator — One-Tap Dial | HappyQR",
  description: "Create free Phone QR codes that dial customer support, sales lines & hotlines with one tap. No typing errors. Free vector SVG & HD PNG download.",
  alternates: {
    canonical: "https://happyqr.vercel.app/phone-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/phone-qr-code-generator",
    siteName: "HappyQR",
    title: "Phone Number QR Code Generator — One-Tap Dial | HappyQR",
    description: "Create free Phone QR codes that dial customer support, sales lines & hotlines with one tap. No typing errors. Free vector SVG & HD PNG download.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Phone Number QR Code Generator — One-Tap Dial | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phone Number QR Code Generator — One-Tap Dial | HappyQR",
    description: "Create free Phone QR codes that dial customer support, sales lines & hotlines with one tap. No typing errors. Free vector SVG & HD PNG download.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="phone-qr-code-generator"
      badge="Phone Number QR Code Generator"
      h1="Free Phone Number QR Code Generator"
      h1Subtitle="Enable instantaneous one-tap calling for customer service, emergency dispatch, booking lines, and sales inquiries."
      initialContentType="phone"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>Phone Number QR Code</strong> encodes a direct telephone dialer link using the international <code>tel:</code> standard. When scanned, the smartphone opens the phone dialer with your exact number pre-populated, ready for the user to confirm the call with a single tap.
      </p>
      <p style={{ marginBottom: "16px" }}>
        Prevent missed leads caused by mistyped phone numbers on billboards, brochures, product packaging, and restaurant flyers. Customers never have to memorize or manually transcribe phone numbers again.
      </p>
      <p>
        HappyQR allows you to generate completely free, high-resolution phone QR codes with custom colors, frames, and vector SVG exports for large-scale outdoor advertising.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Phone Number",
    "desc": "Type your phone number including the country code (e.g. +1 555 123 4567) to ensure worldwide compatibility."
  },
  {
    "step": "02",
    "title": "Add \"Call Now\" Frame",
    "desc": "Select a phone bezel or banner frame with custom callout text like \"Call Sales Now\" in Section 5."
  },
  {
    "step": "03",
    "title": "Download Vector or PNG",
    "desc": "Export scalable SVG for vehicle graphics and yard signs, or high-res PNG for flyers and stickers."
  }
]}
      bestPractices={[
  {
    "title": "Always Include Country Code",
    "desc": "Format phone numbers with international prefixes (+1 for USA, +44 for UK, +91 for India) so mobile roamer devices can connect."
  },
  {
    "title": "Verify Phone Line Availability",
    "desc": "Ensure your phone line is monitored during the hours your advertising is displayed to capture incoming caller leads."
  },
  {
    "title": "Maintain Minimum Print Size",
    "desc": "Because phone numbers are short, the QR matrix is light and scans rapidly even at compact sizes down to 25 x 25 mm."
  }
]}
      faqs={[
  {
    "q": "Does scanning automatically place the phone call?",
    "a": "For security reasons, iOS and Android prompt the user with \"Call [Phone Number]?\" so the customer confirms the call with one tap."
  },
  {
    "q": "Can I use toll-free numbers or extensions?",
    "a": "Yes! Standard toll-free numbers (e.g. 1-800) work seamlessly. Some phone systems also support commas for extension pauses."
  },
  {
    "q": "Do phone QR codes cost money to use?",
    "a": "Generating and using the QR code on HappyQR is 100% free with no watermarks. Standard telephone carrier charges apply to the caller as usual."
  },
  {
    "q": "Can I print this on company vehicles and storefronts?",
    "a": "Yes. Download our vector SVG export and hand it to your signage printer for razor-sharp vinyl cutouts and window decals."
  }
]}
      relatedPages={[
  {
    "title": "Email QR Code Generator",
    "href": "/email-qr-code-generator",
    "desc": "Create pre-addressed emails with custom subject lines for customer support."
  },
  {
    "title": "vCard QR Code Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Share complete business profiles including phone, mobile, and office numbers."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Link to your appointment scheduling calendar or customer portal."
  }
]}
    />
  );
}
