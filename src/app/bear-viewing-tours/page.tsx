import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Bear Viewing Tours — Icy Strait Point & Chichagof Island",
  description:
    "Bear viewing shore excursions from Icy Strait Point — Spasski River Valley searches, Chichagof Island habitat, seasonality, and honest wildlife uncertainty for cruise passengers.",
  path: "/bear-viewing-tours/",
});

export default function Page() {
  const tours = getExperiencesByTheme("bear");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Bear Viewing Tours at Icy Strait Point",
            description:
              "Bear viewing shore excursions from Icy Strait Point — Spasski River Valley searches, Chichagof Island habitat, seasonality, and honest wildlife uncertainty for cruise passengers.",
            path: "/bear-viewing-tours/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Bear Viewing Tours", href: "/bear-viewing-tours/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Bear Viewing Tours", href: "/bear-viewing-tours/" }]} />
      </div>
      <ThemeShell
        title="Bear Viewing Tours"
        description="Guided searches for coastal brown bears on Chichagof Island, often via Spasski River Valley boardwalks and platforms."
        intro="Chichagof Island supports a dense coastal brown bear population. Guided land tours commonly travel through or past Hoonah into rainforest and muskeg habitat. Summer salmon seasons improve odds — they do not create guarantees."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Expect interpretive guidance, uneven boardwalks, and quiet waiting at viewing platforms. Transport time matters on shorter calls. Combine with whale watching only when your port window clearly supports a longer day.</p>
            <p>This guide will not claim “guaranteed bears.” If a seller promises certainty, treat it as a marketing claim — not ecology.</p>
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
