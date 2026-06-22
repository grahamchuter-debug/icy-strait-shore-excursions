type HeroProps = {
  headline: string;
  subheadline: string;
  imageAlt: string;
  badge?: string;
  cta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
};

export function Hero({
  headline,
  subheadline,
  imageAlt,
  badge,
  cta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-800 text-white">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent"
        aria-hidden
      />
      <div className="absolute inset-0 opacity-30">
        <div
          className="h-full w-full bg-gradient-to-t from-slate-900/90 to-transparent"
          role="img"
          aria-label={imageAlt}
        />
      </div>
      <div className="relative px-6 py-14 sm:px-10 sm:py-20">
        {badge && (
          <span className="mb-4 inline-block rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200 ring-1 ring-teal-400/30">
            {badge}
          </span>
        )}
        <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {headline}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
          {subheadline}
        </p>
        {(cta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {cta && (
              <a
                href={cta.href}
                className="rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-teal-400"
              >
                {cta.label}
              </a>
            )}
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
