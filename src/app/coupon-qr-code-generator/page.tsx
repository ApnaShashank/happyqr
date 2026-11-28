import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Coupon QR Code Generator — Promo & Discount | HappyQR",
  description: "Create a free Coupon QR code for retail discounts, festive Diwali offers, and loyalty perks. Includes Sale & Festival frames.",
  alternates: { canonical: "https://happyqr.io/coupon-qr-code-generator" },
  openGraph: {
    title: "Coupon QR Code Generator — Promo & Discount | HappyQR",
    description: "Create a free Coupon QR code for retail discounts, festive Diwali offers, and loyalty perks. Includes Sale & Festival frames.",
    url: "https://happyqr.io/coupon-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coupon QR Code Generator — Promo & Discount | HappyQR",
    description: "Create a free Coupon QR code for retail discounts, festive Diwali offers, and loyalty perks. Includes Sale & Festival frames.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="coupon-qr-code-generator"
      badge="Discounts & Festive Offers"
      h1="Coupon & Offer QR Code Generator"
      h1Subtitle="Share scannable discount codes, festival vouchers, and store-wide promos with eye-catching Sale frames."
      initialContentType="coupon"
      initialFrameStyle="ticket-coupon"
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>Coupon QR Code</strong> turns flyers, shopping bags, and social posts into trackable promotional vouchers. Encode your promo code and offer terms so cashiers or customers can view it instantly." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "HappyQR includes dedicated <strong>Sale & Offers</strong> frames and festive templates like <em>Diwali Festive Sale</em> and <em>Flash Sale Tag</em> with editable CTA banners." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Coupon Code & Offer",
    "desc": "Type your discount code (e.g. DIWALI20) and offer description."
  },
  {
    "step": "02",
    "title": "Pick a Sale Frame",
    "desc": "Choose Coupon Ticket, Price Tag, or Sticker frames and customize the CTA text."
  },
  {
    "step": "03",
    "title": "Print on Flyers or Bags",
    "desc": "Export PNG, SVG, or PDF for packaging inserts and storefront posters."
  }
]}
      bestPractices={[
  {
    "title": "Put the Offer Value in the CTA",
    "desc": "CTAs like '20% OFF' or 'CLAIM OFFER' outperform generic 'SCAN ME' on retail promos."
  },
  {
    "title": "Use High-Contrast Reds or Maroons",
    "desc": "Deep crimson (#991B1B) on white maintains strong contrast while signaling urgency."
  },
  {
    "title": "Pair With Bulk Generator for Unique Codes",
    "desc": "Need 100 unique voucher codes? Switch to Bulk Generate to create them all at once."
  },
  {
    "title": "Verify Self-Scan Before Printing",
    "desc": "Check that the green self-scan verification passes before sending flyers to print."
  }
]}
      faqs={[
  {
    "q": "Can I link a coupon QR to my checkout URL instead?",
    "a": "Yes! Switch to URL mode and paste your store link with ?discount=CODE appended."
  },
  {
    "q": "Can I generate 50 unique coupon QRs at once?",
    "a": "Yes, use the Bulk Generate tab on the homepage to batch-create up to 100 codes."
  },
  {
    "q": "Do Coupon QR codes work offline?",
    "a": "When encoded as coupon text, scanning displays the promo code and offer immediately without internet."
  },
  {
    "q": "Are Sale frames included for free?",
    "a": "Yes, all 45+ frames and 24 templates are free to use and export."
  }
]}
      relatedPages={[
  {
    "title": "Bulk QR Code Generator",
    "href": "/bulk-qr-code-generator",
    "desc": "Generate up to 100 unique coupon QR codes at once."
  },
  {
    "title": "Templates Gallery",
    "href": "/templates",
    "desc": "Browse Diwali, Flash Sale, and Retail templates."
  },
  {
    "title": "Best QR Colours That Still Scan",
    "href": "/blog/best-qr-code-colours-that-still-scan",
    "desc": "Keep festive colors crisp and scannable."
  }
]}
    />
  );
}
