import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Email QR Code Generator — Pre-filled Inquiries | HappyQR",
  description: "Generate free Email QR codes with pre-filled recipient address, subject line & body message. One scan launches default mail client. Free SVG & PNG.",
  alternates: {
    canonical: "https://happyqr.vercel.app/email-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/email-qr-code-generator",
    siteName: "HappyQR",
    title: "Email QR Code Generator — Pre-filled Inquiries | HappyQR",
    description: "Generate free Email QR codes with pre-filled recipient address, subject line & body message. One scan launches default mail client. Free SVG & PNG.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Email QR Code Generator — Pre-filled Inquiries | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Email QR Code Generator — Pre-filled Inquiries | HappyQR",
    description: "Generate free Email QR codes with pre-filled recipient address, subject line & body message. One scan launches default mail client. Free SVG & PNG.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="email-qr-code-generator"
      badge="Email QR Code Generator"
      h1="Free Email QR Code Generator"
      h1Subtitle="Let customers contact support, request sales quotes, or RSVP to events with pre-filled email recipient, subject, and body text."
      initialContentType="email"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        An <strong>Email QR Code</strong> automatically triggers the smartphone default email application (Apple Mail, Gmail, Outlook) with your designated destination email address, pre-filled subject line, and initial message body.
      </p>
      <p style={{ marginBottom: "16px" }}>
        By eliminating manual typing of email addresses and reference codes, you remove customer friction. Clients scanning your code simply tap "Send", dramatically improving customer feedback rates, support inquiries, and lead generation.
      </p>
      <p>
        HappyQR encodes all email parameters using the standard <code>mailto:</code> URI scheme, ensuring universal compatibility across every major operating system without requiring specialized software.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Email Details",
    "desc": "Provide your recipient email address, subject line (e.g. \"Order Inquiry #123\"), and optional message template."
  },
  {
    "step": "02",
    "title": "Select Brand Colors",
    "desc": "Pick your preferred module shape and corner style to match your corporate communication standards."
  },
  {
    "step": "03",
    "title": "Download & Embed",
    "desc": "Download your code as a vector SVG or high-resolution PNG for email newsletters, print receipts, and flyers."
  }
]}
      bestPractices={[
  {
    "title": "Include Contextual Subject Lines",
    "desc": "Use specific subject lines like \"Quote Request — Billboard Campaign\" so your team can route incoming emails quickly."
  },
  {
    "title": "Double-Check Address Accuracy",
    "desc": "Carefully verify your recipient email spelling. Since codes are static, typos cannot be edited after printing."
  },
  {
    "title": "Add a Helpful Frame Callout",
    "desc": "Use frames with text like \"Email Support\" or \"Send Message\" to let customers know the exact scan action."
  }
]}
      faqs={[
  {
    "q": "Which email client opens when the code is scanned?",
    "a": "The user default email application opens automatically (Apple Mail on iPhone, Gmail on Android, or Outlook if set as default)."
  },
  {
    "q": "Can the user edit the email text before sending?",
    "a": "Yes. The pre-filled subject and body appear in their draft window, allowing them to add custom notes before tapping send."
  },
  {
    "q": "Is there a limit on message length?",
    "a": "The mailto standard easily supports up to 300 characters of subject and body text without creating an overly dense QR pattern."
  },
  {
    "q": "Can I add multiple recipient email addresses?",
    "a": "Yes. You can separate multiple email addresses with a comma in the recipient field to notify several team members at once."
  }
]}
      relatedPages={[
  {
    "title": "Phone Number QR Code Generator",
    "href": "/phone-qr-code-generator",
    "desc": "Let clients dial your support hotline or sales phone number in one tap."
  },
  {
    "title": "vCard QR Code Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Share complete contact cards with name, title, email, and phone numbers."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Direct customers straight to your web contact form or help desk portal."
  }
]}
    />
  );
}
