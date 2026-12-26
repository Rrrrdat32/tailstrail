import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Web app manifest: name, colours and icon for browsers and search engines. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name + " | Dog & Cat Gear for Walks, Road Trips & Cozy Naps",
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8EC",
    theme_color: "#114B1A",
    lang: "en",
    categories: ["shopping", "lifestyle", "pets"],
    icons: [{ src: "/images/tailstrail-logo.png", sizes: "any", type: "image/png" }],
  };
}
