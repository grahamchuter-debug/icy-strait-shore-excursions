import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/content/Hero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExcursionCTA } from "@/components/conversion/ConversionBlocks";
import { getExcursionsByPriority } from "@/lib/content/excursions";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Icy Strait Point Shore Excursions & Tours | All Categories",
  description:
    "Browse all Icy Strait Point shore excursions — whale watching, bear viewing, ZipRider, kayaking, fishing, cultural tours, and wildlife cruises for cruise passengers.",
};

export default function ExcursionsHubPage() {
  const excursions = getExcursionsByPriority();
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Excursions" },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: metadata.title as string,
            description: metadata.description as string,
            path: "/excursions",
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline="Icy Strait Point Shore Excursions — Every Tour for Cruise Passengers"
        subheadline="Whale watching, ZipRider, bear viewing, and more. Compare duration, fitness level, and return-to-ship confidence."
        imageAlt="Icy Strait Point excursion hub with cruise passengers boarding tour bus"
        cta={{ href: "/book", label: "Enquire / Book" }}
        secondaryCta={{ href: "/best-icy-strait-shore-excursions", label: "See Ranked List" }}
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {excursions.map((excursion) => (
          <Link
            key={excursion.slug}
            href={`/excursions/${excursion.slug}`}
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase text-teal-700">
                  {excursion.category}
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-900 group-hover:text-teal-800">
                  {excursion.title}
                </h2>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                {excursion.fitnessLevel}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {excursion.overview[0]}
            </p>
            <p className="mt-3 text-sm font-medium text-slate-700">
              {excursion.duration} · {excursion.priceRange}
            </p>
          </Link>
        ))}
      </div>
      <ExcursionCTA />
    </>
  );
}
