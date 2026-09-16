import type { Metadata } from "next";
import { Breadcrumbs, ExperienceCard, ThemeShell } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { getExperiencesByTheme } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hoonah Tours & Culture from Icy Strait Point",
  description:
    "Hoonah tours for cruise passengers at Icy Strait Point — community context, Huna Tlingit heritage, and the distinction between the cruise complex and the village.",
  path: "/hoonah-tours/",
});

export default function Page() {
  const tours = getExperiencesByTheme("hoonah");
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Hoonah Tours from Icy Strait Point",
            description:
              "Hoonah tours for cruise passengers at Icy Strait Point — community context, Huna Tlingit heritage, and the distinction between the cruise complex and the village.",
            path: "/hoonah-tours/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Hoonah Tours", href: "/hoonah-tours/" }])),
          ...tours.map((exp) => touristTripSchema(exp)),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ name: "Hoonah Tours", href: "/hoonah-tours/" }]} />
      </div>
      <ThemeShell
        title="Hoonah Tours"
        description="Visit the living community of Hoonah — distinct from the Icy Strait Point cruise complex."
        intro="Hoonah is home to the Xunaa Káawu / Huna Tlingit community with deep ties to this land and to Glacier Bay ancestral territory. Icy Strait Point is Huna Totem Corporation’s cruise destination; Hoonah is the town and community life around it. Cultural tours should be framed as hospitality and heritage — not a generic “Alaska Native experience” label."
        extra={
          <div className="max-w-3xl mb-10 space-y-4 text-forest-700 leading-relaxed">
            <p>Use specific language where verified: Huna Totem ownership, Tlingit community of Hoonah, cannery history, and local guiding. Avoid reducing culture to a photo prop or checklist attraction.</p>
            <p>Plan shuttle time. Do not assume you can casually walk between Wilderness Landing and downtown Hoonah within a tight all-aboard window.</p>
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
