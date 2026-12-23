"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CorpCta } from "@/components/CorpCta";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";
import { tractorName } from "@/lib/i18n";
import {
  findTractorModel,
  findTractorSeries,
  tractorFamilyGroups,
  tractorFamilyOf,
  type NhTractorSeries,
} from "@/lib/newholland";
import { localizePath, withBase } from "@/lib/paths";

const fallback = "/media/newholland/tractors/tractors-hero.jpg";

/** Series page, or the page of one model when `model` is given. */
export function TractorProductPage({ slug, model }: { slug: string; model?: string }) {
  const { lang, t } = useLocale();
  const tr = lang === "tr";
  const router = useRouter();
  const series = findTractorSeries(slug) as NhTractorSeries | undefined;

  const models = series?.models ?? [];

  // Links shared before models had their own pages: /traktorler/t7?model=t7-210
  useEffect(() => {
    const old = new URLSearchParams(window.location.search).get("model");
    if (old && !model && findTractorModel(slug, old)) {
      router.replace(localizePath(lang, `/traktorler/${slug}/${old}`));
    }
  }, [slug, model, lang, router]);

  if (!series || models.length === 0) return null;

  const product = models.find((m) => m.slug === model) ?? models[0];
  const hero = product.images[0] ?? series.image ?? fallback;
  const multi = models.length > 1;
  const onModelPage = Boolean(model) && multi;
  const family = tractorFamilyOf(series);
  const siblings = (tractorFamilyGroups().find((g) => g.family === family)?.series ?? [])
    .filter((s) => s.slug !== series.slug)
    .slice(0, 4);

  const quoteSubject = encodeURIComponent(`Hectare: ${product.name}`);
  const quoteBody = encodeURIComponent(
    tr
      ? `${tractorName(lang, series.name)} / ${product.name} için teklif almak istiyorum.`
      : `I would like a quotation for ${tractorName(lang, series.name)} / ${product.name}.`,
  );

  const onSelectModel = (next: string) => {
    router.push(localizePath(lang, `/traktorler/${series.slug}/${next}`), { scroll: false });
  };

  return (
    <>
      <section className="corp-product">
        <div className="wrap">
          <nav className="corp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">{tr ? "Ana Sayfa" : "Home"}</Link>
              </li>
              <li>
                <Link href="/traktorler">{tr ? "Traktörler" : "Tractors"}</Link>
              </li>
              {onModelPage ? (
                <li>
                  <Link href={`/traktorler/${series.slug}`}>{tractorName(lang, series.name)}</Link>
                </li>
              ) : null}
              <li>
                <span aria-current="page">{tractorName(lang, onModelPage ? product.name : series.name)}</span>
              </li>
            </ol>
          </nav>

          <div className="corp-product-grid">
            <div className="corp-product-media corp-product-media--cover">
              <Image src={withBase(hero)} alt={tractorName(lang, product.name)} fill priority sizes="(max-width: 900px) 100vw, 640px" />
            </div>

            <div className="corp-product-info">
              <p className="corp-eyebrow">New Holland · {family}</p>
              <h1>{tractorName(lang, onModelPage ? product.name : series.name)}</h1>
              {series.tagline ? <p className="corp-product-code">{series.tagline[lang]}</p> : null}

              {multi ? (
                <label className="corp-model-select">
                  <span>{tr ? "Model" : "Model"}</span>
                  <select value={product.slug} onChange={(e) => onSelectModel(e.target.value)}>
                    {models.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {tractorName(lang, m.name)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <p className="corp-product-code">
                  {tr ? "Model" : "Model"}: <strong>{tractorName(lang, product.name)}</strong>
                </p>
              )}

              <p className="corp-product-summary">{product.summary[lang]}</p>

              {product.highlights?.length ? (
                <>
                  <h2 className="corp-mini-title">{tr ? "Öne çıkan özellikler" : "Key features"}</h2>
                  <ul className="corp-list corp-list--check">
                    {product.highlights.map((item) => (
                      <li key={item.en}>{tractorName(lang, item[lang])}</li>
                    ))}
                  </ul>
                </>
              ) : null}

              <div className="corp-product-actions">
                <a className="btn btn-primary" href={`mailto:${company.email}?subject=${quoteSubject}&body=${quoteBody}`}>
                  {t.quote}
                </a>
                <Link className="btn btn-outline" href="/iletisim">
                  {tr ? "Satış Ekibiyle Görüşün" : "Talk To Sales"}
                </Link>
              </div>
              <p className="corp-product-alt">
                <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav className="corp-tabs" aria-label={tr ? "Sayfa bölümleri" : "Page sections"}>
        <div className="wrap">
          <ul>
            <li>
              <a href="#teknik-ozellikler">{tr ? "Teknik Özellikler" : "Specifications"}</a>
            </li>
            <li>
              <a href="#ozellikler">{tr ? "Özellikler" : "Features"}</a>
            </li>
            {siblings.length ? (
              <li>
                <a href="#diger-seriler">{tr ? "Diğer Seriler" : "Other Series"}</a>
              </li>
            ) : null}
          </ul>
        </div>
      </nav>

      <section className="corp-section" id="teknik-ozellikler" key={`specs-${product.slug}`}>
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Teknik Özellikler" : "Technical Specifications"}</h2>
            <p>
              {tractorName(lang, product.name)}
              {" · "}
              {tr
                ? "Nihai konfigürasyon teklif aşamasında netleştirilir."
                : "Final configuration is confirmed at quotation."}
            </p>
          </div>
          {product.specs.length ? (
            <div className="corp-specs">
              {product.specs.map((section) => (
                <div key={`${product.slug}-${section.title.en}`} className="corp-panel">
                  <h3>{section.title[lang]}</h3>
                  <table>
                    <tbody>
                      {section.rows.map((row) => (
                        <tr key={`${section.title.en}-${row.label.en}`}>
                          <th scope="row">{row.label[lang]}</th>
                          <td>{tractorName(lang, typeof row.value === "string" ? row.value : row.value[lang])}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ) : (
            <p className="corp-prose">
              {tr
                ? "Bu model için ayrıntılı teknik tablo teklif sürecinde paylaşılır. İhtiyacınız olan donanımı bize iletin."
                : "A detailed table for this model is shared during quotation. Tell us the equipment you need."}
            </p>
          )}
        </div>
      </section>

      <section className="corp-section corp-section--muted" id="ozellikler">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Seri Özellikleri" : "Series Features"}</h2>
            <p>{series.summary[lang]}</p>
          </div>
          {series.features?.length ? (
            <ul className="corp-features">
              {series.features.map((feature) => (
                <li key={feature.title.en}>
                  <h3>{feature.title[lang]}</h3>
                  <p>{feature.body[lang]}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {multi ? (
        <section className="corp-section" id="modeller">
          <div className="wrap">
            <div className="corp-section-head">
              <h2>{tr ? `${tractorName(lang, series.name)} modelleri` : `${tractorName(lang, series.name)} models`}</h2>
            </div>
            <ul className="corp-model-links">
              {models.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/traktorler/${series.slug}/${m.slug}`}
                    aria-current={onModelPage && m.slug === product.slug ? "page" : undefined}
                  >
                    New Holland {tractorName(lang, m.name.replace(/^New Holland\s*/i, ""))}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {siblings.length ? (
        <section className="corp-section" id="diger-seriler">
          <div className="wrap">
            <div className="corp-section-head corp-section-head--row">
              <h2>{tr ? `Diğer ${family} serileri` : `Other ${family} series`}</h2>
              <Link className="corp-link" href="/traktorler">
                {tr ? "Tüm traktörler" : "All tractors"}
              </Link>
            </div>
            <ul className="corp-grid corp-grid--4">
              {siblings.map((item) => (
                <li key={item.slug}>
                  <Link href={`/traktorler/${item.slug}`} className="corp-card">
                    <span className="corp-card-media">
                      <Image src={withBase(item.image ?? fallback)} alt="" fill sizes="(max-width: 700px) 50vw, 280px" />
                    </span>
                    <span className="corp-card-body">
                      <span className="corp-card-title">{tractorName(lang, item.name)}</span>
                      <span className="corp-card-foot">
                        <span>
                          {item.models.length} {tr ? "model" : "models"}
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
          </div>
        </section>
      ) : null}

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
