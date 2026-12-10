import { Products } from "@/components/Products";
import { ogImages, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tarım Makineleri Kataloğu",
  description:
    "Hectare tarım makineleri kataloğu: ekim makineleri, toprak işleme, gübreleme, ot hasadı, balya ve traktör ekipmanları. Teknik veriler ve indirilebilir föyler.",
  path: "/urunler",
  image: ogImages.products,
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
