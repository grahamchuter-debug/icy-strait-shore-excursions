import Link from "next/link";
import { NAV_LINKS, SITE, THEME_LINKS } from "@/data/site";

const useful = [...NAV_LINKS.filter((l) => l.href !== "/"), ...THEME_LINKS.slice(0, 4)];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 text-center">
      <title>Page not found | {SITE.name}</title>
      <p className="text-glacier-500 text-sm uppercase tracking-widest mb-3 font-medium">
        Icy Strait Shore Excursion
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-forest-900 tracking-tight">Page not found</h1>
      <p className="mt-4 text-base leading-relaxed text-forest-700">
        This page does not exist on Icy Strait Shore Excursion. Try the port guide, whale watching, or excursions
        overview for cruise passengers visiting Icy Strait Point near Hoonah.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
        <Link
          href="/"
          className="rounded-md bg-forest-800 px-5 py-2.5 font-semibold text-mist-100 hover:bg-forest-700"
        >
          Homepage
        </Link>
        {useful.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-md border border-mist-300 px-5 py-2.5 font-semibold text-forest-800 hover:bg-mist-100"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <p className="mt-10 text-sm text-forest-600">
        Planning questions:{" "}
        <a href={`mailto:${SITE.email}`} className="font-medium text-forest-800 underline">
          {SITE.email}
        </a>
      </p>
    </div>
  );
}
