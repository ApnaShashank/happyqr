import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Free SMS QR Code Generator — Pre-Filled Text | HappyQR",
  description: "Create free SMS QR codes with a phone number and pre-filled message. Ideal for customer support, contest entries, and quick inquiries.",
  alternates: { canonical: "https://happyqr.io/sms-qr-code-generator" },
  openGraph: {
    title: "Free SMS QR Code Generator — Pre-Filled Text | HappyQR",
    description: "Create free SMS QR codes with a phone number and pre-filled message. Ideal for customer support, contest entries, and quick inquiries.",
    url: "https://happyqr.io/sms-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SMS QR Code Generator — Pre-Filled Text | HappyQR",
    description: "Create free SMS QR codes with a phone number and pre-filled message. Ideal for customer support, contest entries, and quick inquiries.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="sms-qr-code-generator"
      badge="SMS & Text Message QR"
      h1="Free SMS QR Code Generator"
      h1Subtitle="Let customers send a pre-filled text message to your number in a single scan."
      initialContentType="sms"
      
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "An <strong>SMS QR Code</strong> encodes a recipient phone number and an optional pre-written text message using the standard <code>SMSTO:</code> URI format. When scanned by any iOS or Android camera, the native Messages app opens automatically with the number and text ready to send." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Businesses use SMS QR codes on product packaging, real estate yard signs, event posters, and retail counters to capture leads, collect feedback, or trigger instant opt-ins without requiring internet access." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Phone Number",
    "desc": "Add the destination mobile number with country code (e.g., +91 or +1)."
  },
  {
    "step": "02",
    "title": "Write Pre-Filled Text",
    "desc": "Type the default message such as 'INFO' or 'Send me the catalog'."
  },
  {
    "step": "03",
    "title": "Download & Print",
    "desc": "Export a scannable PNG, SVG vector, or print-ready PDF with a custom CTA frame."
  }
]}
      bestPractices={[
  {
    "title": "Include Country Code",
    "desc": "Always prefix international numbers with + and country code so roaming or out-of-region scanners route correctly."
  },
  {
    "title": "Keep Messages Concise",
    "desc": "Short pre-filled messages keep the QR matrix less dense and faster to scan at a distance."
  },
  {
    "title": "Test on Both iOS & Android",
    "desc": "Use the built-in Test Scan button and verify on a real phone before printing bulk flyers."
  },
  {
    "title": "Add a Clear Callout",
    "desc": "Use an editable frame like 'TEXT US' so people know scanning opens their SMS app."
  }
]}
      faqs={[
  {
    "q": "Does an SMS QR code require internet to scan?",
    "a": "No! Scanning opens the phone's built-in SMS app offline and sends via cellular network."
  },
  {
    "q": "Can I leave the pre-filled message blank?",
    "a": "Yes. If you only enter a phone number, scanning opens a blank text draft addressed to your number."
  },
  {
    "q": "Are SMS QR codes free forever?",
    "a": "Yes. HappyQR generates static SMSTO codes that never expire and carry zero watermarks."
  },
  {
    "q": "Which export format is best for yard signs?",
    "a": "Download SVG or PDF so your printer can scale the QR code to large poster sizes with razor-sharp edges."
  }
]}
      relatedPages={[
  {
    "title": "WhatsApp QR Code Generator",
    "href": "/whatsapp-qr-code-generator",
    "desc": "Start a WhatsApp chat with a pre-filled greeting."
  },
  {
    "title": "Phone Call QR Code",
    "href": "/phone-qr-code-generator",
    "desc": "Trigger an instant voice call in one scan."
  },
  {
    "title": "How to Create a QR Code",
    "href": "/blog/how-to-create-a-qr-code",
    "desc": "Complete beginner's guide to designing scannable QR codes."
  }
]}
    />
  );
}
