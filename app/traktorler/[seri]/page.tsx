import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TractorProductPage } from "@/components/TractorProductPage";
import {
  allTractorSeriesParams,
  findTractorSeries,
} from "@/lib/newholland";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, fitTitle, pageMetadata, productLd, siteKeywords } from "@/lib/seo";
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
    title: fitTitle(`New Holland ${item.name.replace(/^New Holland\s*/i, "")}`, "Traktör"),
    description: `New Holland ${item.name.replace(/^New Holland\s*/i, "")}: ${item.summary.tr} ${item.models.length > 1 ? `${item.models.length} model, ` : ""}teknik özellikler ve teklif.`,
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
  const item = findTractorSeries(seri);
  if (!item) notFound();
  const name = `New Holland ${item.name.replace(/^New Holland\s*/i, "")}`;

  return (
    <main id="icerik" tabIndex={-1}>
      <Suspense fallback={null}>
        <TractorProductPage slug={seri} />
      </Suspense>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Traktörler", path: "/traktorler" },
            { name, path: `/traktorler/${seri}` },
          ]),
          productLd({
            name,
            description: item.summary.tr,
            path: `/traktorler/${seri}`,
            image: item.image ?? "/media/newholland/tractors/tractors-hero.jpg",
            brand: "New Holland",
            category: "Traktör",
          }),
        ]}
      />
    </main>
  );
}
