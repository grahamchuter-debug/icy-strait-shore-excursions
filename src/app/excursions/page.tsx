import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ExperienceDetail } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { EXPERIENCES } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Icy Strait Point Excursions & Tour Types",
  description:
    "Browse Icy Strait Point and Hoonah shore excursion types for cruise passengers — whale watching, bear search, wildlife, culture, adventure, and private options.",
  path: "/excursions/",
});

export default function ExcursionsPage() {
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Icy Strait Point Excursions",
            description: "Shore excursion types for cruise passengers at Icy Strait Point near Hoonah.",
            path: "/excursions/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Excursions", href: "/excursions/" }])),
          ...EXPERIENCES.map((e) => touristTripSchema(e)),
        ]}
      />
      <section className="bg-forest-900 text-mist-100 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl lg:text-4xl mb-4">Icy Strait Point Excursions</h1>
          <p className="text-mist-200 max-w-2xl leading-relaxed">
            Experience types for cruise passengers — compare focus, effort, and confidence guidance. Enquire for
            availability; this site does not sell live inventory or list invented prices.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ name: "Excursions", href: "/excursions/" }]} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
        <h2 className="font-serif text-2xl lg:text-3xl text-forest-900 mb-8">Full details</h2>
        {EXPERIENCES.map((exp) => (
          <ExperienceDetail key={exp.id} exp={exp} />
        ))}
      </div>
    </>
  );
}
