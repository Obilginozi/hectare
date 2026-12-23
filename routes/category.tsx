import { notFound } from "next/navigation";
import { CategoryCatalog } from "@/components/CategoryCatalog";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog, findCategory } from "@/lib/catalog";
import { JsonLd } from "@/components/JsonLd";
import { categoryInfo } from "@/lib/category-info";
import { categoryName, type Lang } from "@/lib/i18n";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata } from "@/lib/seo";

export function categoryParams() {
  return catalog.map((category) => ({ kategori: category.slug }));
}

export function categoryMetadata(lang: Lang, kategori: string) {
  const category = findCategory(kategori);
  if (!category) return {};

  const en = lang === "en";
  const name = categoryName(lang, category.slug, category.name);
  const count = category.products.length;

  return pageMetadata({
    lang,
    title: name,
    description: `${name}: ${categoryInfo[category.slug]?.[lang] ?? ""} ${count} ${
      en ? `product${count === 1 ? "" : "s"}, technical data and data sheets.` : "ürün, teknik veriler ve teknik föyler."
    }`,
    path: `/urunler/${category.slug}`,
    image: category.slug === "akt" ? ogImages.precision : ogImages.products,
  });
}

export function CategoryRoute({ lang, kategori }: { lang: Lang; kategori: string }) {
  const category = findCategory(kategori);
  if (!category) notFound();
  const name = categoryName(lang, category.slug, category.name);

  return (
    <main id="icerik" tabIndex={-1}>
      <CategoryCatalog
        category={category}
        items={category.products.map((item) => {
          const data = findAgriProduct(item.code);
          return {
            code: item.code,
            name: data?.name ?? { tr: item.name, en: item.name },
            summary: data?.summary,
            variants: data?.variants.length ?? 1,
            hasSheet: Boolean(data),
          };
        })}
      />
      <JsonLd
        data={[
          breadcrumbLd([
            { name: lang === "en" ? "Products" : "Ürünler", path: "/urunler" },
            { name, path: `/urunler/${category.slug}` },
          ], lang),
          itemListLd(
            name,
            category.products
              .filter((item) => findAgriProduct(item.code))
              .map((item) => ({
                name: findAgriProduct(item.code)?.name[lang] ?? item.name,
                path: `/urunler/${category.slug}/${productSlug(item.code)}`,
              })),
            lang,
          ),
        ]}
      />
    </main>
  );
}
