import { Contact } from "@/components/Contact";
import { pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "İletişim",
  description:
    "Hectare iletişim: Beşiktaş, 0 533 381 42 18, team@hectare.com.tr.",
  path: "/iletisim",
  keywords: [...siteKeywords, "Hectare iletişim", "Hectare Beşiktaş", "tarım makineleri iletişim"],
});

export default function IletisimPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Contact />
    </main>
  );
}
