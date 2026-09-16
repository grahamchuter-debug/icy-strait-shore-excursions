import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Private Tours — Icy Strait Point & Hoonah",
  description:
    "Private shore tour options at Icy Strait Point for cruise passengers — flexible pacing for wildlife, Hoonah, and accessibility needs. Enquire for availability.",
  path: "/private-tours/",
});

export default function Page() {
  const tours = getExperiencesByTheme("private");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Private Tours at Icy Strait Point",
            description:
              "Private shore tour options at Icy Strait Point for cruise passengers — flexible pacing for wildlife, Hoonah, and accessibility needs. Enquire for availability.",
            path: "/private-tours/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Private Tours", href: "/private-tours/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Private Tours", href: "/private-tours/" }]} />
      </div>
      <ThemeShell
        title="Private Tours"
        description="Custom pacing for your party within your Icy Strait Point port window."
        intro="Private arrangements help when you need control over timing between pier, gondola, Hoonah, and wildlife sites. Availability depends on local operators and ship-day demand — enquire early with all-aboard details."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Email hello@icystraitshoreexcursion.com with ship name, date, pier if known, party size, and priorities. We do not offer live checkout or invent meeting points.</p>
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
