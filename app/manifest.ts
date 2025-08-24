import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luxe Beauty Salon - Premium Beauty Services",
    short_name: "Luxe Beauty",
    description:
      "Experience luxury beauty treatments at our premium salon. Book appointments and manage your beauty journey.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#8B5CF6",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["beauty", "health", "lifestyle"],
    lang: "en",
    dir: "ltr",
  }
}
