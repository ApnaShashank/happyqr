import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "WhatsApp QR Code Generator Free — Direct Chat | HappyQR",
  description: "Generate a free WhatsApp QR code with your phone number and pre-filled message. Boost customer chats for shops, salons, and D2C brands.",
  alternates: { canonical: "https://happyqr.io/whatsapp-qr-code-generator" },
  openGraph: {
    title: "WhatsApp QR Code Generator Free — Direct Chat | HappyQR",
    description: "Generate a free WhatsApp QR code with your phone number and pre-filled message. Boost customer chats for shops, salons, and D2C brands.",
    url: "https://happyqr.io/whatsapp-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp QR Code Generator Free — Direct Chat | HappyQR",
    description: "Generate a free WhatsApp QR code with your phone number and pre-filled message. Boost customer chats for shops, salons, and D2C brands.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="whatsapp-qr-code-generator"
      badge="WhatsApp Direct Chat"
      h1="Free WhatsApp QR Code Generator"
      h1Subtitle="Open a WhatsApp conversation with your business number and greeting text in one scan."
      initialContentType="whatsapp"
      
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>WhatsApp QR Code</strong> uses the official <code>wa.me</code> link format so customers can message your business without saving your phone number first. You can also pre-fill a helpful starter message like <em>'Hi, I saw your storefront QR and want to order'</em>." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Across India and global markets, WhatsApp QR codes on invoices, delivery boxes, visiting cards, and shop counters turn offline footfall into instant repeat orders." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter WhatsApp Number",
    "desc": "Type your WhatsApp Business or personal number with country code (e.g. 919876543210)."
  },
  {
    "step": "02",
    "title": "Set Starter Message",
    "desc": "Add a default greeting so you immediately know which poster or counter the lead came from."
  },
  {
    "step": "03",
    "title": "Style & Export",
    "desc": "Add your brand logo, choose a chat bubble frame, and download PNG, SVG, or PDF."
  }
]}
      bestPractices={[
  {
    "title": "Use Digits Only With Country Code",
    "desc": "Enter 91 followed by your 10-digit Indian number (or 1 for US) without spaces or dashes for universal compatibility."
  },
  {
    "title": "Track Campaigns With Custom Text",
    "desc": "Use different pre-filled messages on packaging vs storefront posters to see where inquiries originate."
  },
  {
    "title": "Pair With a Chat Frame",
    "desc": "Select our 'CHAT ON WHATSAPP' bubble frame so customers know what happens when they scan."
  },
  {
    "title": "Keep High Contrast",
    "desc": "Dark green or charcoal modules on a pure white card scan reliably even in dim shop lighting."
  }
]}
      faqs={[
  {
    "q": "Do customers need to save my number first?",
    "a": "No. Scanning the wa.me QR opens the chat window directly in WhatsApp."
  },
  {
    "q": "Does this work with WhatsApp Business?",
    "a": "Yes, it works identically for both standard WhatsApp and WhatsApp Business numbers."
  },
  {
    "q": "Can I add my shop logo inside the QR?",
    "a": "Yes! Upload your logo in Section 4 and HappyQR automatically applies Error Correction Level H."
  },
  {
    "q": "Is there any monthly fee or scan limit?",
    "a": "Never. Static WhatsApp QR codes generated on HappyQR have unlimited scans forever."
  }
]}
      relatedPages={[
  {
    "title": "UPI Payment QR Generator",
    "href": "/upi-qr-code-generator",
    "desc": "Accept instant GPay, PhonePe, and Paytm payments."
  },
  {
    "title": "vCard Contact QR Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Share your full phone, email, and address card."
  },
  {
    "title": "UPI QR Code Guide for Shops",
    "href": "/blog/upi-qr-code-for-your-shop",
    "desc": "Practical guide for Indian shopkeepers using QR codes."
  }
]}
    />
  );
}
