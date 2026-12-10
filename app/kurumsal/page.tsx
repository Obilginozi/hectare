import { Corporate } from "@/components/Corporate";
import { pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kurumsal",
  description:
    "Hectare AŞ, otuz yılı aşkın tecrübesiyle tarım makineleri ve iş makinelerinde toptan tedarik çözümleri sunar. 2022’den bu yana LEMKEN ve FIELDKING Türkiye distribütörüdür.",
  path: "/kurumsal",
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
    </main>
  );
}
