import { Corporate } from "@/components/Corporate";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kurumsal",
  description:
    "Hectare AŞ hakkında: 30 yılı aşkın tecrübe, 24 ülkeye uzanan ticaret ağı, LEMKEN ve FIELDKING Türkiye distribütörlüğü ve New Holland tedariki.",
  path: "/kurumsal",
  image: ogImages.corporate,
  keywords: [
    ...siteKeywords,
    "Hectare kurumsal",
    "LEMKEN distribütör",
    "FIELDKING distribütör",
  ],
});

export default function KurumsalPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Corporate />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Kurumsal", path: "/kurumsal" }]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: absoluteUrl("/kurumsal"),
            name: "Hectare AŞ Kurumsal",
            about: { "@id": organizationId },
            inLanguage: "tr-TR",
          },
        ]}
      />
    </main>
  );
}
