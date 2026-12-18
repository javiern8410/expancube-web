import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Bump when the page content changes.
const CONTENT_UPDATED = "2026-12-18";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/aviso-legal", "/privacidad", "/cookies"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: path ? "yearly" : "monthly",
    priority: path ? 0.3 : 1,
  }));
}
