import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Google Review QR Code Generator — 5-Star Standee | HappyQR",
  description: "Create a free Google Review QR code with a 5-star 'Review Us' frame. Turn happy customers into verified Google Maps reviews at checkout.",
  alternates: { canonical: "https://happyqr.io/google-review-qr-code-generator" },
  openGraph: {
    title: "Google Review QR Code Generator — 5-Star Standee | HappyQR",
    description: "Create a free Google Review QR code with a 5-star 'Review Us' frame. Turn happy customers into verified Google Maps reviews at checkout.",
    url: "https://happyqr.io/google-review-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Review QR Code Generator — 5-Star Standee | HappyQR",
    description: "Create a free Google Review QR code with a 5-star 'Review Us' frame. Turn happy customers into verified Google Maps reviews at checkout.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="google-review-qr-code-generator"
      badge="5-Star Customer Reviews"
      h1="Google Review QR Code Generator"
      h1Subtitle="Send happy customers straight to your Google review popup with a 5-star table standee frame."
      initialContentType="google-review"
      initialFrameStyle="review-us-stars"
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "A <strong>Google Review QR Code</strong> links directly to your Google Business Profile review form. Instead of asking customers to search your shop on Google Maps, one scan opens the 5-star rating box on their phone." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "HappyQR pairs this tool with a built-in <strong>5-Star 'REVIEW US' frame</strong> so you can print table tents, reception desk cards, or bill-folder stickers that immediately increase review conversion." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Paste Your Google Review Link",
    "desc": "Copy the 'Ask for reviews' short URL from your Google Business Profile."
  },
  {
    "step": "02",
    "title": "Customize Your 5-Star Frame",
    "desc": "Keep the default Review Us frame or edit the CTA text (e.g. 'RATE YOUR VISIT')."
  },
  {
    "step": "03",
    "title": "Print Table Standee",
    "desc": "Export as a crisp PDF or 2048px PNG for reception desks and checkout counters."
  }
]}
      bestPractices={[
  {
    "title": "Place at the Point of Delight",
    "desc": "Put the QR on dessert bills, salon mirrors, or clinic checkout desks when satisfaction is highest."
  },
  {
    "title": "Use the Official Short Review Link",
    "desc": "Grab the direct g.page/r/.../review URL from Google Business Profile so users skip extra taps."
  },
  {
    "title": "Print in PDF or SVG",
    "desc": "Vector exports ensure small table cards stay sharp and scan in under a second."
  },
  {
    "title": "Keep Quiet Zone Clean",
    "desc": "Leave white space around the QR inside your standee artwork for instant camera lock."
  }
]}
      faqs={[
  {
    "q": "Where do I find my Google Review link?",
    "a": "Search your business name on Google while logged into your Business Profile, click 'Ask for reviews', and copy the short link."
  },
  {
    "q": "Can I customize the 'REVIEW US' text?",
    "a": "Yes! Edit the CTA field in Section 5 to say anything up to 28 characters."
  },
  {
    "q": "Will this link ever expire?",
    "a": "As long as your Google Business Profile stays active, your static HappyQR code works forever."
  },
  {
    "q": "Can I add my brand logo in the center?",
    "a": "Yes, upload your logo in Section 4—Error Correction Level H keeps the code scannable."
  }
]}
      relatedPages={[
  {
    "title": "Restaurant Menu QR Generator",
    "href": "/menu-qr-code-generator",
    "desc": "Link diners to your digital menu with a café template."
  },
  {
    "title": "WhatsApp QR Code Generator",
    "href": "/whatsapp-qr-code-generator",
    "desc": "Collect private feedback directly on WhatsApp."
  },
  {
    "title": "Google Review QR Guide for Shops",
    "href": "/blog/google-review-qr-code-for-shops",
    "desc": "Step-by-step playbook to double your Google Maps reviews."
  }
]}
    />
  );
}
