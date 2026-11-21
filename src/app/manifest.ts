import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HappyQR — Free Custom QR Code Generator",
    short_name: "HappyQR",
    description: "Generate beautiful custom QR codes with logo, custom shapes, colors, WiFi, vCard, bulk generation, and SVG vector export.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B12",
    theme_color: "#8B5CF6",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-violet-tile.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
