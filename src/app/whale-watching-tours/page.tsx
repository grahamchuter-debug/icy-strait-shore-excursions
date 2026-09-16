import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Whale Watching Tours — Icy Strait Point & Hoonah",
  description:
    "Whale watching shore excursions from Icy Strait Point near Hoonah — Point Adolphus waters, seasonal humpbacks, cruise-time suitability, and realistic sighting expectations.",
  path: "/whale-watching-tours/",
});

export default function Page() {
  const tours = getExperiencesByTheme("whale");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Whale Watching Tours at Icy Strait Point",
            description:
              "Whale watching shore excursions from Icy Strait Point near Hoonah — Point Adolphus waters, seasonal humpbacks, cruise-time suitability, and realistic sighting expectations.",
            path: "/whale-watching-tours/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Whale Watching Tours", href: "/whale-watching-tours/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Whale Watching Tours", href: "/whale-watching-tours/" }]} />
      </div>
      <ThemeShell
        title="Whale Watching Tours"
        description="Boat-based whale watching from Icy Strait Point toward productive summer waters near Point Adolphus."
        intro="Icy Strait is widely regarded as one of Southeast Alaska’s stronger summer humpback areas. Local whale cruises typically depart from the Icy Strait Point complex with naturalist commentary. Sightings depend on season, weather, and animal movement — never guaranteed."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Point Adolphus and nearby channels concentrate feeding activity in season. You may also see other marine mammals when present. Operators differ on vessel size, duration, and cancellation rules — enquire with your ship date rather than assuming a standard product.</p>
            <p>Cruise-time suitability is usually strong for dedicated whale trips of about 2–3 hours, provided seas cooperate and you protect return buffers — especially from Wilderness Landing.</p>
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
