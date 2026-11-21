import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "WiFi QR Code Generator — Free & No Watermark | HappyQR",
  description: "Create free WiFi QR codes to connect guests instantly without typing complex passwords. Supports WPA, WPA2, WPA3 & WEP security. Download vector SVG or HD PNG.",
  alternates: {
    canonical: "https://happyqr.vercel.app/wifi-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/wifi-qr-code-generator",
    siteName: "HappyQR",
    title: "WiFi QR Code Generator — Free & No Watermark | HappyQR",
    description: "Create free WiFi QR codes to connect guests instantly without typing complex passwords. Supports WPA, WPA2, WPA3 & WEP security. Download vector SVG or HD PNG.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WiFi QR Code Generator — Free & No Watermark | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WiFi QR Code Generator — Free & No Watermark | HappyQR",
    description: "Create free WiFi QR codes to connect guests instantly without typing complex passwords. Supports WPA, WPA2, WPA3 & WEP security. Download vector SVG or HD PNG.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="wifi-qr-code-generator"
      badge="WiFi QR Code Generator"
      h1="Free WiFi QR Code Generator"
      h1Subtitle="Create high-contrast WiFi QR codes for homes, cafes, and offices. Guests scan to connect instantly without typing passwords."
      initialContentType="wifi"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        A <strong>WiFi QR Code</strong> allows smartphones, tablets, and laptops to connect directly to a wireless network by scanning a printed or digital code with their device camera. There is no need to manually enter lengthy network identifiers (SSID) or cumbersome alphanumeric passwords.
      </p>
      <p style={{ marginBottom: "16px" }}>
        HappyQR automatically structures your network credentials using the universal <code>WIFI:T:WPA;S:MyNetwork;P:MyPassword;;</code> protocol standard. This protocol is natively supported by iOS (iPhone & iPad) and Android without requiring third-party scanning applications.
      </p>
      <p>
        Because all connection information is encoded statically into the physical QR matrix, your WiFi credentials are never uploaded or stored on an external server. The QR code never expires as long as your network SSID and password remain unchanged.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Network Details",
    "desc": "Input your exact WiFi network name (SSID), select your encryption security standard (WPA/WPA2/WPA3 or WEP), and type your network password."
  },
  {
    "step": "02",
    "title": "Customize Frame & Label",
    "desc": "Add a helpful label like \"Scan for Free WiFi\" or choose a banner frame in Section 5 so guests instantly recognize how to connect."
  },
  {
    "step": "03",
    "title": "Download Vector SVG or PNG",
    "desc": "Export a crystal-clear vector SVG for table tents and counter signs, or an HD PNG (up to 2048px) for digital displays."
  }
]}
      bestPractices={[
  {
    "title": "Ensure High Quiet-Zone Contrast",
    "desc": "Always print your WiFi QR code on a solid white background with dark modules. Inverted colors or low contrast slow down camera autofocus."
  },
  {
    "title": "Check SSID Exact Casing",
    "desc": "WiFi network names are case-sensitive. Verify spaces and capitalization to ensure seamless one-tap connection."
  },
  {
    "title": "Display at Convenient Height",
    "desc": "Position your QR sign between 3 to 5 feet (0.9 to 1.5m) from the floor on reception counters or dining tables for effortless guest scanning."
  }
]}
      faqs={[
  {
    "q": "Do guests need a special app to scan the WiFi QR code?",
    "a": "No. Modern iPhone and Android cameras recognize WiFi QR codes natively. Scanning automatically prompts the user with \"Join [Network Name]?\" with a single tap."
  },
  {
    "q": "Is my WiFi password stored on your server?",
    "a": "No. HappyQR encodes all WiFi data directly into the client-side SVG/PNG image. We do not store or transmit your network credentials to any backend database."
  },
  {
    "q": "What happens if I change my WiFi password later?",
    "a": "Because static QR codes encode data permanently, changing your router password means you will need to generate a new QR code with the updated credentials."
  },
  {
    "q": "Can I generate a WiFi QR code for hidden networks?",
    "a": "Yes. You can encode hidden SSIDs. The device will search for and connect to the specified network even if broadcasting is disabled."
  }
]}
      relatedPages={[
  {
    "title": "vCard QR Code Generator",
    "href": "/vcard-qr-code-generator",
    "desc": "Share contact information, phone numbers, and business details with one scan."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Direct visitors to your website, landing page, or online restaurant menu."
  },
  {
    "title": "Bulk QR Code Generator",
    "href": "/bulk-qr-code-generator",
    "desc": "Generate up to 100 QR codes simultaneously for multi-location campaigns."
  }
]}
    />
  );
}
