"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { CorpCta } from "@/components/CorpCta";
import { PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/components/Locale";
import { distributorships } from "@/lib/distributorships";
import { withBase } from "@/lib/paths";

export function Distributorships() {
  const { lang } = useLocale();
  const tr = lang === "tr";

  // Brand links such as "/distributorlukler#cnh" arrive via client navigation; scroll once rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const services = tr
    ? [
        ["Orijinal ürün ve yedek parça", "Üretici kanalından gelen orijinal makine ve yedek parça; garanti ve izlenebilirlik korunur."],
        ["Teknik destek", "Makine seçimi, kurulum ve kullanım süresince markanın standartlarında teknik destek."],
        ["Operatör eğitimi", "Makinenin verimli ve güvenli kullanımı için operatör ve servis eğitimi."],
        ["Lojistik ve gümrük", "Sevkiyat, belgelendirme ve gümrük süreçlerini uçtan uca yönetiyoruz."],
      ]
    : [
        ["Genuine equipment and parts", "Genuine machines and spare parts from the manufacturer's channel, with warranty and traceability intact."],
        ["Technical support", "Technical support to brand standards through selection, commissioning and use."],
        ["Operator training", "Operator and service training for efficient, safe use of every machine."],
        ["Logistics and customs", "We manage shipping, documentation and customs end to end."],
      ];

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "Distribütörlükler" : "Distributorships" }]}
        eyebrow="Hectare AŞ"
        title={tr ? "Distribütörlükler" : "Distributorships"}
        lede={
          tr
            ? "Dünyanın önde gelen tarım ve iş makineleri üreticilerini Türkiye ve Cezayir'de temsil ediyoruz."
            : "We represent leading agricultural and construction equipment manufacturers in Turkey and Algeria."
        }
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Marka" : "Brands"}</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>{tr ? "Ülke" : "Countries"}</dt>
              <dd>2</dd>
            </div>
          </dl>
        }
      />

      <section className="ds-overview" aria-label={tr ? "Temsil ettiğimiz markalar" : "Brands we represent"}>
        <ul className="wrap">
          {distributorships.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`}>
                {/* CNH: no country chip in this strip (customer request); an empty
                    placeholder keeps its logo level with the others. */}
                {d.id === "cnh" ? (
                  <span className="ds-chip ds-chip--blank" aria-hidden="true">&nbsp;</span>
                ) : (
                  <span className="ds-chip">
                    {d.country[lang]}
                    {d.since ? ` · ${d.since}` : ""}
                  </span>
                )}
                <BrandLogo logo={d.logo} alt={d.name} onDark className="ds-overview-logo" />
                <span className="ds-overview-origin">{d.origin[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {distributorships.map((d, i) => (
        <section
          key={d.id}
          id={d.id}
          className={`corp-section ds-brand${i % 2 ? " corp-section--muted ds-brand--flip" : ""}`}
          aria-labelledby={`${d.id}-title`}
        >
          <div className="wrap">
            <div className="ds-brand-grid">
              <div className="ds-brand-media">
                <Image src={withBase(d.image)} alt={d.imageAlt[lang]} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="ds-brand-copy">
                <p className="ds-badge">
                  {tr
                    ? `Hectare AŞ · ${d.country.tr} distribütörü${d.since ? ` (${d.since}'den beri)` : ""}`
                    : `Hectare AŞ · ${d.country.en} distributor${d.since ? ` since ${d.since}` : ""}`}
                </p>
                <BrandLogo logo={d.logo} alt="" className="ds-brand-logo" />
                <h2 id={`${d.id}-title`} className="sr-only">{d.name}</h2>
                <p className="ds-origin">{d.origin[lang]}</p>
                <p className="ds-tagline">{d.tagline[lang]}</p>
                {d.story.map((p) => (
                  <p key={p.tr}>{p[lang]}</p>
                ))}
              </div>
            </div>

            <ul className={`ds-facts ds-facts--${d.facts.length}`}>
              {d.facts.map((f) => (
                <li key={f.label.en}>
                  <strong>{f.value[lang]}</strong>
                  <span>{f.label[lang]}</span>
                </li>
              ))}
            </ul>

            <div className="ds-brand-foot">
              <div>
                <h3 className="corp-mini-title">{tr ? "Tedarik ettiğimiz ürün grupları" : "Product families we supply"}</h3>
                <ul className="corp-list corp-list--check ds-families">
                  {d.families.map((f) => (
                    <li key={f.en}>{f[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="ds-actions">
                {d.links?.map((l) => (
                  <Link key={l.href} className="btn btn-dark" href={l.href}>
                    {l.label[lang]}
                  </Link>
                ))}
                {d.range ? (
                  <a className="btn btn-primary" href={d.range.href} target="_blank" rel="noopener noreferrer">
                    {d.range.label[lang]} ↗
                  </a>
                ) : null}
                <a className="btn btn-ghost-dark" href={d.site.href} target="_blank" rel="noopener noreferrer">
                  {tr ? "Resmi site" : "Official site"}: <span lang="en">{d.site.label}</span> ↗
                </a>
              </div>
            </div>
            <p className="ds-source">{d.source[lang]}</p>
          </div>
        </section>
      ))}

      <section className="corp-section ds-why">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Yetkili distribütörle çalışmanın farkı" : "Why work with an authorised distributor"}</h2>
            <p>
              {tr
                ? "Markanın resmi temsilcisi olarak üreticiyle doğrudan çalışıyor, müşterilerimize aynı güvenceyi sunuyoruz."
                : "As the brands' official representative we work directly with the manufacturer and pass the same assurance on to our customers."}
            </p>
          </div>
          <ul className="ds-why-grid">
            {services.map(([title, text], i) => (
              <li key={title}>
                <span className="ds-why-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CorpCta
        title={{
          tr: "Bayilik, filo veya proje talebiniz için bize ulaşın",
          en: "Contact us about dealerships, fleets or projects",
        }}
        text={{
          tr: "CNH ürünleri için Cezayir'de, LEMKEN ve FIELDKING için Türkiye'de yetkili tedarik; model, teslim süresi ve fiyat bilgisiyle dönüş yapalım.",
          en: "Authorised supply of CNH products in Algeria and LEMKEN and FIELDKING in Turkey; we will come back with models, lead times and pricing.",
        }}
      />
    </>
  );
}
