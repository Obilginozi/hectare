import type { Metadata } from "next";
import { Tractors } from "@/components/Tractors";
import { tractorModelCount, tractorSeriesCount } from "@/lib/newholland";
import { pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "New Holland Traktörler",
  description:
    "New Holland resmi satıcısı Hectare: New Holland traktör serileri ve modelleri, teknik özellikler ve teklif desteği.",
  path: "/traktorler",
  keywords: [
    ...siteKeywords,
    "New Holland traktör",
    "New Holland tractor",
    "T5S",
    "T7",
    "TR6S",
    `${tractorSeriesCount} seri`,
    `${tractorModelCount} model`,
  ],
});

export default function TraktorlerPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Tractors />
    </main>
  );
}
