import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE } from "@/data/site";
import { breadcrumbSchema, breadcrumbUrls, faqSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Icy Strait Point Shore Excursion FAQ",
  description:
    "FAQ for Icy Strait Point and Hoonah cruise passengers — docks vs tender, gondolas, whales, bears, Huna Totem ownership, and how to enquire.",
  path: "/faq/",
});

export default function FAQPage() {
  return (
    <>
      <SchemaMarkup
        data={[
          webPageSchema({
            name: "Icy Strait Point Shore Excursion FAQ",
            description: "FAQ for cruise passengers visiting Icy Strait Point near Hoonah.",
            path: "/faq/",
          }),
          breadcrumbSchema(breadcrumbUrls([{ name: "FAQ", href: "/faq/" }])),
          faqSchema([...FAQ_ITEMS]),
        ]}
      />
      <section className="bg-forest-900 text-mist-100 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl lg:text-4xl mb-4">Icy Strait Point FAQ</h1>
          <p className="text-mist-200 max-w-2xl">Common questions from cruise passengers planning this call.</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ name: "FAQ", href: "/faq/" }]} />
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group bg-white border border-mist-300 rounded-xl p-5">
              <summary className="font-semibold text-forest-900 cursor-pointer list-none flex justify-between gap-4">
                {item.question}
                <span className="text-glacier-400 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-forest-700 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/excursions/" className="px-5 py-2.5 rounded-md bg-forest-800 text-mist-100 text-sm font-semibold">
            Explore Excursions
          </Link>
          <a
            href={`mailto:${SITE.email}`}
            className="px-5 py-2.5 rounded-md border-2 border-forest-800 text-sm font-semibold"
          >
            Enquire
          </a>
        </div>
      </div>
    </>
  );
}
