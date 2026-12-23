import { JsonLd } from "@/components/JsonLd";
import { Tractors } from "@/components/Tractors";
import type { Lang } from "@/lib/i18n";
import { tractorModelCount, tractorSeries, tractorSeriesCount } from "@/lib/newholland";
import { breadcrumbLd, itemListLd, ogImages, pageMetadata } from "@/lib/seo";

const path = "/traktorler";

export function tractorsMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "New Holland Tractors" : "New Holland Traktörler",
    description: en
      ? `New Holland tractors: ${tractorSeriesCount} series, ${tractorModelCount} models, from orchard tractors to high-horsepower machines. Specifications and quotations from Hectare.`
      : `New Holland traktörler: ${tractorSeriesCount} seri, ${tractorModelCount} model. Bahçe traktörlerinden yüksek güçlü modellere teknik özellikler ve Hectare teklif desteği.`,
    path,
    image: ogImages.tractors,
  });
}

export function TractorsRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <Tractors />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Tractors" : "Traktörler", path }], lang),
          itemListLd(
            en ? "New Holland Tractor Series" : "New Holland Traktör Serileri",
            tractorSeries.map((s) => ({ name: s.name, path: `${path}/${s.slug}` })),
            lang,
          ),
        ]}
      />
    </main>
  );
}
