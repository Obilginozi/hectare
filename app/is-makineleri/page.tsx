import { HeavyEquipment } from "@/components/HeavyEquipment";
import { JsonLd } from "@/components/JsonLd";
import { heavyEquipmentCategories } from "@/lib/heavy-equipment";
import { constructionProductCount } from "@/lib/newholland";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "New Holland İş Makineleri",
  description: `New Holland iş makineleri: lastikli yükleyiciler, beko loderler, skid steer, paletli yükleyiciler ve ekskavatörler. ${heavyEquipmentCategories.length} ürün grubu, ${constructionProductCount} model.`,
  path: "/is-makineleri",
  image: ogImages.construction,
  keywords: [
    ...siteKeywords,
    "New Holland",
    "iş makineleri",
    "compact wheel loaders",
    "backhoe loaders",
    "mini excavators",
    `${constructionProductCount} model`,
  ],
});

export default function IsMakineleriPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <HeavyEquipment />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "İş Makineleri", path: "/is-makineleri" }]),
          itemListLd(
            "New Holland İş Makineleri",
            heavyEquipmentCategories.map((c) => ({ name: c.name.tr, path: `/is-makineleri/${c.slug}` })),
          ),
        ]}
      />
    </main>
  );
}
