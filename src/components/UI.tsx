import Link from "next/link";
import { SITE, type Experience } from "@/data/site";

export function BrandHero({
  title,
  subtitle,
  children,
  compact,
}: {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden brand-panel text-mist-100 ${compact ? "min-h-[36vh]" : "min-h-[68vh]"}`}
      aria-label="Icy Strait Point branded hero panel — illustrative, not a destination photograph"
    >
      <div className="mist-overlay absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-forest-950/20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center min-h-[inherit] py-16 lg:py-24">
        <p className="text-glacier-300 text-sm uppercase tracking-[0.2em] mb-3 font-medium">
          Icy Strait Point · Hoonah · Chichagof Island
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight mb-4">{title}</h1>
        <p className="text-lg sm:text-xl text-mist-200 max-w-2xl leading-relaxed mb-8">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CTAGroup() {
  return (
    <div className="flex flex-wrap gap-4">
      <Link
        href="/excursions/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold text-sm bg-glacier-400 text-forest-950 hover:bg-glacier-300 transition-colors"
      >
        Explore Excursions
      </Link>
      <Link
        href="/port-guide/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold text-sm border-2 border-mist-100/40 text-mist-100 hover:bg-mist-100/10 transition-colors"
      >
        Port Guide
      </Link>
      <a
        href={`mailto:${SITE.email}?subject=${encodeURIComponent("Icy Strait Point enquiry")}`}
        className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold text-sm bg-forest-800 text-mist-100 hover:bg-forest-700 transition-colors"
      >
        Enquire
      </a>
    </div>
  );
}

export function ExperienceCard({ exp }: { exp: Experience }) {
  const colors = {
    "High Cruise Confidence": "bg-green-100 text-green-800",
    "Medium Cruise Confidence": "bg-amber-100 text-amber-800",
    "Plan Carefully": "bg-orange-100 text-orange-800",
  };
  return (
    <article id={exp.slug} className="bg-white rounded-xl border border-mist-300 shadow-sm p-5 flex flex-col scroll-mt-24">
      <h3 className="font-serif text-xl text-forest-900 mb-2">{exp.title}</h3>
      <p className="text-sm text-forest-700 mb-4 flex-1 leading-relaxed">{exp.shortDescription}</p>
      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        <span className="bg-mist-200 text-forest-800 px-2 py-1 rounded">{exp.durationHint}</span>
        <span className="bg-mist-200 text-forest-800 px-2 py-1 rounded">{exp.activityLevel}</span>
        <span className={`px-2 py-1 rounded font-medium ${colors[exp.cruiseConfidence]}`}>
          {exp.cruiseConfidence}
        </span>
      </div>
      <div className="flex flex-wrap gap-4 text-sm font-semibold">
        <Link href={`/excursions/#${exp.slug}`} className="text-forest-800 hover:text-glacier-400">
          Compare options →
        </Link>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${exp.title}`)}`}
          className="text-forest-700 hover:text-glacier-400"
        >
          Ask about availability
        </a>
      </div>
    </article>
  );
}

export function ExperienceDetail({ exp }: { exp: Experience }) {
  return (
    <article id={exp.slug} className="bg-white rounded-xl border border-mist-300 shadow-sm overflow-hidden mb-10 scroll-mt-24">
      <div className="p-6 lg:p-8">
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          <span className="bg-mist-200 px-2 py-1 rounded">{exp.durationHint}</span>
          <span className="bg-mist-200 px-2 py-1 rounded">{exp.activityLevel}</span>
          <span className="bg-mist-200 px-2 py-1 rounded">{exp.cruiseConfidence}</span>
        </div>
        <h2 className="font-serif text-2xl lg:text-3xl text-forest-900 mb-3">{exp.title}</h2>
        <p className="text-forest-700 leading-relaxed mb-6">{exp.description}</p>
        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs mb-2">Best for</h4>
            <ul className="space-y-1 text-forest-700">
              {exp.bestFor.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs mb-2">Planning notes</h4>
            <ul className="space-y-1 text-forest-700">
              {exp.notes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-4 items-center">
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${exp.title}`)}`}
            className="inline-flex px-5 py-2.5 rounded-md bg-forest-800 text-mist-100 text-sm font-semibold hover:bg-forest-700"
          >
            Enquire by email
          </a>
          <p className="text-xs text-forest-600">Editorial guide — no live inventory or from-prices on this site.</p>
        </div>
      </div>
    </article>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-forest-700 mb-6">
      <ol className="flex flex-wrap gap-2 items-center">
        <li>
          <Link href="/" className="hover:text-forest-900">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            <Link href={item.href} className="hover:text-forest-900">
              {item.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ThemeShell({
  title,
  description,
  intro,
  children,
  extra,
}: {
  title: string;
  description: string;
  intro: string;
  children: React.ReactNode;
  extra?: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-forest-900 text-mist-100 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-glacier-300 text-sm uppercase tracking-widest mb-2">Icy Strait Point Excursions</p>
          <h1 className="font-serif text-3xl lg:text-4xl mb-4">{title}</h1>
          <p className="text-mist-200 max-w-2xl leading-relaxed">{description}</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-forest-700 leading-relaxed mb-8 max-w-3xl">{intro}</p>
        {extra}
        {children}
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/excursions/"
            className="inline-flex px-6 py-3 rounded-md font-semibold text-sm bg-forest-800 text-mist-100 hover:bg-forest-700"
          >
            Compare Options
          </Link>
          <Link
            href="/one-day-in-icy-strait-point/"
            className="inline-flex px-6 py-3 rounded-md font-semibold text-sm border-2 border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-mist-100"
          >
            Plan Your Port Day
          </Link>
        </div>
      </div>
    </>
  );
}
