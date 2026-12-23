import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/i18n";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata } from "@/lib/seo";

const path = "/iletisim";

export function contactMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "Contact and Quotation Request" : "İletişim ve Teklif Talebi",
    description: en
      ? "Contact Hectare AŞ in Beşiktaş, Istanbul. Phone and WhatsApp +90 533 381 42 18, email team@hectare.com.tr. Send your machinery quotation request."
      : "Hectare AŞ iletişim: Akaretler, Beşiktaş / İstanbul. Telefon ve WhatsApp +90 533 381 42 18, e-posta team@hectare.com.tr. Teklif talebinizi iletin.",
    path,
    image: ogImages.default,
  });
}

export function ContactRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <Contact />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "Contact" : "İletişim", path }], lang),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: absoluteUrl(path, lang),
            name: en ? "Contact Hectare AŞ" : "Hectare AŞ İletişim",
            about: { "@id": organizationId },
            inLanguage: en ? "en" : "tr-TR",
          },
        ]}
      />
    </main>
  );
}
