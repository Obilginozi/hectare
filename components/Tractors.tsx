"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { CorpCta } from "@/components/CorpCta";
import { PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/components/Locale";
import { tractorFamilyGroups, tractorModelCount, tractorSeries } from "@/lib/newholland";
import { tractorName } from "@/lib/i18n";
import { withBase } from "@/lib/paths";

const fallback = "/media/newholland/tractors/tractors-hero.jpg";

function familyId(family: string) {
  return `aile-${family.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function Tractors() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const families = tractorFamilyGroups();

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "Traktörler" : "Tractors" }]}
        eyebrow={tr ? "New Holland yetkili satıcısı" : "Authorised New Holland dealer"}
        title={tr ? "New Holland Traktörler" : "New Holland Tractors"}
        lede={
          tr
            ? "Kompakt bahçe traktörlerinden yüksek beygir gücündeki tarla traktörlerine kadar New Holland serileri. Seriyi seçin, modelleri ve teknik özellikleri inceleyin."
            : "New Holland series from compact orchard tractors to high-horsepower field tractors. Choose a series to review its models and specifications."
        }
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Seri" : "Series"}</dt>
              <dd>{tractorSeries.length}</dd>
            </div>
            <div>
              <dt>{tr ? "Model" : "Models"}</dt>
              <dd>{tractorModelCount}</dd>
            </div>
          </dl>
        }
      />

      <section className="corp-section">
        <div className="wrap corp-layout">
          <aside className="corp-aside" aria-label={tr ? "Traktör aileleri" : "Tractor families"}>
            <p className="corp-aside-title">{tr ? "Traktör aileleri" : "Tractor families"}</p>
            <ul className="corp-aside-nav">
              {families.map(({ family, series }) => (
                <li key={family}>
                  <a href={`#${familyId(family)}`}>
                    {family}
                    <em>{series.length}</em>
                  </a>
                </li>
              ))}
            </ul>
            <div className="corp-aside-card">
              <p>
                {tr
                  ? "Doğru beygir gücü ve donanım için satış ekibimizle görüşün."
                  : "Talk to our sales team about the right power and specification."}
              </p>
              <Link className="corp-link" href="/iletisim">
                {tr ? "İletişime geçin" : "Contact us"}
              </Link>
            </div>
          </aside>

          <div className="corp-main">
            {families.map(({ family, series }) => (
              <section key={family} id={familyId(family)} className="corp-group">
                <div className="corp-group-head">
                  <h2>{family}</h2>
                  <p>
                    {series.length} {tr ? "seri" : "series"} · {series.reduce((n, s) => n + s.models.length, 0)}{" "}
                    {tr ? "model" : "models"}
                  </p>
                </div>
                <ul className="corp-grid">
                  {series.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/traktorler/${item.slug}`} className="corp-card">
                        <span className="corp-card-media">
                          <Image
                            src={withBase(item.image ?? fallback)}
                            alt=""
                            fill
                            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 300px"
                          />
                        </span>
                        <span className="corp-card-body">
                          <span className="corp-card-title">{tractorName(lang, item.name)}</span>
                          <span className="corp-card-text">{item.summary[lang]}</span>
                          <span className="corp-card-foot">
                            <span>
                              {item.models.length} {tr ? "model" : item.models.length === 1 ? "model" : "models"}
                            </span>
                            <span className="corp-arrow" aria-hidden="true">
                              →
                            </span>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <CorpCta
        title={{ tr: "Traktörünüz için teklif alın", en: "Get a quotation for your tractor" }}
        text={{
          tr: "Model, donanım ve teslim süresi için satış ekibimiz size en kısa sürede dönüş yapar.",
          en: "Our sales team will come back to you with model, specification and lead-time options.",
        }}
      />
    </>
  );
}
