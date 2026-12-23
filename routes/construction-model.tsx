import { notFound } from "next/navigation";
import { NhProductDetail } from "@/components/NhProductDetail";
import { findConstructionProduct } from "@/lib/newholland";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, fitTitle, pageMetadata, productLd } from "@/lib/seo";
import { machineType, type Lang } from "@/lib/i18n";
import { withBase } from "@/lib/paths";

export function constructionModelMetadata(lang: Lang, slug: string, model: string) {
  const match = findConstructionProduct(slug, model);
  if (!match) return {};

  const image = match.product.images[0] ?? match.category.image;
  return pageMetadata({
    lang,
    title: fitTitle(`New Holland ${match.product.name.replace(/^New Holland\s*/i, "")}`, machineType(lang, slug) ?? match.category.name[lang]),
    description: `New Holland ${match.product.name.replace(/^New Holland\s*/i, "")}: ${match.product.summary[lang]}`,
    path: `/is-makineleri/${slug}/${model}`,
    image: withBase(image),
    imageAlt: match.product.name,
  });
}

export function ConstructionModelRoute({ lang, slug, model }: { lang: Lang; slug: string; model: string }) {
  const match = findConstructionProduct(slug, model);
  if (!match) notFound();

  const { category, product } = match;
  const related = category.products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4)
    .map((p) => ({
      href: `/is-makineleri/${category.slug}/${p.slug}`,
      name: p.name,
      image: p.images[0] ?? category.image,
    }));

  return (
    <main id="icerik" tabIndex={-1}>
      <NhProductDetail
        product={product}
        fallbackImage={category.image}
        crumbs={[
          { href: "/is-makineleri", label: { tr: "İş Makineleri", en: "Construction Equipment" } },
          { href: `/is-makineleri/${category.slug}`, label: category.name },
        ]}
        related={related}
      />
      <JsonLd
        data={[
          breadcrumbLd([
            { name: lang === "en" ? "Construction Equipment" : "İş Makineleri", path: "/is-makineleri" },
            { name: `New Holland ${category.name[lang]}`, path: `/is-makineleri/${category.slug}` },
            { name: product.name, path: `/is-makineleri/${category.slug}/${product.slug}` },
          ], lang),
          productLd({
            lang,
            name: `New Holland ${product.name.replace(/^New Holland\s*/i, "")}`,
            description: product.summary[lang],
            path: `/is-makineleri/${category.slug}/${product.slug}`,
            image: product.images.length ? product.images.slice(0, 3) : category.image,
            brand: "New Holland",
            model: product.name,
            category: category.name[lang],
          }),
        ]}
      />
    </main>
  );
}
