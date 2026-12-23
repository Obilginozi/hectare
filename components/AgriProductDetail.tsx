"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { CorpCta } from "@/components/CorpCta";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";
import { categoryName } from "@/lib/i18n";
import type { AgriProduct, Bilingual } from "@/lib/agri-products";
import { datasheetPath } from "@/lib/datasheets";
import { withBase } from "@/lib/paths";

type Related = { href: string; name: Bilingual; code: string; image?: string };

function List({ items, lang, className = "corp-list" }: { items: Bilingual[]; lang: "tr" | "en"; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.en}>{item[lang]}</li>
      ))}
    </ul>
  );
}

export function AgriProductDetail({
  product,
  category,
  photo,
  related,
}: {
  product: AgriProduct;
  category: { slug: string; name: string };
  photo?: string;
  related: Related[];
}) {
  const { lang, t } = useLocale();
  const tr = lang === "tr";
  const name = product.name[lang];
  const catLabel = categoryName(lang, category.slug, category.name);
  const multi = product.variants.length > 1;
  const quoteSubject = encodeURIComponent(`Hectare: ${name} (${product.code})`);
  const quoteBody = encodeURIComponent(t.quoteBody(name, product.code));
  const hasEquipment = product.standard.length > 0 || product.optional.length > 0;

  const sections = [
    { id: "teknik-veriler", label: tr ? "Teknik Veriler" : "Technical Data" },
    { id: "genel-ozellikler", label: tr ? "Genel Özellikler" : "General Characteristics" },
    ...(hasEquipment ? [{ id: "donanim", label: tr ? "Donanım" : "Equipment" }] : []),
    { id: "uyumluluk", label: tr ? "Uyumluluk" : "Compatibility" },
  ];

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
                <Link href="/urunler">{tr ? "Ürünler" : "Products"}</Link>
              </li>
              <li>
                <Link href={`/urunler/${category.slug}`}>{catLabel}</Link>
              </li>
              <li>
                <span aria-current="page">{name}</span>
              </li>
            </ol>
          </nav>

          <div className="corp-product-grid">
            <div className="corp-product-media">
              {photo ? (
                <Image
                  src={withBase(photo)}
                  alt={name}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 640px"
                />
              ) : (
                <span className="corp-product-empty">Hectare</span>
              )}
            </div>

            <div className="corp-product-info">
              <p className="corp-eyebrow">{catLabel}</p>
              <h1>{name}</h1>
              <p className="corp-product-code">
                {tr ? "Ürün kodu" : "Product code"}: <strong>{product.code}</strong>
              </p>
              <p className="corp-product-summary">{product.summary[lang]}</p>

              <h2 className="corp-mini-title">{tr ? "Öne çıkan özellikler" : "Key features"}</h2>
              <List items={product.features} lang={lang} className="corp-list corp-list--check" />

              <div className="corp-product-actions">
                <a
                  className="btn btn-primary"
                  href={`mailto:${company.email}?subject=${quoteSubject}&body=${quoteBody}`}
                >
                  {t.quote}
                </a>
                <a className="btn btn-outline" href={withBase(datasheetPath(product.code, lang))} download>
                  {tr ? "Teknik Föy (PDF)" : "Data Sheet (PDF)"}
                </a>
              </div>
              <p className="corp-product-alt">
                <a href={withBase(datasheetPath(product.code, tr ? "en" : "tr"))} download>
                  {tr ? "English data sheet (PDF)" : "Türkçe teknik föy (PDF)"}
                </a>
                <span aria-hidden="true">·</span>
                <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav className="corp-tabs" aria-label={tr ? "Sayfa bölümleri" : "Page sections"}>
        <div className="wrap">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="corp-section" id="teknik-veriler">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Teknik Veriler" : "Technical Data"}</h2>
            {multi ? (
              <p>
                {tr
                  ? `${product.variants.length} versiyon karşılaştırması`
                  : `Comparison of ${product.variants.length} versions`}
              </p>
            ) : null}
          </div>
          <div className="agri-spec-scroll">
            <table className="agri-spec-table">
              <thead>
                <tr>
                  <th scope="col">{tr ? "Model" : "Model"}</th>
                  {product.variants.map((variant) => (
                    <th scope="col" key={variant.en}>
                      {variant[lang]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.specs.map((row) => {
                  const values = row.values.map((value) => value[lang]);
                  const same = multi && values.every((value) => value === values[0]);
                  return (
                    <tr key={row.label.en}>
                      <th scope="row">{row.label[lang]}</th>
                      {same ? (
                        <td colSpan={values.length}>{values[0]}</td>
                      ) : (
                        values.map((value, i) => <td key={`${row.label.en}-${i}`}>{value}</td>)
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {product.notes.length ? (
            <ul className="agri-notes">
              {product.notes.map((note) => (
                <li key={note.en}>{note[lang]}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="corp-section corp-section--muted" id="genel-ozellikler">
        <div className="wrap corp-split">
          <div className="corp-section-head">
            <h2>{tr ? "Genel Özellikler" : "General Characteristics"}</h2>
          </div>
          <List items={product.general} lang={lang} />
        </div>
      </section>

      {hasEquipment ? (
        <section className="corp-section" id="donanim">
          <div className="wrap">
            <div className="corp-section-head">
              <h2>{tr ? "Donanım" : "Equipment"}</h2>
            </div>
            <div className="corp-two">
              {product.standard.length ? (
                <div className="corp-panel">
                  <h3>{tr ? "Standart donanım" : "Standard equipment"}</h3>
                  <List items={product.standard} lang={lang} className="corp-list corp-list--check" />
                </div>
              ) : null}
              {product.optional.length ? (
                <div className="corp-panel">
                  <h3>{tr ? "Opsiyonel donanım" : "Optional equipment"}</h3>
                  <List items={product.optional} lang={lang} className="corp-list corp-list--plus" />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className={`corp-section${hasEquipment ? " corp-section--muted" : ""}`} id="uyumluluk">
        <div className="wrap corp-split">
          <div className="corp-section-head">
            <h2>{tr ? "Uyumluluk ve Traktör Gereksinimleri" : "Compatibility and Tractor Requirements"}</h2>
          </div>
          <List items={product.compatibility} lang={lang} />
        </div>
      </section>

      {related.length ? (
        <section className="corp-section">
          <div className="wrap">
            <div className="corp-section-head corp-section-head--row">
              <h2>{tr ? "Aynı kategorideki diğer ürünler" : "More in this category"}</h2>
              <Link className="corp-link" href={`/urunler/${category.slug}`}>
                {tr ? "Tümünü gör" : "View all"}
              </Link>
            </div>
            <ul className="corp-grid corp-grid--4">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="corp-card">
                    <span className="corp-card-media">
                      {item.image ? (
                        <Image src={withBase(item.image)} alt="" fill sizes="(max-width: 700px) 50vw, 280px" />
                      ) : null}
                    </span>
                    <span className="corp-card-body">
                      <span className="corp-card-code">{item.code}</span>
                      <span className="corp-card-title">{item.name[lang]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CorpCta />
    </>
  );
}
