import { JsonLd } from "@/components/JsonLd";
import { Products } from "@/components/Products";
import { catalog } from "@/lib/catalog";
import { categoryName, type Lang } from "@/lib/i18n";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata } from "@/lib/seo";

const path = "/urunler";

export function productsMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "Agricultural Machinery Catalogue" : "Tarım Makineleri Kataloğu",
    description: en
      ? "Hectare agricultural machinery: seed drills, tillage, fertiliser spreaders, forage harvesting, balers and tractor equipment. Technical data and data sheets."
      : "Hectare tarım makineleri kataloğu: ekim makineleri, toprak işleme, gübreleme, ot hasadı, balya ve traktör ekipmanları. Teknik veriler ve indirilebilir föyler.",
    path,
    image: ogImages.products,
  });
}

export function ProductsRoute({ lang }: { lang: Lang }) {
  const name = lang === "en" ? "Agricultural Machinery" : "Tarım Makineleri";
  return (
    <main id="icerik" tabIndex={-1}>
      <Products />
      <JsonLd
        data={[
          breadcrumbLd([{ name: lang === "en" ? "Products" : "Ürünler", path }], lang),
          itemListLd(
            name,
            catalog.map((c) => ({ name: categoryName(lang, c.slug, c.name), path: `${path}/${c.slug}` })),
            lang,
          ),
        ]}
      />
    </main>
  );
}
