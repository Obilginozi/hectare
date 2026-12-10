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
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata, siteKeywords } from "@/lib/seo";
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
      image: ogImages.construction,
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
    title: `New Holland ${category.name.tr}`,
    description: `New Holland ${category.name.tr}: ${category.card.tr} ${category.products.length} model, teknik özellikler ve Hectare teklif desteği.`,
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
  const category = findHeavyEquipmentCategory(slug);
  const crumbName = category ? `New Holland ${category.name.tr}` : heavyEquipmentExport.title.tr;

  return (
    <main id="icerik" tabIndex={-1}>
      {slug === heavyEquipmentExport.slug ? (
        <HeavyEquipmentExport />
      ) : (
        <HeavyEquipmentCategory slug={slug} />
      )}
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "İş Makineleri", path: "/is-makineleri" },
            { name: crumbName, path: `/is-makineleri/${slug}` },
          ]),
          ...(category
            ? [
                itemListLd(
                  crumbName,
                  category.products.map((p) => ({ name: p.name, path: `/is-makineleri/${slug}/${p.slug}` })),
                ),
              ]
            : []),
        ]}
      />
    </main>
  );
}
