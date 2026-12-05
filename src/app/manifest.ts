import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: site.name, description: site.description, start_url: "/", display: "standalone", background_color: "#FBF7F2", theme_color: "#FBF7F2", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
