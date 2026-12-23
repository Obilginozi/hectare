import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/i18n";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata } from "@/lib/seo";

const path = "/galeri";

export function galleryMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "Gallery: Machinery Deliveries and Projects" : "Galeri: Makine Teslimatları ve Projeler",
    description: en
      ? "Hectare Agri gallery: deliveries and projects, machinery sourcing and export, spare parts and technical support, corporate projects, export and logistics."
      : "Hectare Agri galerisi: teslimat ve projeler, makine tedarik ve ihracat hizmetleri, yedek parça ve teknik destek, kurumsal proje çözümleri, ihracat ve lojistik.",
    path,
    image: ogImages.corporate,
  });
}

export function GalleryRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <Gallery />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Gallery" : "Galeri", path }], lang),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            url: absoluteUrl(path, lang),
            name: en ? "Hectare AŞ Gallery" : "Hectare AŞ Galeri",
            about: { "@id": organizationId },
            inLanguage: en ? "en" : "tr-TR",
          },
        ]}
      />
    </main>
  );
}
