import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Free UPI QR Code Generator India — GPay, PhonePe | HappyQR",
  description: "Create a free UPI payment QR code with your UPI ID, shop name, and optional fixed amount. Works with GPay, PhonePe, Paytm & BHIM.",
  alternates: { canonical: "https://happyqr.io/upi-qr-code-generator" },
  openGraph: {
    title: "Free UPI QR Code Generator India — GPay, PhonePe | HappyQR",
    description: "Create a free UPI payment QR code with your UPI ID, shop name, and optional fixed amount. Works with GPay, PhonePe, Paytm & BHIM.",
    url: "https://happyqr.io/upi-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free UPI QR Code Generator India — GPay, PhonePe | HappyQR",
    description: "Create a free UPI payment QR code with your UPI ID, shop name, and optional fixed amount. Works with GPay, PhonePe, Paytm & BHIM.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="upi-qr-code-generator"
      badge="India UPI Payments"
      h1="Free UPI QR Code Generator"
      h1Subtitle="Generate a universal BHIM UPI QR code with an editable 'PAY HERE' standee frame — zero commission."
      initialContentType="upi"
      initialFrameStyle="pay-here-upi"
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>UPI QR Code</strong> encodes your Virtual Payment Address (VPA), shop name, and an optional fixed INR amount using the NPCI standard <code>upi://pay</code> protocol. Customers can scan it with Google Pay, PhonePe, Paytm, BHIM, or any bank app." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Whether you run a kirana store, tuition class, freelance service, or pop-up stall, HappyQR lets you generate a clean branded <strong>PAY HERE</strong> standee QR with zero gateway fees." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter UPI ID & Shop Name",
    "desc": "Type your VPA (e.g. rajesh@okaxis) and payee name. Add a fixed amount if needed."
  },
  {
    "step": "02",
    "title": "Verify Self-Scan Check",
    "desc": "HappyQR automatically checks contrast and decodes the QR locally before download."
  },
  {
    "step": "03",
    "title": "Print Counter Standee",
    "desc": "Download PNG, SVG, or print-ready PDF and laminate it for your billing counter."
  }
]}
      bestPractices={[
  {
    "title": "Leave Amount Blank for Variable Bills",
    "desc": "If customers pay different bill totals, leave the amount field empty so they can type the amount in their app."
  },
  {
    "title": "Use High-Contrast Dark Ink",
    "desc": "Classic black or deep navy on white guarantees instant scanning even under dim shop lights or scratched acrylic."
  },
  {
    "title": "Test With 1 Rupee First",
    "desc": "Always scan your printed QR with GPay or PhonePe and verify the payee name before placing it on your counter."
  },
  {
    "title": "Avoid Overly Fancy Patterns for UPI",
    "desc": "Squares or Rounded modules with a clean quiet zone scan fastest across budget Android cameras."
  }
]}
      faqs={[
  {
    "q": "Kya yeh QR GPay, PhonePe aur Paytm sab par chalega?",
    "a": "Haan! Yeh standard NPCI UPI format (upi://pay) use karta hai, jo har Indian UPI app (GPay, PhonePe, Paytm, BHIM, Amazon Pay) par kaam karta hai."
  },
  {
    "q": "Is there any transaction fee or commission?",
    "a": "Zero! Money goes directly from the customer's bank account to your UPI-linked bank account."
  },
  {
    "q": "Can I set a fixed payment amount in the QR?",
    "a": "Yes. Enter an amount in INR (e.g. 199) for fixed-price items, or leave it blank for open payments."
  },
  {
    "q": "Mera logo beech mein lagane se QR scan hoga?",
    "a": "Bilkul. HappyQR automatically Error Correction Level H use karta hai aur download se pehle self-scan verify karta hai."
  }
]}
      relatedPages={[
  {
    "title": "WhatsApp QR Code Generator",
    "href": "/whatsapp-qr-code-generator",
    "desc": "Let customers send payment screenshots on WhatsApp."
  },
  {
    "title": "Google Review QR Generator",
    "href": "/google-review-qr-code-generator",
    "desc": "Place a 5-star review standee next to your payment QR."
  },
  {
    "title": "UPI QR Code for Your Shop",
    "href": "/blog/upi-qr-code-for-your-shop",
    "desc": "Complete guide for Indian merchants (English + Hinglish tips)."
  }
]}
    />
  );
}
