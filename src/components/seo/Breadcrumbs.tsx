import type { BreadcrumbItem } from "@/lib/types";
import Link from "next/link";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-teal-700">
                {item.name}
              </Link>
            ) : (
              <span className="font-medium text-slate-700">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
