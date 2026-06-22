import type { Metadata } from "next";
import { Hero } from "@/components/content/Hero";
import { FAQSection, InternalLinks } from "@/components/content/ContentBlocks";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExcursionCTA } from "@/components/conversion/ConversionBlocks";
import { siteFaqs } from "@/lib/content/editorial";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Icy Strait Point Shore Excursions FAQ | Cruise Passenger Answers",
  description:
    "Frequently asked questions about Icy Strait Point shore excursions, booking, whale watching, ZipRider, return-to-ship guarantees, and port day planning.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "FAQ" },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: metadata.title as string,
            description: metadata.description as string,
            path: "/faq",
          }),
          breadcrumbJsonLd(breadcrumbs),
          faqJsonLd(siteFaqs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline="Icy Strait Point Shore Excursions — FAQ"
        subheadline="Answers to the questions cruise passengers ask most before booking excursions at Icy Strait Point."
        imageAlt="Cruise passengers reading excursion information at Icy Strait Point"
        cta={{ href: "/book", label: "Enquire / Book" }}
        secondaryCta={{ href: "/cruise-planner", label: "Cruise Planner" }}
      />
      <FAQSection faqs={siteFaqs} title="Common Questions" />
      <InternalLinks
        links={[
          {
            href: "/best-icy-strait-shore-excursions",
            title: "Best Excursions",
            description: "Ranked recommendations.",
          },
          {
            href: "/icy-strait-cruise-port-guide",
            title: "Port Guide",
            description: "Complete port reference.",
          },
          {
            href: "/excursions/whale-watching",
            title: "Whale Watching",
            description: "Most popular excursion.",
          },
        ]}
      />
      <ExcursionCTA />
    </>
  );
}
