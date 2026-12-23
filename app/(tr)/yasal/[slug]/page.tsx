import type { Metadata } from "next";
import { getLegalSlugs } from "@/lib/legal/pages";
import { legalMetadata, LegalRoute } from "@/routes/legal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return legalMetadata("tr", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LegalRoute slug={slug} />;
}
