import type { Metadata } from "next";
import { Tractors } from "@/components/Tractors";
import { JsonLd } from "@/components/JsonLd";
import { tractorModelCount, tractorSeries, tractorSeriesCount } from "@/lib/newholland";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "New Holland Traktörler",
  description: `New Holland traktörler: ${tractorSeriesCount} seri, ${tractorModelCount} model. Bahçe traktörlerinden yüksek güçlü modellere teknik özellikler ve Hectare teklif desteği.`,
  path: "/traktorler",
  image: ogImages.tractors,
  keywords: [
    ...siteKeywords,
    "New Holland traktör",
    "New Holland tractor",
    "T5S",
    "T7",
    "TR6S",
    `${tractorSeriesCount} seri`,
    `${tractorModelCount} model`,
  ],
});

export default function TraktorlerPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Tractors />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Traktörler", path: "/traktorler" }]),
          itemListLd(
            "New Holland Traktör Serileri",
            tractorSeries.map((s) => ({ name: s.name, path: `/traktorler/${s.slug}` })),
          ),
        ]}
      />
    </main>
  );
}
