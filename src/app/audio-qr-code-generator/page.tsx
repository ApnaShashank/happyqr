import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Audio QR Code Generator — Play Songs & Podcasts | HappyQR",
  description: "Upload MP3, WAV or audio files to create streaming audio QR codes. Great for museum audio guides, podcasts & musicians. Free SVG & PNG download.",
  alternates: {
    canonical: "https://happyqr.vercel.app/audio-qr-code-generator",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/audio-qr-code-generator",
    siteName: "HappyQR",
    title: "Audio QR Code Generator — Play Songs & Podcasts | HappyQR",
    description: "Upload MP3, WAV or audio files to create streaming audio QR codes. Great for museum audio guides, podcasts & musicians. Free SVG & PNG download.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Audio QR Code Generator — Play Songs & Podcasts | HappyQR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio QR Code Generator — Play Songs & Podcasts | HappyQR",
    description: "Upload MP3, WAV or audio files to create streaming audio QR codes. Great for museum audio guides, podcasts & musicians. Free SVG & PNG download.",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="audio-qr-code-generator"
      badge="Audio & Music QR Generator"
      h1="Free Audio & Music QR Code Generator"
      h1Subtitle="Upload sound clips, voice notes, museum audio guides, and music tracks to create instant playback QR codes for mobile listeners."
      initialContentType="audio"
      initialOpenSection="content"
      isBulk={false}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }}>
        An <strong>Audio QR Code</strong> enables listeners to stream music tracks, spoken museum tour guides, language learning pronunciations, real estate audio walkthroughs, and personal voice notes with a simple camera scan.
      </p>
      <p style={{ marginBottom: "16px" }}>
        HappyQR allows you to upload standard audio recordings (MP3, WAV, AAC). We host your audio file securely in the cloud and generate an interactive QR code that launches a clean, mobile-optimized audio player directly in the browser.
      </p>
      <p>
        No need for visitors to download proprietary museum guide apps or search complex URLs. A quick scan immediately begins audio playback on their personal headphones.
      </p>
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Upload Audio Track",
    "desc": "Choose your MP3 or audio recording. HappyQR automatically uploads and hosts your track online."
  },
  {
    "step": "02",
    "title": "Style With Music Frames",
    "desc": "Choose a stylish headphones or soundwave frame from Section 5 and match your event visual theme."
  },
  {
    "step": "03",
    "title": "Export for Print Signs",
    "desc": "Download scalable vector SVG for exhibit signage and gallery wall placards, or 300 DPI PNG."
  }
]}
      bestPractices={[
  {
    "title": "Use High-Quality MP3 Compression",
    "desc": "Encode audio files at 128kbps or 192kbps MP3 to achieve crystal-clear voice clarity while minimizing mobile loading times."
  },
  {
    "title": "Display Headphone Friendly Signs",
    "desc": "Include a small headphone icon or \"Scan to Listen\" notice on museum displays to prompt visitors to plug in earphones."
  },
  {
    "title": "Place at Eye Level",
    "desc": "Mount gallery plaques between 4.5 to 5 feet high so visitors can scan comfortably without bending down in crowded rooms."
  }
]}
      faqs={[
  {
    "q": "Do listeners need a special music app to play the audio?",
    "a": "No. The audio plays directly in their smartphone browser (Safari or Chrome) with standard play, pause, and volume controls."
  },
  {
    "q": "Can I use this for museum and art gallery tours?",
    "a": "Yes! Audio QR codes are the industry standard for modern self-guided museum tours, historic monuments, and botanical gardens."
  },
  {
    "q": "What audio file formats are supported?",
    "a": "We support MP3, WAV, M4A, and AAC audio files."
  },
  {
    "q": "Can musicians use this to promote new singles?",
    "a": "Absolutely. Print audio QR codes on concert posters, band stickers, and album liner notes for instant mobile track previews."
  }
]}
      relatedPages={[
  {
    "title": "PDF QR Code Generator",
    "href": "/pdf-qr-code-generator",
    "desc": "Share exhibition brochures and artist catalogs alongside audio guides."
  },
  {
    "title": "URL QR Code Generator",
    "href": "/url-qr-code-generator",
    "desc": "Link directly to your Spotify artist profile, Apple Music, or SoundCloud."
  },
  {
    "title": "QR Code Generator with Logo",
    "href": "/qr-code-generator-with-logo",
    "desc": "Embed your band or museum logo inside the central quiet zone."
  }
]}
    />
  );
}
