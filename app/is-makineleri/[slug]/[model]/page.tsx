import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NhProductDetail } from "@/components/NhProductDetail";
import {
  allConstructionModelParams,
  findConstructionProduct,
} from "@/lib/newholland";
import { pageMetadata, siteKeywords } from "@/lib/seo";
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
    title: `${match.product.name} | New Holland`,
    description: match.product.summary.tr,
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
    </main>
  );
}
