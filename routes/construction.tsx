import { JsonLd } from "@/components/JsonLd";
import { HeavyEquipment } from "@/components/HeavyEquipment";
import { heavyEquipmentCategories } from "@/lib/heavy-equipment";
import type { Lang } from "@/lib/i18n";
import { constructionProductCount } from "@/lib/newholland";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata } from "@/lib/seo";

const path = "/is-makineleri";

export function constructionMetadata(lang: Lang) {
  const en = lang === "en";
  const groups = heavyEquipmentCategories.length;
  return pageMetadata({
    lang,
    title: en ? "New Holland Construction Equipment" : "New Holland İş Makineleri",
    description: en
      ? `New Holland construction equipment: wheel loaders, backhoe loaders, skid steers, track loaders and excavators. ${groups} product groups, ${constructionProductCount} models.`
      : `New Holland iş makineleri: lastikli yükleyiciler, beko loderler, skid steer, paletli yükleyiciler ve ekskavatörler. ${groups} ürün grubu, ${constructionProductCount} model.`,
    path,
    image: ogImages.construction,
  });
}

export function ConstructionRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <HeavyEquipment />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Construction Equipment" : "İş Makineleri", path }], lang),
          itemListLd(
            en ? "New Holland Construction Equipment" : "New Holland İş Makineleri",
            heavyEquipmentCategories.map((c) => ({ name: c.name[lang], path: `${path}/${c.slug}` })),
            lang,
          ),
        ]}
      />
    </main>
  );
}
