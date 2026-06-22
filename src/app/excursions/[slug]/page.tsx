import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExcursionPageTemplate } from "@/components/templates/ExcursionPageTemplate";
import { excursions, getExcursion } from "@/lib/content/excursions";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return excursions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const excursion = getExcursion(slug);
  if (!excursion) return {};
  return {
    title: excursion.metaTitle,
    description: excursion.metaDescription,
    alternates: { canonical: `/excursions/${slug}` },
  };
}

export default async function ExcursionDetailPage({ params }: Props) {
  const { slug } = await params;
  const excursion = getExcursion(slug);
  if (!excursion) notFound();
  return <ExcursionPageTemplate excursion={excursion} />;
}
