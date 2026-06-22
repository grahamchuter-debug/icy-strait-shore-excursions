import type { Metadata } from "next";
import { Hero } from "@/components/content/Hero";
import {
  ContentSection,
  FAQSection,
  InternalLinks,
  ProseParagraph,
} from "@/components/content/ContentBlocks";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CruisePassengerSnapshot,
  ExcursionCTA,
  ReturnToShipBlock,
} from "@/components/conversion/ConversionBlocks";
import { portGuide } from "@/lib/content/editorial";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: portGuide.metaTitle,
  description: portGuide.metaDescription,
  alternates: { canonical: "/icy-strait-cruise-port-guide" },
};

const relatedLinks = [
  {
    href: "/best-icy-strait-shore-excursions",
    title: "Best Shore Excursions",
    description: "Ranked list of the top tours for cruise passengers.",
  },
  {
    href: "/things-to-do-icy-strait-cruise-ship",
    title: "Things To Do",
    description: "Plan your full port day from the cruise ship.",
  },
  {
    href: "/icy-strait-whale-watching-guide",
    title: "Whale Watching Guide",
    description: "Seasons, species, and tour selection.",
  },
  {
    href: "/icy-strait-bear-viewing-guide",
    title: "Bear Viewing Guide",
    description: "Chichagof Island brown bears and best seasons.",
  },
  {
    href: "/cruise-ship-guide",
    title: "Cruise Ship Guide",
    description: "Ship-specific docking and timing advice.",
  },
  {
    href: "/is-icy-strait-worth-visiting",
    title: "Is It Worth Visiting?",
    description: "Honest assessment for cruise passengers.",
  },
];

export default function PortGuidePage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Port Guide" },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: portGuide.metaTitle,
            description: portGuide.metaDescription,
            path: "/icy-strait-cruise-port-guide",
          }),
          breadcrumbJsonLd(breadcrumbs),
          faqJsonLd(portGuide.faqs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline={portGuide.heroHeadline}
        subheadline={portGuide.heroSubheadline}
        imageAlt={portGuide.heroImageAlt}
        badge="Flagship Port Guide"
        cta={{ href: "/book", label: "Book Shore Excursions" }}
        secondaryCta={{ href: "/cruise-planner", label: "Plan Your Port Day" }}
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {portGuide.sections.map((section) => (
            <ContentSection key={section.heading} heading={section.heading}>
              {section.content.map((p) => (
                <ProseParagraph key={p.slice(0, 40)}>{p}</ProseParagraph>
              ))}
            </ContentSection>
          ))}
        </div>
        <div>
          <CruisePassengerSnapshot />
          <ReturnToShipBlock
            points={[
              "Most ships dock directly — 2-minute walk to excursion hub.",
              "Book whale watching and ZipRider before you sail.",
              "Morning excursions safest for early-departing ships.",
              "Independent operators guarantee return to ship.",
            ]}
          />
        </div>
      </div>
      <FAQSection faqs={portGuide.faqs} />
      <InternalLinks links={relatedLinks} />
      <ExcursionCTA excursionTitle="Whale Watching" priceRange="$180–$300 per person" />
    </>
  );
}
