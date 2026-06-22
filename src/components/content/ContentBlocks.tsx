import type { FAQ, InternalLink } from "@/lib/types";

export function FAQSection({ faqs, title = "Frequently Asked Questions" }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <dl className="mt-6 space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <dt className="font-semibold text-slate-900">{faq.question}</dt>
            <dd className="mt-2 leading-relaxed text-slate-600">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function InternalLinks({
  links,
  title = "Related Guides",
}: {
  links: InternalLink[];
  title?: string;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"
          >
            <h3 className="font-semibold text-teal-800 group-hover:text-teal-600">
              {link.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {link.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ContentSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

export function ProseParagraph({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}
