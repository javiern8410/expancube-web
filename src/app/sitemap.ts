import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { useCases } from "@/features/use-cases/content";

// Bump when the page content changes.
const CONTENT_UPDATED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: "monthly" | "yearly",
  ) => ({
    url: `${site.url}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "monthly"),
    ...useCases.map((u) => page(`/soluciones/${u.slug}`, 0.8, "monthly")),
    ...["/aviso-legal", "/privacidad", "/cookies"].map((p) =>
      page(p, 0.3, "yearly"),
    ),
  ];
}
