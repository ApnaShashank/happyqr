import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "QR Code Generator with Logo — Custom Branding | HappyQR",
  description: "Embed your company logo inside a custom QR code for free. Automatic Level H error correction (30% damage recovery) ensures 100% scannability. Free SVG.",
  alternates: {
    canonical: "https://happyqr.vercel.app/qr-code-generator-with-logo",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/qr-code-generator-with-logo",
    siteName: "HappyQR",
    title: "QR Code Generator with Logo — Custom Branding | HappyQR",
    description: "Embed your company logo inside a custom QR code for free. Automatic Level H error correction (30% damage recovery) ensures 100% scannability. Free SVG.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QR Code Generator with Logo — Custom Branding | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Code Generator with Logo — Custom Branding | HappyQR",
    description: "Embed your company logo inside a custom QR code for free. Automatic Level H error correction (30% damage recovery) ensures 100% scannability. Free SVG.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="qr-code-generator-with-logo"
      badge="QR Code Generator With Logo"
      h1="Free QR Code Generator with Logo"
      h1Subtitle="Center your brand logo or company icon inside beautiful custom QR codes. Level H error correction ensures 100% scannability and scannable trust."
      initialContentType="url"
      initialOpenSection="logo"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>QR Code with Logo</strong> increases brand recognition and consumer trust. Research shows that branded QR codes with visible company emblems receive up to <strong>40% higher scan rates</strong> than generic, unbranded black-and-white pixel grids.
      </p>
      <p style={{ marginBottom: "16px" }}>
        When placing a logo over a QR code, maintaining scannability is critical. HappyQR automatically elevates your code to <strong>Error Correction Level H (High)</strong>, which allows up to <strong>30% of the QR matrix to be obscured</strong> by your logo while remaining 100% readable by camera scanners.
      </p>
      <p>
        Fine-tune logo size, padding space, background color, and corner curvature in real time. Download print-ready vector SVG files for crisp reproduction on merchandise, packaging, and marketing collateral.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Destination Content",
    "desc": "Input your website URL, WiFi credentials, contact details, or text message in Section 1."
  },
  {
    "step": "02",
    "title": "Upload Company Logo",
    "desc": "Open Section 4 (Logo & Background) and upload any PNG, JPG, or SVG logo. Adjust size, padding, and border radius."
  },
  {
    "step": "03",
    "title": "Export Vector SVG or PNG",
    "desc": "Download your branded design in scalable vector SVG for print or 2048px PNG for digital displays."
  }
]}
      bestPractices={[
  {
    "title": "Use High Error Correction (Level H)",
    "desc": "HappyQR sets Error Correction to Level H automatically when a logo is detected, ensuring camera scanners recover obscured data modules."
  },
  {
    "title": "Maintain Quiet Zone Around Logo",
    "desc": "Add a clean white or contrasting background padding behind your logo to separate it visually from the surrounding QR pattern modules."
  },
  {
    "title": "Keep Logo Scale Under 28%",
    "desc": "Keep your central logo width between 20% to 26% of the total QR width so it never covers the outer three finder-eye squares."
  }
]}
      faqs={[
  {
    "q": "Does adding a logo make the QR code harder to scan?",
    "a": "Not when Error Correction Level H is used! Level H incorporates 30% redundancy math, meaning the camera reconstructs the missing data effortlessly."
  },
  {
    "q": "What logo image formats can I upload?",
    "a": "We support PNG, JPG, SVG, and WebP. Transparent PNGs and SVGs produce the cleanest visual results."
  },
  {
    "q": "Can I change the logo background shape?",
    "a": "Yes. In Section 4, you can choose between square, rounded-square, or circular logo backing shapes with customizable padding."
  },
  {
    "q": "Is there any watermark placed over my logo?",
    "a": "Never. HappyQR is completely watermark-free. Your logo stands out cleanly without any third-party badges or advertising."
  }
]}
      relatedPages={[
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Customize module shapes and corner eyes for websites and landing pages."
  },
  {
    "title": "vCard QR Code Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Embed your company logo on digital business card QR codes."
  },
  {
    "title": "Bulk QR Code Generator",
    "href": "/bulk-qr-code-generator",
    "desc": "Generate up to 100 QR codes in parallel for merchandise campaigns."
  }
]}
    />
  );
}
