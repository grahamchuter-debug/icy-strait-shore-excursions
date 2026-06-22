import type { Excursion } from "@/lib/types";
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
  BestForList,
  CruisePassengerSnapshot,
  ExcursionCTA,
  ReturnToShipBlock,
  SpecGrid,
  WhyChooseBlock,
} from "@/components/conversion/ConversionBlocks";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export function ExcursionPageTemplate({ excursion }: { excursion: Excursion }) {
  const path = `/excursions/${excursion.slug}`;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Excursions", href: "/excursions" },
    { name: excursion.shortTitle },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: excursion.metaTitle,
            description: excursion.metaDescription,
            path,
          }),
          breadcrumbJsonLd(breadcrumbs),
          faqJsonLd(excursion.faqs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline={excursion.heroHeadline}
        subheadline={excursion.heroSubheadline}
        imageAlt={excursion.heroImageAlt}
        badge={`${excursion.category} · ${excursion.duration}`}
        cta={{ href: "/book", label: "Enquire / Book This Excursion" }}
        secondaryCta={{ href: "/cruise-planner", label: "Plan Your Port Day" }}
      />
      <SpecGrid
        duration={excursion.duration}
        fitnessLevel={excursion.fitnessLevel}
        priceRange={excursion.priceRange}
        category={excursion.category}
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContentSection heading="Overview">
            {excursion.overview.map((p) => (
              <ProseParagraph key={p.slice(0, 40)}>{p}</ProseParagraph>
            ))}
          </ContentSection>
          <ContentSection heading="Cruise Passenger Suitability">
            <ul className="list-disc space-y-2 pl-5">
              {excursion.cruisePassengerSuitability.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ContentSection>
          <ContentSection heading="Wildlife Opportunities">
            <ul className="list-disc space-y-2 pl-5">
              {excursion.wildlifeOpportunities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ContentSection>
          <WhyChooseBlock points={excursion.whyChoose} />
          <BestForList items={excursion.bestFor} />
        </div>
        <div>
          <CruisePassengerSnapshot />
          <ReturnToShipBlock points={excursion.returnToShip} />
        </div>
      </div>
      <FAQSection faqs={excursion.faqs} />
      <InternalLinks links={excursion.relatedLinks} />
      <ExcursionCTA
        excursionTitle={excursion.shortTitle}
        priceRange={excursion.priceRange}
      />
    </>
  );
}
