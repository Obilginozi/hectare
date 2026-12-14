import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Galeri",
  description:
    "Hectare Agri galerisi: teslimat ve projeler, makine tedarik ve ihracat hizmetleri, yedek parça ve teknik destek, kurumsal proje çözümleri, ihracat ve lojistik.",
  path: "/galeri",
  image: ogImages.corporate,
  keywords: [...siteKeywords, "makine tedarik", "makine ihracatı", "EXW FOB CIF", "filo yenileme", "yedek parça"],
});

export default function GaleriPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Gallery />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Galeri", path: "/galeri" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            url: absoluteUrl("/galeri"),
            name: "Hectare AŞ Galeri",
            about: { "@id": organizationId },
            inLanguage: "tr-TR",
          },
        ]}
      />
    </main>
  );
}
