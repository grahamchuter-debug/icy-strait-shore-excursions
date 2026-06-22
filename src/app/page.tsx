import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/content/Hero";
import { InternalLinks } from "@/components/content/ContentBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExcursionCTA } from "@/components/conversion/ConversionBlocks";
import { getExcursionsByPriority } from "@/lib/content/excursions";
import { webPageJsonLd } from "@/lib/seo";
import { SITE, TOP_SEARCHES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Icy Strait Point Shore Excursions | Independent Cruise Passenger Guide",
  description:
    "The independent guide to Icy Strait Point shore excursions. Whale watching, ZipRider, bear viewing, and more — with return-to-ship confidence for Alaska cruise passengers.",
  alternates: { canonical: SITE.url },
};

export default function HomePage() {
  const topExcursions = getExcursionsByPriority().slice(0, 4);

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          title: metadata.title as string,
          description: metadata.description as string,
          path: "/",
        })}
      />
      <Hero
        headline="Icy Strait Point Shore Excursions — Book Smarter, Not Through the Cruise Line"
        subheadline="Independent guide to whale watching, ZipRider, bear viewing, and every shore excursion at Alaska's premier wildlife cruise port."
        imageAlt="Cruise ship at Icy Strait Point dock with humpback whale in foreground"
        badge="Alaska Cruise Port · Icy Strait Point"
        cta={{ href: "/book", label: "Enquire / Book Excursions" }}
        secondaryCta={{ href: "/best-icy-strait-shore-excursions", label: "Best Excursions Ranked" }}
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Top Icy Strait Shore Excursions for Cruise Passengers
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Ranked by sighting reliability, port-day fit, and what passengers search for
          before they sail.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {topExcursions.map((excursion) => (
            <Link
              key={excursion.slug}
              href={`/excursions/${excursion.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                {excursion.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-teal-800">
                {excursion.shortTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {excursion.duration} · {excursion.fitnessLevel} · {excursion.priceRange}
              </p>
            </Link>
          ))}
        </div>
        <Link
          href="/excursions"
          className="mt-4 inline-block text-sm font-semibold text-teal-700 hover:text-teal-600"
        >
          View all 8 excursions →
        </Link>
      </section>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900">Plan Your Port Day</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              href: "/icy-strait-cruise-port-guide",
              title: "Cruise Port Guide",
              desc: "Dock info, wildlife seasons, and passenger tips.",
            },
            {
              href: "/things-to-do-icy-strait-cruise-ship",
              title: "Things To Do",
              desc: "Full port day itineraries from your cruise ship.",
            },
            {
              href: "/cruise-planner",
              title: "Cruise Planner",
              desc: "Build your schedule around ship arrival and departure.",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl bg-slate-50 p-5 transition hover:bg-teal-50"
            >
              <h3 className="font-semibold text-teal-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <InternalLinks
        title="Popular Cruise Passenger Searches"
        links={TOP_SEARCHES.slice(0, 6).map((s) => ({
          href: s.primaryPage,
          title: s.query.replace(/\b\w/g, (c) => c.toUpperCase()),
          description: `${s.intent} — our guide for cruise passengers`,
        }))}
      />

      <ExcursionCTA />
    </>
  );
}
