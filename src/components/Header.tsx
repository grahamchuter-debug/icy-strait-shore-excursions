import Link from "next/link";
import { NAV_LINKS, SITE, THEME_LINKS } from "@/data/site";

export function Header() {
  return (
    <header className="bg-forest-950 text-mist-100 border-b border-forest-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="font-serif text-xl sm:text-2xl tracking-tight text-mist-100">
          Icy Strait Shore Excursion
        </Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-glacier-300 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-forest-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mist-300">
          {THEME_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-glacier-300 transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest-950 text-mist-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl text-mist-100 mb-3">Icy Strait Shore Excursion</h3>
            <p className="text-sm text-mist-300 leading-relaxed">
              Independent guide for cruise passengers calling at Icy Strait Point near Hoonah on Chichagof Island —
              whales, bears, wildlife, and community context without invented inventory.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-glacier-300 uppercase tracking-wider mb-3">Explore</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-glacier-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-glacier-300 uppercase tracking-wider mb-3">Themes</h4>
            <ul className="space-y-2">
              {THEME_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-glacier-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-forest-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-mist-300">
          <p>
            Planning questions:{" "}
            <a href={`mailto:${SITE.email}`} className="text-glacier-300 hover:underline">
              {SITE.email}
            </a>
            . We reply when we can — not a 24/7 desk.
          </p>
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. {SITE.domain}
          </p>
          <p>
            Independent excursion guide. Not affiliated with cruise lines or Huna Totem Corporation. Return-to-ship
            timing is your responsibility.
          </p>
        </div>
      </div>
    </footer>
  );
}
