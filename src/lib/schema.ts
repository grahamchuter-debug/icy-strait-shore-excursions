import { SITE, type Experience } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    email: SITE.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE.email,
      url: SITE.url,
    },
    areaServed: [
      { "@type": "Place", name: "Icy Strait Point" },
      { "@type": "City", name: "Hoonah", containedInPlace: { "@type": "State", name: "Alaska" } },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      email: SITE.email,
    },
  };
}

export function webPageSchema(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Editorial trip type — no Offer / InStock. */
export function touristTripSchema(exp: Experience) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: exp.title,
    description: exp.description,
    touristType: exp.bestFor.join(", "),
    url: `${SITE.url}/excursions/#${exp.slug}`,
  };
}

export function breadcrumbUrls(items: { name: string; href: string }[]) {
  return [
    { name: "Home", url: `${SITE.url}/` },
    ...items.map((i) => ({ name: i.name, url: canonicalUrl(i.href) })),
  ];
}
