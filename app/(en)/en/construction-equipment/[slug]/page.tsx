import type { Metadata } from "next";
import { heavyEquipmentSlugs } from "@/lib/heavy-equipment";
import { toEnSegment, toTrSegment } from "@/lib/paths";
import { constructionCategoryMetadata, ConstructionCategoryRoute } from "@/routes/construction-category";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return heavyEquipmentSlugs.map((slug) => ({ slug: toEnSegment(slug) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return constructionCategoryMetadata("en", toTrSegment(slug));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ConstructionCategoryRoute lang="en" slug={toTrSegment(slug)} />;
}
