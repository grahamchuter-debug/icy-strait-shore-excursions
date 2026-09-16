import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Family-Friendly Excursions — Icy Strait Point",
  description:
    "Family-friendly Icy Strait Point shore excursions — shorter wildlife searches, culture visits, and adventure activities with clear physical restrictions for cruise passengers.",
  path: "/family-friendly-excursions/",
});

export default function Page() {
  const tours = getExperiencesByTheme("family");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Family-Friendly Excursions at Icy Strait Point",
            description:
              "Family-friendly Icy Strait Point shore excursions — shorter wildlife searches, culture visits, and adventure activities with clear physical restrictions for cruise passengers.",
            path: "/family-friendly-excursions/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Family-Friendly Excursions", href: "/family-friendly-excursions/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Family-Friendly Excursions", href: "/family-friendly-excursions/" }]} />
      </div>
      <ThemeShell
        title="Family-Friendly Excursions"
        description="Port-day ideas that work for multi-generational cruise groups — with honest limits on adventure products."
        intro="Shorter land wildlife searches and Hoonah culture visits often suit families better than long rough-water combos. ZipRider and ocean rafts have weight, height, and health restrictions — check before promising teens a thrill ride."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Build buffer for gondolas and weather. Wildlife still will not perform on cue for children — set expectations kindly.</p>
          </div>
        }
      >
        <div className="grid md:grid-cols-2 gap-6">
          {tours.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </ThemeShell>
    </>
  );
}
