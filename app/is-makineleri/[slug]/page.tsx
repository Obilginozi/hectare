import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeavyEquipmentCategory } from "@/components/HeavyEquipmentCategory";
import { HeavyEquipmentExport } from "@/components/HeavyEquipmentExport";
import {
  findHeavyEquipmentCategory,
  heavyEquipmentExport,
  heavyEquipmentImage,
  heavyEquipmentSlugs,
  isHeavyEquipmentSlug,
} from "@/lib/heavy-equipment";
import { pageMetadata, siteKeywords } from "@/lib/seo";
import { withBase } from "@/lib/paths";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return heavyEquipmentSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (slug === heavyEquipmentExport.slug) {
    return pageMetadata({
      title: heavyEquipmentExport.title.tr,
      description: heavyEquipmentExport.intro.tr[0],
      path: `/is-makineleri/${slug}`,
      keywords: [
        ...siteKeywords,
        "New Holland",
        "iş makineleri ihracat",
        "construction machinery export",
      ],
    });
  }

  const category = findHeavyEquipmentCategory(slug);
  if (!category) return {};

  return pageMetadata({
    title: `${category.name.tr} | New Holland`,
    description: category.card.tr,
    path: `/is-makineleri/${slug}`,
    image: withBase(heavyEquipmentImage(slug)),
    imageAlt: category.name.tr,
    keywords: [
      ...siteKeywords,
      "New Holland",
      category.name.tr,
      category.name.en,
      "iş makineleri",
    ],
  });
}

export default async function IsMakineleriSlugPage({ params }: Props) {
  const { slug } = await params;
  if (!isHeavyEquipmentSlug(slug)) notFound();

  return (
    <main id="icerik" tabIndex={-1}>
      {slug === heavyEquipmentExport.slug ? (
        <HeavyEquipmentExport />
      ) : (
        <HeavyEquipmentCategory slug={slug} />
      )}
    </main>
  );
}
