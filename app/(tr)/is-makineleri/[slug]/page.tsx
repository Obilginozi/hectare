import type { Metadata } from "next";
import { heavyEquipmentSlugs } from "@/lib/heavy-equipment";
import { constructionCategoryMetadata, ConstructionCategoryRoute } from "@/routes/construction-category";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return heavyEquipmentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return constructionCategoryMetadata("tr", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ConstructionCategoryRoute lang="tr" slug={slug} />;
}
