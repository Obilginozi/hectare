import { notFound } from "next/navigation";
import { AgriProductDetail } from "@/components/AgriProductDetail";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog, findCategory } from "@/lib/catalog";
import { productPhoto } from "@/lib/product-photos";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, fitTitle, pageMetadata, productLd } from "@/lib/seo";
import { categoryName, type Lang } from "@/lib/i18n";
import { withBase } from "@/lib/paths";

export function productParams() {
  return catalog.flatMap((category) =>
    category.products
      .filter((product) => findAgriProduct(product.code))
      .map((product) => ({ kategori: category.slug, kod: productSlug(product.code) })),
  );
}

function resolve(kategori: string, kod: string) {
  const category = findCategory(kategori);
  const product = findAgriProduct(kod);
  if (!category || !product) return null;
  if (!category.products.some((item) => item.code === product.code)) return null;
  return { category, product };
}

export function productMetadata(lang: Lang, kategori: string, kod: string) {
  const match = resolve(kategori, kod);
  if (!match) return {};
  const { category, product } = match;
  const photo = productPhoto(product.code);

  return pageMetadata({
    lang,
    title: fitTitle(product.name[lang], `(${product.code})`),
    description: `${product.name[lang]}: ${product.summary[lang]}`,
    path: `/urunler/${category.slug}/${productSlug(product.code)}`,
    image: photo ? withBase(photo) : undefined,
    imageAlt: product.name[lang],
  });
}

export function ProductRoute({ lang, kategori, kod }: { lang: Lang; kategori: string; kod: string }) {
  const match = resolve(kategori, kod);
  if (!match) notFound();
  const { category, product } = match;
  const catName = categoryName(lang, category.slug, category.name);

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
            { name: lang === "en" ? "Products" : "Ürünler", path: "/urunler" },
            { name: catName, path: `/urunler/${category.slug}` },
            { name: product.name[lang], path: `/urunler/${category.slug}/${productSlug(product.code)}` },
          ], lang),
          productLd({
            lang,
            name: product.name[lang],
            description: product.summary[lang],
            path: `/urunler/${category.slug}/${productSlug(product.code)}`,
            image: productPhoto(product.code),
            brand: "Hectare",
            sku: product.code,
            category: catName,
          }),
        ]}
      />
    </main>
  );
}
