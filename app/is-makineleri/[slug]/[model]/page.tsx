import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NhProductDetail } from "@/components/NhProductDetail";
import {
  allConstructionModelParams,
  findConstructionProduct,
} from "@/lib/newholland";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, fitTitle, pageMetadata, productLd, siteKeywords } from "@/lib/seo";
import { withBase } from "@/lib/paths";

type Props = { params: Promise<{ slug: string; model: string }> };

export function generateStaticParams() {
  return allConstructionModelParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, model } = await params;
  const match = findConstructionProduct(slug, model);
  if (!match) return {};

  const image = match.product.images[0] ?? match.category.image;
  return pageMetadata({
    title: fitTitle(`New Holland ${match.product.name.replace(/^New Holland\s*/i, "")}`, match.category.name.tr),
    description: `New Holland ${match.product.name.replace(/^New Holland\s*/i, "")}: ${match.product.summary.tr}`,
    path: `/is-makineleri/${slug}/${model}`,
    image: withBase(image),
    imageAlt: match.product.name,
    keywords: [
      ...siteKeywords,
      "New Holland",
      match.product.name,
      match.category.name.tr,
      match.category.name.en,
    ],
  });
}

export default async function ConstructionModelPage({ params }: Props) {
  const { slug, model } = await params;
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
          { href: "/is-makineleri", label: { tr: "İş Makineleri", en: "Heavy Equipment" } },
          { href: `/is-makineleri/${category.slug}`, label: category.name },
        ]}
        related={related}
      />
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "İş Makineleri", path: "/is-makineleri" },
            { name: `New Holland ${category.name.tr}`, path: `/is-makineleri/${category.slug}` },
            { name: product.name, path: `/is-makineleri/${category.slug}/${product.slug}` },
          ]),
          productLd({
            name: `New Holland ${product.name.replace(/^New Holland\s*/i, "")}`,
            description: product.summary.tr,
            path: `/is-makineleri/${category.slug}/${product.slug}`,
            image: product.images.length ? product.images.slice(0, 3) : category.image,
            brand: "New Holland",
            model: product.name,
            category: category.name.tr,
          }),
        ]}
      />
    </main>
  );
}
