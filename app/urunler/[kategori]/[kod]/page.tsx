import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgriProductDetail } from "@/components/AgriProductDetail";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog, findCategory } from "@/lib/catalog";
import { productPhoto } from "@/lib/product-photos";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, fitTitle, pageMetadata, productLd, siteKeywords } from "@/lib/seo";
import { withBase } from "@/lib/paths";

type Props = { params: Promise<{ kategori: string; kod: string }> };

export function generateStaticParams() {
  return catalog.flatMap((category) =>
    category.products
      .filter((product) => findAgriProduct(product.code))
      .map((product) => ({ kategori: category.slug, kod: productSlug(product.code) })),
  );
}

export const dynamicParams = false;

function resolve(kategori: string, kod: string) {
  const category = findCategory(kategori);
  const product = findAgriProduct(kod);
  if (!category || !product) return null;
  if (!category.products.some((item) => item.code === product.code)) return null;
  return { category, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori, kod } = await params;
  const match = resolve(kategori, kod);
  if (!match) return {};
  const { category, product } = match;
  const photo = productPhoto(product.code);

  return pageMetadata({
    title: fitTitle(product.name.tr, `(${product.code})`),
    description: `${product.name.tr}: ${product.summary.tr}`,
    path: `/urunler/${category.slug}/${productSlug(product.code)}`,
    image: photo ? withBase(photo) : undefined,
    imageAlt: product.name.tr,
    keywords: [...siteKeywords, product.name.tr, product.name.en, product.code, category.name, "Hectare"],
  });
}

export default async function AgriProductPage({ params }: Props) {
  const { kategori, kod } = await params;
  const match = resolve(kategori, kod);
  if (!match) notFound();
  const { category, product } = match;

  const related = category.products
    .filter((item) => item.code !== product.code)
    .map((item) => findAgriProduct(item.code))
    .filter((item) => item !== undefined)
    .slice(0, 4)
    .map((item) => ({
      href: `/urunler/${category.slug}/${productSlug(item.code)}`,
      name: item.name,
      code: item.code,
      image: productPhoto(item.code),
    }));

  return (
    <main id="icerik" tabIndex={-1}>
      <AgriProductDetail
        product={product}
        category={{ slug: category.slug, name: category.name }}
        photo={productPhoto(product.code)}
        related={related}
      />
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ürünler", path: "/urunler" },
            { name: category.name, path: `/urunler/${category.slug}` },
            { name: product.name.tr, path: `/urunler/${category.slug}/${productSlug(product.code)}` },
          ]),
          productLd({
            name: product.name.tr,
            description: product.summary.tr,
            path: `/urunler/${category.slug}/${productSlug(product.code)}`,
            image: productPhoto(product.code),
            brand: "Hectare",
            sku: product.code,
            category: category.name,
          }),
        ]}
      />
    </main>
  );
}
