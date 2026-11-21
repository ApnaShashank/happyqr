import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "vCard QR Code Generator — Digital Business Card | HappyQR",
  description: "Generate free vCard contact QR codes for digital business cards. Allow clients to save your name, phone, email & company in one tap. No watermark.",
  alternates: {
    canonical: "https://happyqr.vercel.app/vcard-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/vcard-qr-code-generator",
    siteName: "HappyQR",
    title: "vCard QR Code Generator — Digital Business Card | HappyQR",
    description: "Generate free vCard contact QR codes for digital business cards. Allow clients to save your name, phone, email & company in one tap. No watermark.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "vCard QR Code Generator — Digital Business Card | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "vCard QR Code Generator — Digital Business Card | HappyQR",
    description: "Generate free vCard contact QR codes for digital business cards. Allow clients to save your name, phone, email & company in one tap. No watermark.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="vcard-qr-code-generator"
      badge="vCard QR Code Generator"
      h1="Free vCard QR Code Generator"
      h1Subtitle="Turn your contact details into a digital business card. Scanning saves your full contact profile directly to Apple Contacts or Google Contacts."
      initialContentType="vcard"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>vCard QR Code</strong> encodes an electronic virtual business card (VCF standard) into an instantly readable matrix. When scanned by a smartphone, the device automatically prompts to "Create New Contact" or "Add to Contacts", pre-filling name, phone numbers, email addresses, job title, company, and website URL.
      </p>
      <p style={{ marginBottom: "16px" }}>
        Traditional paper business cards often end up lost or discarded. A vCard QR code printed on physical cards, badges, presentation slides, or email signatures ensures frictionless contact capture with zero manual typing errors.
      </p>
      <p>
        HappyQR structures all contact data using the universal <code>vCard 3.0</code> standard, ensuring 100% cross-platform compatibility across iOS, Android, macOS, and Windows.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Fill Contact Fields",
    "desc": "Enter your first name, last name, mobile phone number, email address, organization/company, and official website URL."
  },
  {
    "step": "02",
    "title": "Add Your Company Logo",
    "desc": "Upload your brand avatar or company emblem in Section 4. Error Correction Level H ensures the QR remains scannable."
  },
  {
    "step": "03",
    "title": "Export for Print or Digital",
    "desc": "Download scalable vector SVG for commercial printing on matte business cards, or 2048px PNG for digital resumes."
  }
]}
      bestPractices={[
  {
    "title": "Keep Information Essential",
    "desc": "More text creates a denser QR pattern. Keep your vCard to primary phone, email, and website for maximum scanning speed."
  },
  {
    "title": "Minimum Print Size 1.25 x 1.25 inches",
    "desc": "Because vCards contain more data bytes than short URLs, print at no smaller than 32 x 32 mm (1.25 inches) for crisp camera readability."
  },
  {
    "title": "Use High Contrast",
    "desc": "Always ensure your QR modules contrast strongly against the card background. Dark violet or black on pure white gives optimal results."
  }
]}
      faqs={[
  {
    "q": "Does a vCard QR code work offline?",
    "a": "Yes! All contact information is embedded directly inside the code itself. The recipient does not need an active internet connection to save your contact card."
  },
  {
    "q": "Does scanning overwrite existing contacts?",
    "a": "No. The operating system prompts the user to either create a new contact or update an existing entry without overwriting other records."
  },
  {
    "q": "Can I add my profile picture to the QR code?",
    "a": "Yes. In Section 4 (Logo & Background), you can embed your personal photo or company logo right at the center of the QR design."
  },
  {
    "q": "Are there any limits on scans?",
    "a": "None. Because HappyQR creates static vCards with no redirect server, the code can be scanned an unlimited number of times forever."
  }
]}
      relatedPages={[
  {
    "title": "WiFi QR Code Generator",
    "href": "/wifi-qr-code-generator",
    "desc": "Share wireless network access with visitors and clients in one tap."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Link directly to your portfolio, LinkedIn profile, or booking page."
  },
  {
    "title": "QR Code Generator with Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Embed your custom brand logo with automatic error correction recovery."
  }
]}
    />
  );
}
