import type { MetadataRoute } from "next"
import { homeDescription, homeTitle } from "@/lib/seo"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: homeTitle.en,
    short_name: "Omar Yahya",
    description: homeDescription.en,
    start_url: "/",
    display: "browser",
    background_color: "#edf0f3",
    theme_color: "#3f5470",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
