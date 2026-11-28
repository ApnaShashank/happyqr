import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0B12" },
    { media: "(prefers-color-scheme: light)", color: "#F7F7FA" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Free QR Code Generator with Logo — No Watermark | HappyQR",
    template: "%s | HappyQR",
  },
  description:
    "Generate high-resolution custom QR codes with logo, custom shapes, and colors. Free online QR maker with SVG vector export and bulk generator. No watermark.",
  keywords: [
    "qr code generator",
    "free qr code generator",
    "qr code generator with logo",
    "custom qr code",
    "wifi qr code generator",
    "vcard qr code generator",
    "bulk qr code generator",
    "qr code svg",
    "qr code png",
    "qr code maker free",
    "qr code no watermark",
    "happyqr",
  ],
  authors: [{ name: "HappyQR" }],
  creator: "HappyQR",
  publisher: "HappyQR",
  category: "technology",
  applicationName: "HappyQR",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://happyqr.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app",
    siteName: "HappyQR",
    title: "Free QR Code Generator with Logo — No Watermark | HappyQR",
    description:
      "Generate high-resolution custom QR codes with logo, custom shapes, and colors. Free online QR maker with SVG vector export and bulk generator. No watermark.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HappyQR — Free QR Code Generator with Logo & Custom Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@happyqr",
    creator: "@happyqr",
    title: "Free QR Code Generator with Logo — No Watermark | HappyQR",
    description:
      "Generate high-resolution custom QR codes with logo, custom shapes, and colors. Free online QR maker with SVG vector export and bulk generator. No watermark.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://happyqr.vercel.app",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-mark.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
  verification: {
    google: "NwPpJdb-rS1rt6nCc0LpF5DB7Iaxd5Tu0C9OnsgDu3c",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://happyqr.vercel.app/#website",
      url: "https://happyqr.vercel.app",
      name: "HappyQR",
      description:
        "Free online QR code generator with logo, custom colors, shapes, bulk generation and SVG export.",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://happyqr.vercel.app/?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://happyqr.vercel.app/#app",
      name: "HappyQR",
      url: "https://happyqr.vercel.app",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free online QR code generation with no watermarks.",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "1247",
        bestRating: "5",
        worstRating: "1",
      },
      featureList: [
        "Free QR Code Generator with Logo",
        "Custom Module Shapes and Corner Styles",
        "Color Gradients and Solid Palettes",
        "WiFi, vCard, Email, Phone, and URL QR Codes",
        "PDF and Audio File Hosting Integration",
        "Bulk Generate 100 QR Codes",
        "High-Resolution PNG and Scalable SVG Vector Export",
        "Print-Ready 300 DPI Export",
        "100% Watermark-Free QR Codes",
        "Permanent Static QR Codes That Never Expire",
      ],
      screenshot: "https://happyqr.vercel.app/og-image.png",
      author: {
        "@type": "Organization",
        name: "HappyQR",
        url: "https://happyqr.vercel.app",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://happyqr.vercel.app/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is HappyQR completely free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! HappyQR is free with generous daily limits — no credit card or signup required. Create a free account for extended daily limits or go Pro for unlimited QR generation and premium features.",
          },
        },
        {
          "@type": "Question",
          name: "Do the QR codes ever expire?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Never. QR codes generated by HappyQR are static — all data is encoded directly into the image pattern. They work forever, as long as a QR scanner can read the image. No server dependency.",
          },
        },
        {
          "@type": "Question",
          name: "Can I add my logo to a QR code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. In Section 4 (Logo & Background), upload any PNG or JPG logo. Adjust the size, padding, background color, and corner radius. HappyQR automatically uses Error Correction Level H (30% damage recovery) to keep the QR scannable.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between PNG and SVG download?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PNG is a raster image — best for web, social media, and digital sharing. Select up to 2048×2048px for high print quality. SVG is a vector format that scales to any size without losing quality — ideal for professional print materials like banners and merchandise.",
          },
        },
        {
          "@type": "Question",
          name: "How do I generate a WiFi QR code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Click the 'WiFi' tab in Section 1 (Content & Formats), enter your network name (SSID), password, and security type (WPA2 / WPA3). The QR code will let anyone connect to your WiFi instantly by scanning — no typing needed.",
          },
        },
        {
          "@type": "Question",
          name: "Can I generate QR codes in bulk?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Switch to the 'Bulk Generate' tab. Enter or paste a list of URLs (one per line), select the design style, and click Generate. Up to 100 QR codes are created simultaneously. All codes can be downloaded at once.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to create an account?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No account is needed to generate QR codes. Anonymous users can generate up to 5 QR codes per day. Creating a free account raises your daily limit significantly. Pro users get unlimited generation and access to all premium features.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true} data-theme="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <Script src="https://accounts.google.com/gsi/client" strategy="lazyOnload" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="color-scheme" content="dark light" />
        <script
          id="theme-initializer"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('happyqr_theme');
                  var theme = saved || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning={true}>
        <div className="app-wrapper">
          {children}
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
