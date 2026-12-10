import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TractorProductPage } from "@/components/TractorProductPage";
import {
  allTractorSeriesParams,
  findTractorSeries,
} from "@/lib/newholland";
import { pageMetadata, siteKeywords } from "@/lib/seo";
import { withBase } from "@/lib/paths";

type Props = {
  params: Promise<{ seri: string }>;
};

export function generateStaticParams() {
  return allTractorSeriesParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seri } = await params;
  const item = findTractorSeries(seri);
  if (!item) return {};

  return pageMetadata({
    title: `${item.name} | New Holland`,
    description: item.summary.tr,
    path: `/traktorler/${seri}`,
    image: withBase(item.image ?? "/media/newholland/tractors/tractors-hero.jpg"),
    imageAlt: item.name,
    keywords: [
      ...siteKeywords,
      "New Holland",
      item.name,
      "traktör",
      "tractor",
      ...item.models.map((m) => m.name),
    ],
  });
}

export default async function TractorSeriesRoute({ params }: Props) {
  const { seri } = await params;
  if (!findTractorSeries(seri)) notFound();

  return (
    <main id="icerik" tabIndex={-1}>
      <Suspense fallback={null}>
        <TractorProductPage slug={seri} />
      </Suspense>
    </main>
  );
}
