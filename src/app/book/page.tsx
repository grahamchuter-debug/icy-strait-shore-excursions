import type { Metadata } from "next";
import { Hero } from "@/components/content/Hero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getExcursionsByPriority } from "@/lib/content/excursions";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book Icy Strait Point Shore Excursions | Enquire Now",
  description:
    "Enquire about Icy Strait Point shore excursions. Whale watching, ZipRider, bear viewing, and more — return-to-ship guarantee for Alaska cruise passengers.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  const topExcursions = getExcursionsByPriority().slice(0, 5);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Book / Enquire" },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: metadata.title as string,
            description: metadata.description as string,
            path: "/book",
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        headline="Book Icy Strait Point Shore Excursions"
        subheadline="Enquire about whale watching, ZipRider, bear viewing, and more. Return-to-ship confidence for every cruise passenger."
        imageAlt="Cruise passengers booking Icy Strait Point shore excursions"
        badge="Independent Booking"
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Send an Enquiry</h2>
          <p className="mt-2 text-sm text-slate-600">
            Tell us your cruise ship, sailing date, and preferred excursions. We&apos;ll
            respond with availability and independent pricing.
          </p>
          <form className="mt-6 space-y-4" action={`mailto:${SITE.contactEmail}`} method="GET">
            <div>
              <label htmlFor="ship" className="block text-sm font-medium text-slate-700">
                Cruise ship & line
              </label>
              <input
                id="ship"
                name="subject"
                type="text"
                placeholder="e.g. Norwegian Bliss — July 15, 2026"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="excursion" className="block text-sm font-medium text-slate-700">
                Preferred excursion
              </label>
              <select
                id="excursion"
                name="body"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                defaultValue=""
              >
                <option value="" disabled>
                  Select an excursion
                </option>
                {topExcursions.map((e) => (
                  <option key={e.slug} value={`Interested in: ${e.title}`}>
                    {e.shortTitle}
                  </option>
                ))}
                <option value="Interested in: Multiple excursions">Multiple excursions</option>
              </select>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Your email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-teal-700 py-3 text-sm font-bold text-white hover:bg-teal-800"
            >
              Send Enquiry
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">Most Booked Excursions</h2>
          <ul className="mt-4 space-y-3">
            {topExcursions.map((excursion) => (
              <li key={excursion.slug}>
                <Link
                  href={`/excursions/${excursion.slug}`}
                  className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300"
                >
                  <span className="font-semibold text-slate-900">{excursion.shortTitle}</span>
                  <p className="mt-1 text-sm text-slate-600">
                    {excursion.duration} · {excursion.priceRange}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <aside className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm text-teal-900">
            <strong>Return-to-ship guarantee:</strong> All recommended operators guarantee
            return to your cruise ship before all-aboard. Confirm your ship&apos;s departure
            time when enquiring.
          </aside>
        </section>
      </div>
    </>
  );
}
