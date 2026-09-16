import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

const routes = [
  "",
  "excursions",
  "port-guide",
  "one-day-in-icy-strait-point",
  "whale-watching-tours",
  "bear-viewing-tours",
  "wildlife-tours",
  "hoonah-tours",
  "private-tours",
  "family-friendly-excursions",
  "faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: route ? `${SITE.url}/${route}/` : `${SITE.url}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "excursions" ? 0.9 : 0.8,
  }));
}
