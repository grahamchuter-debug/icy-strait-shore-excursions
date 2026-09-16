import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Wildlife Tours — Icy Strait Point, Hoonah & Chichagof Island",
  description:
    "Wildlife shore excursions from Icy Strait Point — whales, coastal brown bears, eagles, deer, and rainforest habitat for cruise passengers near Hoonah.",
  path: "/wildlife-tours/",
});

export default function Page() {
  const tours = getExperiencesByTheme("wildlife");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Wildlife Tours at Icy Strait Point",
            description:
              "Wildlife shore excursions from Icy Strait Point — whales, coastal brown bears, eagles, deer, and rainforest habitat for cruise passengers near Hoonah.",
            path: "/wildlife-tours/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Wildlife Tours", href: "/wildlife-tours/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Wildlife Tours", href: "/wildlife-tours/" }]} />
      </div>
      <ThemeShell
        title="Wildlife Tours"
        description="Regional wildlife context for cruise passengers — marine and terrestrial habitats around Icy Strait and Chichagof Island."
        intro="Beyond headline whales and bears, the area supports eagles, Sitka black-tailed deer, and rich intertidal and rainforest life. Choose tours that match your mobility and time — not a generic “Alaska wildlife” template copied from other ports."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Water and land combos are popular because habitats differ. Seas can cancel boat legs; rain rarely cancels respectful land searches. Keep a simpler backup plan.</p>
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
