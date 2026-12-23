"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useLocale } from "@/components/Locale";
import {
  heavyEquipmentCategories,
  heavyEquipmentExport,
  heavyEquipmentPage as copy,
} from "@/lib/heavy-equipment";
import { constructionProductCount } from "@/lib/newholland";
import { withBase } from "@/lib/paths";

export function HeavyEquipment() {
  const { lang } = useLocale();

  return (
    <>
      <section className="home-hero he-hero" aria-labelledby="he-hero-title">
        <div className="home-hero-media" aria-hidden="true">
          <div className="home-hero-slide is-active">
            <Image src={withBase("/media/newholland/construction/construction-hero-b115d.jpg")} alt="" fill priority sizes="100vw" style={{ objectPosition: "70% 55%" }} />
          </div>
        </div>
        <div className="home-hero-inner">
          <div className="wrap">
            <div className="home-hero-copy">
              <p className="home-hero-eyebrow">{copy.eyebrow[lang]}</p>
              <h1 id="he-hero-title">{copy.hero[lang]}</h1>
              <p className="home-hero-lede">{copy.intro[lang][0]}</p>
              <div className="home-hero-actions">
                <Link className="btn btn-primary" href="#makineler">
                  {lang === "en" ? "Browse Machines" : "Makineleri İnceleyin"}
                </Link>
                <Link className="btn btn-ghost" href="/iletisim">
                  {lang === "en" ? "Request a Quote" : "Teklif İsteyin"}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="home-hero-tabs he-hero-facts">
          <ul className="wrap">
            {[
              { k: String(heavyEquipmentCategories.length), v: lang === "en" ? "product groups" : "ürün grubu" },
              { k: String(constructionProductCount), v: lang === "en" ? "models" : "model" },
              { k: "New Holland", v: lang === "en" ? "authorised dealer" : "resmi satıcı" },
              { k: "Global", v: lang === "en" ? "export & logistics" : "ihracat ve lojistik" },
            ].map((f) => (
              <li key={f.v}>
                <strong>{f.k}</strong>
                <span>{f.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-muted">
        <div className="wrap he-partner">
          <div className="section-head">
            <h2>{copy.partnerTitle[lang]}</h2>
          </div>
          <div className="he-partner-grid">
            <div className="he-partner-copy">
              {copy.intro[lang].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="he-checklist">
              {copy.partnerPoints[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="makineler">
        <div className="wrap">
          <div className="section-head">
            <h2>{copy.machineryTitle[lang]}</h2>
            <p className="lede">{copy.machineryLede[lang]}</p>
          </div>
          <ul className="he-machine-grid">
            {heavyEquipmentCategories.map((item) => (
              <li key={item.slug}>
                <Link href={`/is-makineleri/${item.slug}`} className="he-machine-card he-machine-card--media">
                  <span className="he-machine-card-media">
                    <Image
                      src={withBase(item.image)}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </span>
                  <span className="he-machine-card-body">
                    <h3>{item.name[lang]}</h3>
                    <p>{item.card[lang]}</p>
                    <span className="nh-model-count">
                      {item.products.length} {lang === "en" ? "models" : "model"}
                    </span>
                    <span>{lang === "en" ? "View Details" : "Detayları Gör"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap he-export-band">
          <div className="he-export-band-media">
            <Image
              src={withBase(heavyEquipmentExport.image)}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>
          <div>
            <div className="section-head">
              <h2>{copy.bridgeTitle[lang]}</h2>
              <p className="lede">{copy.bridgeText[lang]}</p>
            </div>
            <Link className="btn btn-primary" href={`/is-makineleri/${heavyEquipmentExport.slug}`}>
              {copy.bridgeCta[lang]}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
