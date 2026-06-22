import type { EditorialPage } from "@/lib/types";
import { getExcursion } from "@/lib/content/excursions";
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
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";

export function EditorialPageTemplate({ page }: { page: EditorialPage }) {
  const path = `/${page.slug}`;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: page.title },
  ];
  const recommended = getExcursion(page.recommendedExcursion.slug);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: page.metaTitle,
            description: page.metaDescription,
            path,
          }),
          breadcrumbJsonLd(breadcrumbs),
          faqJsonLd(page.faqs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline={page.heroHeadline}
        subheadline={page.heroSubheadline}
        imageAlt={page.heroImageAlt}
        cta={{ href: "/book", label: "Book Shore Excursions" }}
        secondaryCta={{ href: "/excursions", label: "Browse All Excursions" }}
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {page.sections.map((section) => (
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
              "Book popular excursions before your cruise — whale watching and ZipRider sell out first.",
              "Morning tours are safest for ships departing before 5 PM.",
              "Independent operators at Icy Strait Point offer return-to-ship guarantees.",
              "Build a 45-minute buffer after your tour's scheduled end time.",
            ]}
          />
          {recommended && (
            <aside className="mt-6 rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-wide text-teal-800">
                Recommended Excursion
              </h2>
              <p className="mt-2 font-semibold text-slate-900">{recommended.title}</p>
              <p className="mt-1 text-sm text-slate-600">{page.recommendedExcursion.reason}</p>
              <a
                href={`/excursions/${recommended.slug}`}
                className="mt-3 inline-block text-sm font-semibold text-teal-700 hover:text-teal-600"
              >
                View excursion details →
              </a>
            </aside>
          )}
        </div>
      </div>
      <FAQSection faqs={page.faqs} />
      <InternalLinks links={page.relatedLinks} />
      {recommended && (
        <ExcursionCTA
          excursionTitle={recommended.shortTitle}
          priceRange={recommended.priceRange}
        />
      )}
    </>
  );
}
