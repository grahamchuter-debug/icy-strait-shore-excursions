import type { Metadata } from "next";
import Link from "next/link";
import { BrandHero, CTAGroup, ExperienceCard } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { EXPERIENCES, SITE, THEME_LINKS } from "@/data/site";
import { breadcrumbSchema, touristTripSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Icy Strait Point Shore Excursions for Cruise Passengers",
  description:
    "Icy Strait Point shore excursions near Hoonah, Alaska — whale watching, bear viewing, wildlife, and port-day planning for cruise passengers on Chichagof Island.",
  path: "/",
});

export default function HomePage() {
  const featured = EXPERIENCES.slice(0, 4);
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Icy Strait Point Shore Excursions for Cruise Passengers",
            description: SITE.description,
            path: "/",
          }),
          breadcrumbSchema([{ name: "Home", url: `${SITE.url}/` }]),
          ...featured.map((e) => touristTripSchema(e)),
        ]}
      />
      <BrandHero
        title="Icy Strait Point Shore Excursions"
        subtitle="Cruise destination on Chichagof Island — not a conventional Alaska city. Plan whales, bears, wildlife, and Hoonah community visits from the Indigenous-owned Icy Strait Point complex."
      >
        <CTAGroup />
      </BrandHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section className="max-w-3xl">
          <h2 className="font-serif text-2xl lg:text-3xl text-forest-900 mb-4">What is Icy Strait Point?</h2>
          <p className="text-forest-700 leading-relaxed mb-4">
            Icy Strait Point is a purpose-built cruise destination beside the historic Hoonah cannery site, owned and
            operated by <strong>Huna Totem Corporation</strong> — an Alaska Native village corporation for
            shareholders with ties to Hoonah and the Glacier Bay area. Ships dock at Ocean/Adventure Landing or
            Wilderness Landing; most calls are walk-off docks rather than tenders.
          </p>
          <p className="text-forest-700 leading-relaxed">
            <strong>Hoonah</strong> is the nearby living Tlingit community (often cited as Alaska’s largest Tlingit
            village), about a short shuttle or roughly 1–2 miles away. Excursions may stay on the Icy Strait Point
            complex, visit Hoonah, or head into Chichagof Island wilderness — three related but distinct contexts.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl lg:text-3xl text-forest-900 mb-2">Main excursion types</h2>
          <p className="text-forest-700 mb-8 max-w-2xl">
            Editorial guidance only — enquire for availability. No invented prices or live checkout.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white border border-mist-300 rounded-xl p-6">
            <h3 className="font-serif text-xl text-forest-900 mb-3">First-time cruise passengers</h3>
            <p className="text-sm text-forest-700 leading-relaxed">
              Check whether you dock at Adventure Landing (closer to the cannery hub) or Wilderness Landing (use the
              free Transporter Gondola). Pick one primary focus, then protect return-to-ship time.
            </p>
          </div>
          <div className="bg-white border border-mist-300 rounded-xl p-6">
            <h3 className="font-serif text-xl text-forest-900 mb-3">Wildlife & families</h3>
            <p className="text-sm text-forest-700 leading-relaxed">
              Whale boats and Spasski-area bear searches are signature patterns. Sightings are never guaranteed.
              Family-friendly options favor shorter land tours and clear activity restrictions on ziplines/rafts.
            </p>
          </div>
          <div className="bg-white border border-mist-300 rounded-xl p-6">
            <h3 className="font-serif text-xl text-forest-900 mb-3">Private touring</h3>
            <p className="text-sm text-forest-700 leading-relaxed">
              Private pacing helps when you need flexible timing between pier, Hoonah, and wildlife sites. Email
              hello@icystraitshoreexcursion.com with your ship window — we do not imply instant confirmation.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-forest-900 mb-4">Browse by theme</h2>
          <div className="flex flex-wrap gap-3">
            {THEME_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm bg-mist-200 hover:bg-glacier-200 text-forest-800 px-4 py-2 rounded-md transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
