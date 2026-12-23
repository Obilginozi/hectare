import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TractorProductPage } from "@/components/TractorProductPage";
import { tractorName, type Lang } from "@/lib/i18n";
import { findTractorModel, findTractorSeries } from "@/lib/newholland";
import { withBase } from "@/lib/paths";
import { breadcrumbLd, fitTitle, pageMetadata, productLd } from "@/lib/seo";

const fallback = "/media/newholland/tractors/tractors-hero.jpg";
const branded = (lang: Lang, name: string) =>
  `New Holland ${tractorName(lang, name.replace(/^New Holland\s*/i, ""))}`;

export function tractorSeriesMetadata(lang: Lang, seri: string) {
  const series = findTractorSeries(seri);
  if (!series) return {};
  const en = lang === "en";
  const name = branded(lang, series.name);
  const count = series.models.length;
  const closing =
    count > 1
      ? en ? `${count} models, specifications and quotation.` : `${count} model, teknik özellikler ve teklif.`
      : en ? "Specifications and quotation." : "Teknik özellikler ve teklif.";

  return pageMetadata({
    lang,
    title: fitTitle(name, en ? "Tractor" : "Traktör"),
    description: `${name}: ${series.summary[lang]} ${closing}`,
    path: `/traktorler/${seri}`,
    image: withBase(series.image ?? fallback),
    imageAlt: series.name,
  });
}

export function TractorSeriesRoute({ lang, seri }: { lang: Lang; seri: string }) {
  const series = findTractorSeries(seri);
  if (!series) notFound();
  const en = lang === "en";
  const name = branded(lang, series.name);
  const path = `/traktorler/${seri}`;

  return (
    <main id="icerik" tabIndex={-1}>
      <TractorProductPage slug={seri} />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Tractors" : "Traktörler", path: "/traktorler" }, { name, path }], lang),
          productLd({
            lang,
            name,
            description: series.summary[lang],
            path,
            image: series.image ?? fallback,
            brand: "New Holland",
            category: en ? "Tractor" : "Traktör",
          }),
        ]}
      />
    </main>
  );
}

export function tractorModelMetadata(lang: Lang, seri: string, model: string) {
  const match = findTractorModel(seri, model);
  if (!match) return {};
  // A series with one model is the same page: point search engines at the series.
  if (match.series.models.length === 1) return tractorSeriesMetadata(lang, seri);
  const en = lang === "en";
  const { series, product } = match;
  const name = branded(lang, product.name);

  return pageMetadata({
    lang,
    title: fitTitle(name, en ? "Tractor" : "Traktör", en ? "Specifications" : "Teknik Özellikleri"),
    description: `${name}: ${product.summary[lang]} ${en ? "Specifications, features and quotation." : "Teknik özellikler, donanım ve teklif."}`,
    path: `/traktorler/${seri}/${model}`,
    image: withBase(product.images[0] ?? series.image ?? fallback),
    imageAlt: name,
  });
}

export function TractorModelRoute({ lang, seri, model }: { lang: Lang; seri: string; model: string }) {
  const match = findTractorModel(seri, model);
  if (!match) notFound();
  const en = lang === "en";
  const { series, product } = match;
  const name = branded(lang, product.name);
  const path = `/traktorler/${seri}/${model}`;

  return (
    <main id="icerik" tabIndex={-1}>
      <TractorProductPage slug={seri} model={model} />
      <JsonLd
        data={[
          breadcrumbLd(
            [
              { name: en ? "Tractors" : "Traktörler", path: "/traktorler" },
              { name: branded(lang, series.name), path: `/traktorler/${seri}` },
              { name, path },
            ],
            lang,
          ),
          productLd({
            lang,
            name,
            description: product.summary[lang],
            path,
            image: product.images[0] ?? series.image ?? fallback,
            brand: "New Holland",
            model: product.name,
            category: en ? "Tractor" : "Traktör",
          }),
        ]}
      />
    </main>
  );
}
