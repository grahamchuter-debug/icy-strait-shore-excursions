import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, breadcrumbUrls, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "One Day at Icy Strait Point — Cruise Port Plans",
  description:
    "Sample one-day plans for Icy Strait Point cruise calls — short, standard, and long port windows covering whales, bears, Hoonah, and on-site adventure.",
  path: "/one-day-in-icy-strait-point/",
});

const plans = [
  {
    title: "Short call (about 5–6 hours ashore)",
    items: [
      "Confirm pier: Adventure vs Wilderness (+ gondola if needed)",
      "Choose ONE: whale cruise OR Spasski-style bear search OR ZipRider/adventure",
      "Keep 60+ minutes buffer before all-aboard",
      "Skip downtown Hoonah unless shuttle timing is certain",
    ],
  },
  {
    title: "Standard call (about 7–9 hours)",
    items: [
      "Morning: whale watching toward Point Adolphus waters",
      "Afternoon: shorter land wildlife/bear search or Hoonah culture visit",
      "Or reverse order if seas look rough in the morning",
      "Leave shopping/cannery time for the final hour near the hub",
    ],
  },
  {
    title: "Long call (10+ hours)",
    items: [
      "Combo whale + wildlife/bear search if offered for your ship day",
      "Add Hoonah community time with respectful pacing",
      "Optional SkyGlider or ZipRider only after wildlife priorities",
      "Still protect weather and wildlife uncertainty — have a simpler backup",
    ],
  },
];

export default function OneDayPage() {
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "One Day at Icy Strait Point",
            description: "Sample cruise port-day plans for Icy Strait Point and Hoonah.",
            path: "/one-day-in-icy-strait-point/",
          }),
          breadcrumbSchema(
            breadcrumbUrls([{ name: "One Day Plan", href: "/one-day-in-icy-strait-point/" }]),
          ),
        ]}
      />
      <section className="bg-forest-900 text-mist-100 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl lg:text-4xl mb-4">One Day at Icy Strait Point</h1>
          <p className="text-mist-200 max-w-2xl">
            Sample planning patterns — not a ship calendar. Match length to your actual all-aboard time.
          </p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ name: "One Day Plan", href: "/one-day-in-icy-strait-point/" }]} />
        <p className="text-forest-700 leading-relaxed mb-10">
          These outlines are editorial. We do not publish cruise-call schedules or invent ship lists. Always confirm
          pier assignment, gondola needs, and tour meeting points with your cruise line and operator.
        </p>
        <div className="space-y-8">
          {plans.map((plan) => (
            <section key={plan.title} className="bg-white border border-mist-300 rounded-xl p-6">
              <h2 className="font-serif text-xl text-forest-900 mb-4">{plan.title}</h2>
              <ul className="space-y-2 text-forest-700 text-sm">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-glacier-400">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/excursions/" className="px-5 py-2.5 rounded-md bg-forest-800 text-mist-100 text-sm font-semibold">
            Compare Excursions
          </Link>
          <Link href="/port-guide/" className="px-5 py-2.5 rounded-md border-2 border-forest-800 text-sm font-semibold">
            Port Guide
          </Link>
        </div>
      </div>
    </>
  );
}
