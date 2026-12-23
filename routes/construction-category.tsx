import { notFound } from "next/navigation";
import { HeavyEquipmentCategory } from "@/components/HeavyEquipmentCategory";
import { HeavyEquipmentExport } from "@/components/HeavyEquipmentExport";
import {
  findHeavyEquipmentCategory,
  heavyEquipmentExport,
  heavyEquipmentImage,
  isHeavyEquipmentSlug,
} from "@/lib/heavy-equipment";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";
import { withBase } from "@/lib/paths";

export function constructionCategoryMetadata(lang: Lang, slug: string) {
  const en = lang === "en";

  if (slug === heavyEquipmentExport.slug) {
    return pageMetadata({
      lang,
      title: heavyEquipmentExport.title[lang],
      description: heavyEquipmentExport.intro[lang][0],
      path: `/is-makineleri/${slug}`,
      image: ogImages.construction,
    });
  }

  const category = findHeavyEquipmentCategory(slug);
  if (!category) return {};

  return pageMetadata({
    lang,
    title:
      slug === "backhoe-loaders" && !en
        ? "New Holland Beko Loder (Kazıcı Yükleyici)"
        : `New Holland ${category.name[lang]}`,
    description: `New Holland ${category.name[lang]}: ${category.card[lang]} ${category.products.length} ${
      en ? "models, specifications and quotations from Hectare." : "model, teknik özellikler ve Hectare teklif desteği."
    }`,
    path: `/is-makineleri/${slug}`,
    image: withBase(heavyEquipmentImage(slug)),
    imageAlt: category.name[lang],
  });
}

export function ConstructionCategoryRoute({ lang, slug }: { lang: Lang; slug: string }) {
  if (!isHeavyEquipmentSlug(slug)) notFound();
  const category = findHeavyEquipmentCategory(slug);
  const crumbName = category ? `New Holland ${category.name[lang]}` : heavyEquipmentExport.title[lang];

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
            { name: lang === "en" ? "Construction Equipment" : "İş Makineleri", path: "/is-makineleri" },
            { name: crumbName, path: `/is-makineleri/${slug}` },
          ], lang),
          ...(category
            ? [
                itemListLd(
                  crumbName,
                  category.products.map((p) => ({ name: p.name, path: `/is-makineleri/${slug}/${p.slug}` })),
                  lang,
                ),
              ]
            : []),
        ]}
      />
    </main>
  );
}
