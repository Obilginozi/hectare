import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryCatalog } from "@/components/CategoryCatalog";
import { findAgriProduct } from "@/lib/agri-products";
import { catalog, findCategory } from "@/lib/catalog";
import { pageMetadata, siteKeywords } from "@/lib/seo";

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
    description: `${category.name} — Hectare AŞ tarım makineleri tedariki. LEMKEN ve FIELDKING Türkiye distribütörü olarak toptan çözümler sunuyoruz.`,
    path: `/urunler/${category.slug}`,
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
    </main>
  );
}
