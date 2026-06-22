import Link from "next/link";
import { SITE } from "@/lib/site";

export function CruisePassengerSnapshot() {
  return (
    <aside className="rounded-xl border border-teal-200 bg-teal-50 p-5">
      <h2 className="text-sm font-bold uppercase tracking-wide text-teal-900">
        Cruise Passenger Snapshot
      </h2>
      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-teal-800">Port</dt>
          <dd className="text-slate-700">Icy Strait Point, Hoonah, Alaska</dd>
        </div>
        <div>
          <dt className="font-medium text-teal-800">Dock</dt>
          <dd className="text-slate-700">Direct pier (most ships) · 2 min to hub</dd>
        </div>
        <div>
          <dt className="font-medium text-teal-800">Typical port time</dt>
          <dd className="text-slate-700">6–8 hours</dd>
        </div>
        <div>
          <dt className="font-medium text-teal-800">Cruise season</dt>
          <dd className="text-slate-700">May – September</dd>
        </div>
        <div>
          <dt className="font-medium text-teal-800">Ship capacity</dt>
          <dd className="text-slate-700">1–2 ships per day (low congestion)</dd>
        </div>
        <div>
          <dt className="font-medium text-teal-800">Time zone</dt>
          <dd className="text-slate-700">Alaska Time (confirm ship time)</dd>
        </div>
      </dl>
    </aside>
  );
}

export function ReturnToShipBlock({ points }: { points: string[] }) {
  return (
    <aside className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
      <h2 className="flex items-center gap-2 text-lg font-bold text-amber-900">
        <span aria-hidden>⏱</span> Return-to-Ship Confidence
      </h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-950">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-1 shrink-0 text-amber-600">✓</span>
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-amber-800">
        Always confirm your ship&apos;s all-aboard time when booking. Reputable operators
        guarantee return before departure.
      </p>
    </aside>
  );
}

export function WhyChooseBlock({ points, title }: { points: string[]; title?: string }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-slate-900">
        {title ?? "Why Cruise Passengers Choose This Excursion"}
      </h2>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="flex gap-3 rounded-lg border border-slate-100 bg-white p-4 text-slate-700 shadow-sm"
          >
            <span className="shrink-0 font-bold text-teal-600">→</span>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExcursionCTA({
  excursionTitle,
  priceRange,
}: {
  excursionTitle?: string;
  priceRange?: string;
}) {
  return (
    <aside className="mt-10 rounded-2xl bg-gradient-to-r from-teal-700 to-teal-900 p-6 text-white shadow-lg sm:p-8">
      <h2 className="text-xl font-bold">
        {excursionTitle
          ? `Book ${excursionTitle}`
          : "Ready to Book Your Icy Strait Excursion?"}
      </h2>
      <p className="mt-2 max-w-xl text-teal-100">
        Get return-to-ship confidence, local expert guides, and independent pricing.
        {priceRange && ` Typical range: ${priceRange}.`}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={SITE.bookUrl}
          className="rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-50"
        >
          Enquire / Book Now
        </Link>
        <Link
          href="/cruise-planner"
          className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Use Cruise Planner
        </Link>
      </div>
    </aside>
  );
}

export function SpecGrid({
  duration,
  fitnessLevel,
  priceRange,
  category,
}: {
  duration: string;
  fitnessLevel: string;
  priceRange: string;
  category: string;
}) {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        { label: "Duration", value: duration },
        { label: "Fitness", value: fitnessLevel },
        { label: "Price range", value: priceRange },
        { label: "Category", value: category },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm"
        >
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {item.label}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BestForList({ items }: { items: string[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-slate-900">Best For</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
