import { LegalDoc } from "@/components/LegalDoc";
import { getLegalPage } from "@/lib/legal/pages";
import { pageMetadata } from "@/lib/seo";

const page = getLegalPage("gizlilik-politikasi")!;

export const metadata = pageMetadata({
  title: page.title.tr,
  description: page.intro?.tr ?? page.title.tr,
  path: "/yasal/gizlilik-politikasi",
  keywords: ["Hectare AŞ", "gizlilik politikası", "KVKK", "kişisel veriler"],
});

export default function GizlilikPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <LegalDoc page={page} />
    </main>
  );
}
