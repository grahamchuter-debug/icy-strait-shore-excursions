import Link from "next/link";
import { MAIN_NAV, SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-teal-800">
            {SITE.name}
          </span>
          <span className="hidden text-xs text-slate-500 sm:block">
            Independent guide for cruise passengers
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {MAIN_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-teal-800"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={SITE.bookUrl}
            className="rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Book / Enquire
          </Link>
        </nav>
        <Link
          href={SITE.bookUrl}
          className="rounded-full bg-teal-700 px-3 py-1.5 text-sm font-semibold text-white md:hidden"
        >
          Book
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
        {MAIN_NAV.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
