import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPageTemplate } from "@/components/templates/EditorialPageTemplate";
import { editorialPages, getEditorialPage } from "@/lib/content/editorial";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return editorialPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getEditorialPage(slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${slug}` },
  };
}

export default async function EditorialRoutePage({ params }: Props) {
  const { slug } = await params;
  const page = getEditorialPage(slug);
  if (!page) notFound();
  return <EditorialPageTemplate page={page} />;
}
