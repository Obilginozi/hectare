import { Corporate } from "@/components/Corporate";
import { JsonLd } from "@/components/JsonLd";
import { faq } from "@/lib/faq";
import type { Lang } from "@/lib/i18n";
import { absoluteUrl, breadcrumbLd, ogImages, organizationId, pageMetadata } from "@/lib/seo";

const path = "/kurumsal";

export function aboutMetadata(lang: Lang) {
  const en = lang === "en";
  return pageMetadata({
    lang,
    title: en ? "About Us: Agricultural Machinery Supplier" : "Hakkımızda: Tarım ve İş Makineleri Tedariki",
    description: en
      ? "About Hectare AŞ, Istanbul: 30+ years of experience, a trade network across 24 countries, LEMKEN and FIELDKING distribution in Turkey and New Holland supply."
      : "Hectare AŞ hakkında: 30 yılı aşkın tecrübe, 24 ülkeye uzanan ticaret ağı, LEMKEN ve FIELDKING Türkiye distribütörlüğü ve New Holland tedariki.",
    path,
    image: ogImages.corporate,
  });
}

export function AboutRoute({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <main id="icerik" tabIndex={-1}>
      <Corporate />
      <JsonLd
        data={[
          breadcrumbLd([{ name: en ? "About" : "Kurumsal", path }], lang),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: absoluteUrl(path, lang),
            name: en ? "About Hectare AŞ" : "Hectare AŞ Kurumsal",
            about: { "@id": organizationId },
            inLanguage: en ? "en" : "tr-TR",
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: en ? "en" : "tr-TR",
            mainEntity: faq(lang).map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]}
      />
    </main>
  );
}
