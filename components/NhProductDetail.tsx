"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useState } from "react";
import { CorpCta } from "@/components/CorpCta";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";
import type { NhProduct } from "@/lib/newholland";
import { withBase } from "@/lib/paths";

type Crumb = { href: string; label: string | { tr: string; en: string } };

export function NhProductDetail({
  product,
  crumbs,
  fallbackImage,
  related,
}: {
  product: NhProduct;
  crumbs: Crumb[];
  fallbackImage?: string;
  related?: { href: string; name: string; image?: string }[];
}) {
  const { lang, t } = useLocale();
  const tr = lang === "tr";
  const images = product.images.length ? product.images : fallbackImage ? [fallbackImage] : [];
  const [active, setActive] = useState(0);
  const hero = images[active] ?? images[0];
  const label = (crumb: Crumb) => (typeof crumb.label === "string" ? crumb.label : crumb.label[lang]);
  const parent = crumbs[crumbs.length - 1];
  const quoteSubject = encodeURIComponent(`Hectare: ${product.name}`);
  const quoteBody = encodeURIComponent(
    tr ? `${product.name} için teklif almak istiyorum.` : `I would like a quotation for ${product.name}.`,
  );

  return (
    <>
      <section className="corp-product">
        <div className="wrap">
          <nav className="corp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">{tr ? "Ana Sayfa" : "Home"}</Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.href}>
                  <Link href={crumb.href}>{label(crumb)}</Link>
                </li>
              ))}
              <li>
                <span aria-current="page">{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className="corp-product-grid">
            <div>
              <div className="corp-product-media corp-product-media--cover">
                {hero ? (
                  <Image src={withBase(hero)} alt={product.name} fill priority sizes="(max-width: 900px) 100vw, 640px" />
                ) : (
                  <span className="corp-product-empty">New Holland</span>
                )}
              </div>
              {images.length > 1 ? (
                <ul className="corp-product-thumbs">
                  {images.map((src, i) => (
                    <li key={src}>
                      <button
                        type="button"
                        className={i === active ? "is-active" : undefined}
                        onClick={() => setActive(i)}
                        aria-label={`${tr ? "Görsel" : "Image"} ${i + 1}`}
                      >
                        <Image src={withBase(src)} alt="" fill sizes="96px" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="corp-product-info">
              <p className="corp-eyebrow">New Holland{parent ? ` · ${label(parent)}` : ""}</p>
              <h1>{product.name}</h1>
              <p className="corp-product-summary">{product.summary[lang]}</p>
              {product.highlights?.length ? (
                <>
                  <h2 className="corp-mini-title">{tr ? "Öne çıkan özellikler" : "Key features"}</h2>
                  <ul className="corp-list corp-list--check">
                    {product.highlights.map((item) => (
                      <li key={item.en}>{item[lang]}</li>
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

      <section className="corp-section corp-section--muted" id="teknik-ozellikler">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Teknik Özellikler" : "Technical Specifications"}</h2>
            <p>
              {tr
                ? "Üretici teknik verilerinden derlenmiştir. Nihai konfigürasyon teklif aşamasında netleştirilir."
                : "Compiled from manufacturer data. Final configuration is confirmed at quotation."}
            </p>
          </div>
          {product.specs.length ? (
            <div className="corp-specs">
              {product.specs.map((section) => (
                <div key={section.title.en} className="corp-panel">
                  <h3>{section.title[lang]}</h3>
                  <table>
                    <tbody>
                      {section.rows.map((row) => (
                        <tr key={`${section.title.en}-${row.label.en}`}>
                          <th scope="row">{row.label[lang]}</th>
                          <td>{typeof row.value === "string" ? row.value : row.value[lang]}</td>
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
                ? "Bu modelin ayrıntılı teknik föyü (ağırlık, kazı / kaldırma değerleri, motor ve hidrolik) teklifinizle birlikte gönderilir."
                : "The full technical sheet for this model (weights, dig / lift figures, engine and hydraulics) is sent with your quotation."}
            </p>
          )}
        </div>
      </section>

      {product.features?.length ? (
        <section className="corp-section" id="ozellikler">
          <div className="wrap">
            <div className="corp-section-head">
              <h2>{tr ? "Öne Çıkan Özellikler" : "Key Features"}</h2>
            </div>
            <ul className="corp-features">
              {product.features.map((feature) => (
                <li key={feature.title.en}>
                  <h3>{feature.title[lang]}</h3>
                  <p>{feature.body[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {related && related.length > 0 ? (
        <section className="corp-section">
          <div className="wrap">
            <div className="corp-section-head corp-section-head--row">
              <h2>{tr ? "İlgili modeller" : "Related models"}</h2>
              {parent ? (
                <Link className="corp-link" href={parent.href}>
                  {tr ? "Tümünü gör" : "View all"}
                </Link>
              ) : null}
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
                      <span className="corp-card-title">{item.name}</span>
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
