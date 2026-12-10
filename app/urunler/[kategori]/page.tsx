import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryCatalog } from "@/components/CategoryCatalog";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog, findCategory } from "@/lib/catalog";
import { JsonLd } from "@/components/JsonLd";
import { categoryInfo } from "@/lib/category-info";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata, siteKeywords } from "@/lib/seo";

export function generateStaticParams() {
  return catalog.map((category) => ({ kategori: category.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategori: string }>;
}): Promise<Metadata> {
  const { kategori } = await params;
  const category = findCategory(kategori);
  if (!category) return {};

  return pageMetadata({
    title: category.name,
    description: `${category.name}: ${categoryInfo[category.slug]?.tr ?? "Hectare tarım makineleri kataloğu."} ${category.products.length} ürün, teknik veriler ve teknik föyler.`,
    path: `/urunler/${category.slug}`,
    image: category.slug === "akt" ? ogImages.precision : ogImages.products,
    keywords: [...siteKeywords, category.name, "tarım makineleri", "Hectare katalog"],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  const category = findCategory(kategori);
  if (!category) notFound();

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
            { name: "Ürünler", path: "/urunler" },
            { name: category.name, path: `/urunler/${category.slug}` },
          ]),
          itemListLd(
            category.name,
            category.products
              .filter((item) => findAgriProduct(item.code))
              .map((item) => ({
                name: findAgriProduct(item.code)?.name.tr ?? item.name,
                path: `/urunler/${category.slug}/${productSlug(item.code)}`,
              })),
          ),
        ]}
      />
    </main>
  );
}
