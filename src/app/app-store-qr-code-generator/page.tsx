import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "App Store QR Code Generator — Play Store & iOS | HappyQR",
  description: "Create a free App Store or Google Play QR code for app downloads. Add your app icon as a center logo and print on packaging or posters.",
  alternates: { canonical: "https://happyqr.io/app-store-qr-code-generator" },
  openGraph: {
    title: "App Store QR Code Generator — Play Store & iOS | HappyQR",
    description: "Create a free App Store or Google Play QR code for app downloads. Add your app icon as a center logo and print on packaging or posters.",
    url: "https://happyqr.io/app-store-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "App Store QR Code Generator — Play Store & iOS | HappyQR",
    description: "Create a free App Store or Google Play QR code for app downloads. Add your app icon as a center logo and print on packaging or posters.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="app-store-qr-code-generator"
      badge="Mobile App Downloads"
      h1="App Store & Play Store QR Generator"
      h1Subtitle="Drive instant app installs from packaging, flyers, and desktop screens to Google Play or Apple App Store."
      initialContentType="app-store"
      
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "An <strong>App Store QR Code</strong> bridges desktop visitors, product packaging, and retail displays straight to your mobile app listing on Google Play Store or Apple App Store." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Instead of forcing users to search your app name and risk downloading a lookalike, a direct store QR code takes them straight to the official install page." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Select Store & Paste URL",
    "desc": "Choose Google Play Store or Apple App Store and paste your official app listing URL."
  },
  {
    "step": "02",
    "title": "Embed Your App Icon",
    "desc": "Upload your app icon in Section 4 so users recognize your brand immediately."
  },
  {
    "step": "03",
    "title": "Add 'GET THE APP' Frame",
    "desc": "Set your CTA text and export PNG, SVG, or PDF."
  }
]}
      bestPractices={[
  {
    "title": "Separate Android & iOS QR Codes on Print",
    "desc": "Static QR codes point to one URL per code. Place both store QRs side-by-side or link to a smart landing page on your site."
  },
  {
    "title": "Use Your App Icon as Center Logo",
    "desc": "Branded app icons dramatically increase scan trust on product boxes."
  },
  {
    "title": "Keep URL Clean",
    "desc": "Strip extra tracking parameters if your print space is tiny so the QR grid stays sparse and fast."
  },
  {
    "title": "Verify Store Region Availability",
    "desc": "Ensure your app link resolves publicly without region blocks."
  }
]}
      faqs={[
  {
    "q": "Can one static QR detect iPhone vs Android automatically?",
    "a": "Static QR codes encode a single URL. To auto-route by device, link the QR to a lightweight redirect page on your website, or print two labeled QR codes side by side."
  },
  {
    "q": "Can I export at 4096px for large banners?",
    "a": "Yes! HappyQR supports PNG exports up to 4096px plus infinite-scale SVG and PDF."
  },
  {
    "q": "Is Error Correction Level H enabled with my app logo?",
    "a": "Yes, HappyQR enforces Level H automatically whenever a logo is uploaded."
  },
  {
    "q": "Does it cost anything?",
    "a": "No, generating static App Store QR codes is completely free."
  }
]}
      relatedPages={[
  {
    "title": "QR Generator With Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Customize logo size, padding, and corner radius."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Link to your app landing page or smart redirect."
  },
  {
    "title": "Best QR Colours That Still Scan",
    "href": "/blog/best-qr-code-colours-that-still-scan",
    "desc": "Color & contrast rules for branded QR codes."
  }
]}
    />
  );
}
