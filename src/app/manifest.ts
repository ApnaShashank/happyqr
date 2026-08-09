import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HappyQR - Free Premium AI QR Code Generator",
    short_name: "HappyQR",
    description: "Generate beautiful custom QR codes with AI backgrounds, gradients, custom borders, and frames for free.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0c",
    theme_color: "#8b5cf6",
    icons: [
      {
        src: "https://ik.imagekit.io/DEMOPROJECT/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
