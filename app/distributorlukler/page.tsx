import { Distributorships } from "@/components/Distributorships";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Distribütörlükler",
  description:
    "Hectare AŞ; CNH'nin Cezayir, LEMKEN ve FIELDKING'in Türkiye distribütörüdür. Temsil ettiğimiz markalar, ürün grupları ve yetkili distribütör hizmetlerimiz.",
  path: "/distributorlukler",
  image: ogImages.corporate,
  keywords: [
    ...siteKeywords,
    "CNH Cezayir distribütörü",
    "LEMKEN Türkiye distribütörü",
    "FIELDKING Türkiye distribütörü",
    "Hectare distribütörlük",
  ],
});

export default function DistributorluklerPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Distributorships />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Distribütörlükler", path: "/distributorlukler" }]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: absoluteUrl("/distributorlukler"),
            name: "Hectare AŞ Distribütörlükler",
            about: { "@id": organizationId },
            inLanguage: "tr-TR",
          },
        ]}
      />
    </main>
  );
}
