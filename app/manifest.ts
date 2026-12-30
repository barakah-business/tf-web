import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TaqwaaForever",
    short_name: "TaqwaaForever",
    description: "Faith companion powered by AI for personalized daily guidance on WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#04120E",
    theme_color: "#04120E",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
