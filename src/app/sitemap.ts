import type { MetadataRoute } from "next";
import { excursions } from "@/lib/content/excursions";
import { editorialPages } from "@/lib/content/editorial";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/excursions",
    "/icy-strait-cruise-port-guide",
    "/cruise-ship-guide",
    "/faq",
    "/cruise-planner",
    "/book",
  ];

  const now = new Date();

  return [
    ...staticPages.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...excursions.map((e) => ({
      url: `${SITE.url}/excursions/${e.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...editorialPages.map((p) => ({
      url: `${SITE.url}/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
