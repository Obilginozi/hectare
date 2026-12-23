"use client";

import Link from "@/components/Link";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";

/** Closing contact band shared by catalogue and product pages. */
export function CorpCta({ title, text }: { title?: { tr: string; en: string }; text?: { tr: string; en: string } }) {
  const { lang } = useLocale();
  const tr = lang === "tr";

  return (
    <section className="corp-cta">
      <div className="wrap corp-cta-row">
        <div>
          <h2>
            {title?.[lang] ??
              (tr
                ? "İhtiyacınıza uygun ekipmanı birlikte belirleyelim"
                : "Let us specify the right equipment for your operation")}
          </h2>
          <p>
            {text?.[lang] ??
              (tr
                ? "Kullanım alanınızı ve traktör gücünüzü paylaşın; uygun modeller, teslim süresi ve fiyat bilgisiyle size dönüş yapalım."
                : "Share your application and tractor power; we will come back with suitable models, lead time and pricing.")}
          </p>
        </div>
        <div className="corp-cta-actions">
          <Link className="btn btn-primary" href="/iletisim">
            {tr ? "Teklif İste" : "Request A Quote"}
          </Link>
          <a className="btn btn-ghost" href={`tel:${company.phoneTel}`}>
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
