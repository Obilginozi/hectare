import type { MetadataRoute } from "next";
import { withBase } from "@/lib/paths";
import { defaultDescription } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hectare AŞ",
    short_name: "Hectare",
    description: defaultDescription,
    start_url: withBase("/"),
    display: "browser",
    background_color: "#141618",
    theme_color: "#141618",
    lang: "tr",
    icons: [
      { src: withBase("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBase("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
