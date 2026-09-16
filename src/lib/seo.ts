import type { Metadata } from "next";
import { SITE } from "@/data/site";

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE.url}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${SITE.url}${withSlash}`;
}

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = canonicalUrl(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: SITE.name,
      type: "website",
      locale: "en_US",
    },
  };
}
