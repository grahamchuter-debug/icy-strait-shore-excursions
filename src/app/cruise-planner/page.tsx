"use client";

import { useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/content/Hero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ExcursionCTA } from "@/components/conversion/ConversionBlocks";
import { excursions } from "@/lib/content/excursions";

const PORT_TIMES = [
  { label: "6 hours", hours: 6 },
  { label: "7 hours", hours: 7 },
  { label: "8 hours", hours: 8 },
  { label: "9+ hours", hours: 9 },
];

const EXCURSION_DURATIONS: Record<string, number> = {
  "whale-watching": 3.5,
  "bear-viewing": 4,
  ziprider: 2,
  "wilderness-tours": 3,
  "native-cultural-experiences": 3,
  fishing: 4.5,
  kayaking: 3,
  "wildlife-cruises": 4,
};

export default function CruisePlannerPage() {
  const [portHours, setPortHours] = useState(8);
  const [selected, setSelected] = useState<string[]>(["whale-watching"]);

  const toggle = (slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const totalHours = selected.reduce(
    (sum, slug) => sum + (EXCURSION_DURATIONS[slug] ?? 3),
    0,
  );
  const bufferHours = 1;
  const fits = totalHours + bufferHours <= portHours;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Cruise Planner" },
        ]}
      />
      <Hero
        headline="Icy Strait Point Cruise Planner"
        subheadline="Select your port time and excursions to see if your day fits — with return-to-ship buffer built in."
        imageAlt="Cruise passenger planning Icy Strait Point port day on a map"
        cta={{ href: "/book", label: "Book Selected Excursions" }}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">1. How long is your port day?</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {PORT_TIMES.map((time) => (
              <button
                key={time.hours}
                type="button"
                onClick={() => setPortHours(time.hours)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  portHours === time.hours
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {time.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">2. Schedule check</h2>
          <p className="mt-2 text-sm text-slate-600">
            Excursion time: <strong>{totalHours.toFixed(1)} hrs</strong> +{" "}
            <strong>{bufferHours} hr</strong> return buffer ={" "}
            <strong>{(totalHours + bufferHours).toFixed(1)} hrs</strong> of{" "}
            {portHours} available
          </p>
          <p
            className={`mt-3 rounded-lg p-3 text-sm font-medium ${
              fits
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            {fits
              ? "✓ Your selections fit with a safe return-to-ship buffer."
              : "✗ Too many excursions — remove one or choose shorter activities."}
          </p>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">3. Select excursions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {excursions.map((excursion) => {
            const isSelected = selected.includes(excursion.slug);
            return (
              <button
                key={excursion.slug}
                type="button"
                onClick={() => toggle(excursion.slug)}
                className={`rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-teal-500 bg-teal-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    {excursion.shortTitle}
                  </span>
                  <span className="text-xs text-slate-500">
                    ~{EXCURSION_DURATIONS[excursion.slug]} hrs
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{excursion.duration}</p>
              </button>
            );
          })}
        </div>
      </section>

      {selected.length > 0 && (
        <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="font-bold text-slate-900">Suggested order</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
            {selected.includes("ziprider") && (
              <li>ZipRider first thing in the morning (shortest queue, frees your afternoon)</li>
            )}
            {selected
              .filter((s) => s !== "ziprider")
              .map((slug) => {
                const ex = excursions.find((e) => e.slug === slug);
                return (
                  <li key={slug}>
                    {ex?.shortTitle} —{" "}
                    <Link href={`/excursions/${slug}`} className="text-teal-700 hover:underline">
                      view details
                    </Link>
                  </li>
                );
              })}
            <li>Allow 1 hour for lunch at the cannery and browsing shops</li>
            <li>Return to ship 45 minutes before all-aboard</li>
          </ol>
        </section>
      )}

      <ExcursionCTA />
    </>
  );
}
