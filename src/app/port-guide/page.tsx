import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, breadcrumbUrls, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Icy Strait Point Cruise Port Guide",
  description:
    "Icy Strait Point cruise port guide for Hoonah, Alaska — Adventure and Wilderness landings, gondolas, Hoonah access, wildlife context, and shore excursion planning.",
  path: "/port-guide/",
});

export default function PortGuidePage() {
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Icy Strait Point Cruise Port Guide",
            description: "Cruise port geography, docks, gondolas, and Hoonah access for Icy Strait Point.",
            path: "/port-guide/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "Port Guide", href: "/port-guide/" }])),
        ]}
      />
      <section className="brand-panel text-mist-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl lg:text-4xl mb-3">Icy Strait Point Port Guide</h1>
          <p className="text-mist-200 max-w-2xl">
            Geography and access for cruise passengers — docks, gondolas, and the Hoonah relationship.
          </p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-forest-700 leading-relaxed">
        <Breadcrumbs items={[{ name: "Port Guide", href: "/port-guide/" }]} />

        <section>
          <h2 className="font-serif text-2xl text-forest-900 mb-3">Destination geography</h2>
          <p className="mb-3">
            Icy Strait Point sits on Chichagof Island in Southeast Alaska, along Icy Strait, with a published address
            at 108 Cannery Road, Hoonah. It is a cruise complex built around a historic salmon cannery — not a large
            city waterfront like Juneau or Ketchikan.
          </p>
          <p>
            The destination is owned and operated by Huna Totem Corporation. Hoonah is the adjacent community
            context: a living Tlingit village, not a synonym for the pier shops.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-forest-900 mb-3">Piers & getting ashore</h2>
          <p className="mb-3">
            Two floating docks serve modern calls: <strong>Ocean / Adventure Landing</strong> (closer to the historic
            cannery and Adventure Center hub) and <strong>Wilderness Landing</strong> (opened 2021, about a half-mile
            from the main hub, often used by larger ships).
          </p>
          <p className="mb-3">
            Most guests walk off the ship. Industry berth lists still include tender codes for some assignments, so
            verify your cruise line’s program rather than assuming every sailing docks.
          </p>
          <p>
            From Wilderness Landing, the free <strong>Transporter Gondola</strong> connects to the main port area.
            The <strong>SkyGlider</strong> is a separate paid mountain gondola — do not confuse the two.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-forest-900 mb-3">Hoonah access</h2>
          <p>
            Downtown Hoonah is nearby (commonly described as about 1–2 miles). Shuttles are the practical choice for
            many guests in rain or on short calls. Exact shuttle pricing and schedules change — confirm on the day
            rather than relying on blog figures.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-forest-900 mb-3">Return-to-ship considerations</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Budget gondola time if you start at Wilderness Landing.</li>
            <li>Wildlife and adventure tours can run long — protect all-aboard buffer.</li>
            <li>Weather on Icy Strait can slow boats and outdoor activities.</li>
            <li>You are responsible for return timing; this guide offers confidence language, not guarantees.</li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-4 pt-4">
          <Link href="/excursions/" className="px-5 py-2.5 rounded-md bg-forest-800 text-mist-100 text-sm font-semibold">
            Explore Excursions
          </Link>
          <Link
            href="/one-day-in-icy-strait-point/"
            className="px-5 py-2.5 rounded-md border-2 border-forest-800 text-forest-800 text-sm font-semibold"
          >
            One-Day Plans
          </Link>
          <a href={`mailto:${SITE.email}`} className="px-5 py-2.5 text-sm font-semibold text-forest-800 underline">
            Enquire
          </a>
        </div>
      </div>
    </>
  );
}
