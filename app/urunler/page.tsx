import { Products } from "@/components/Products";
import { pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ürünler",
  description:
    "Hectare AŞ tarım makineleri kataloğu. Ekim, toprak işleme, ot hasadı ve traktör ekipmanları.",
  path: "/urunler",
  keywords: [
    ...siteKeywords,
    "tarım makineleri kataloğu",
    "ekim makineleri",
    "toprak işleme",
    "balya makineleri",
  ],
});

export default function UrunlerPage() {
  return <Products />;
}
