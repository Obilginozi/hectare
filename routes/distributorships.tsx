import { Distributorships } from "@/components/Distributorships";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/i18n";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata } from "@/lib/seo";

const path = "/distributorlukler";

export function distributorshipsMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "LEMKEN, FIELDKING and CNH Distributor" : "LEMKEN ve FIELDKING Türkiye Distribütörü",
    description: en
      ? "Hectare AŞ is the Turkey distributor of LEMKEN and FIELDKING and the Algeria distributor of CNH. Brands, product families and authorised distributor services."
      : "Hectare AŞ; LEMKEN ve FIELDKING'in Türkiye, CNH'nin Cezayir distribütörüdür. Temsil ettiğimiz markalar, ürün grupları ve yetkili distribütör hizmetlerimiz.",
    path,
    image: ogImages.corporate,
  });
}

export function DistributorshipsRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <Distributorships />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Distributorships" : "Distribütörlükler", path }], lang),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: absoluteUrl(path, lang),
            name: en ? "Hectare AŞ Distributorships" : "Hectare AŞ Distribütörlükler",
            about: { "@id": organizationId },
            inLanguage: en ? "en" : "tr-TR",
          },
        ]}
      />
    </main>
  );
}
