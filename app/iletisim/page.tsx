import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, organizationId, pageMetadata, siteKeywords } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "İletişim",
  description:
    "Hectare AŞ iletişim: Akaretler, Beşiktaş / İstanbul. Telefon ve WhatsApp +90 533 381 42 18, e-posta team@hectare.com.tr. Teklif talebinizi iletin.",
  path: "/iletisim",
  keywords: [...siteKeywords, "Hectare iletişim", "Hectare Beşiktaş", "tarım makineleri iletişim"],
});

export default function IletisimPage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <Contact />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "İletişim", path: "/iletisim" }]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: absoluteUrl("/iletisim"),
            name: "Hectare AŞ İletişim",
            about: { "@id": organizationId },
            inLanguage: "tr-TR",
          },
        ]}
      />
    </main>
  );
}
