import type { Metadata } from "next";
import { getLegalSlugs } from "@/lib/legal/pages";
import { toEnSegment, toTrSegment } from "@/lib/paths";
import { legalMetadata, LegalRoute } from "@/routes/legal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegalSlugs().map((slug) => ({ slug: toEnSegment(slug) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return legalMetadata("en", toTrSegment(slug));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LegalRoute slug={toTrSegment(slug)} />;
}
