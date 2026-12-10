import { HeavyEquipment } from "@/components/HeavyEquipment";
import { constructionProductCount } from "@/lib/newholland";
import { pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "New Holland İş Makineleri",
  description:
    "New Holland resmi satıcısı Hectare: Compact Wheel Loaders, Wheel Loaders, Backhoe Loaders, Skid Steer, Track Loaders ve ekskavatörler — 8 ürün grubu, 39 model.",
  path: "/is-makineleri",
  keywords: [
    ...siteKeywords,
    "New Holland",
    "iş makineleri",
    "compact wheel loaders",
    "backhoe loaders",
    "mini excavators",
    `${constructionProductCount} model`,
  ],
});

export default function IsMakineleriPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <HeavyEquipment />
    </main>
  );
}
