"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { HomeCatalogRail } from "@/components/HomeCatalogRail";
import { LaneVideo } from "@/components/LaneVideo";
import { BrandLogo, PartnerLogo } from "@/components/BrandLogo";
import { distributorships } from "@/lib/distributorships";
import { HomeHero } from "@/components/HomeHero";
import { useLocale } from "@/components/Locale";
import { catalogGroups, categoriesIn } from "@/lib/catalog";
import { trade } from "@/lib/content";
import {
  heavyEquipmentCategories,
  heavyEquipmentExport,
} from "@/lib/heavy-equipment";
import { tractorModelCount, tractorSeries } from "@/lib/newholland";
import { agriProducts } from "@/lib/agri-products";
import { TradeWorldMap } from "@/components/TradeWorldMap";
import { ProductionBand } from "@/components/ProductionBand";
import { partnerOf } from "@/lib/partners";
import { orderedReferences } from "@/lib/references";
import { InstitutionalRefs } from "@/components/InstitutionalRefs";
import { GalleryTeaser } from "@/components/Gallery";
import { countryName, groupName, navName } from "@/lib/i18n";
import { withBase } from "@/lib/paths";

function categoriesForHome(group: string) {
  return categoriesIn(group).filter((category) => category.code !== "AKT");
}

const homeGroups = [...catalogGroups]
  .map((group) => {
    const categories = categoriesForHome(group);
    const productCount = categories.reduce((sum, category) => sum + category.products.length, 0);
    return { group, categories, productCount };
  })
  .sort((a, b) => b.productCount - a.productCount || b.categories.length - a.categories.length);

const homeTractorSeries = tractorSeries.slice(0, 8);

const distLogo = Object.fromEntries(distributorships.map((d) => [d.id, d.logo]));

export function Home() {
  const { lang, t } = useLocale();
  const tr = lang === "tr";

  // Links like "/#projeler" arrive from other pages via client navigation,
  // which lands at the top; scroll to the target section once the page has rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(timer);
  }, []);
  const named = trade.filter((item) => item.works.length > 0);
  const partnerCount = named.reduce((sum, item) => sum + item.works.length, 0);
  const featured = ["Azersun", "Ağsu Agropark T8.380 FR500", "GT Group", "Utirom"]
    .map((key) => ({ key, country: named.find((item) => (item.works as readonly string[]).includes(key))?.country, info: partnerOf(key) }))
    .filter((f) => f.country && f.info.text);
  const heavyModels = heavyEquipmentCategories.reduce((sum, item) => sum + item.products.length, 0);
  const figures = [
    { n: "30+", t: tr ? "Yıl tecrübe" : "Years of experience" },
    { n: String(trade.length), t: tr ? "Ülkede proje" : "Countries" },
    { n: `${partnerCount}+`, t: tr ? "İş ortağı" : "Partners" },
    { n: String(agriProducts.length + tractorModelCount + heavyModels), t: tr ? "Ürün ve model" : "Products & models" },
    { n: "4", t: tr ? "Kıta" : "Continents" },
  ];
  const strengths = tr
    ? [
        ["Uluslararası tedarik ağı", "Avrupa'dan Orta Asya'ya, Afrika'dan Uzak Doğu'ya üretici ve alıcıları buluşturan güçlü bir ticaret altyapısı."],
        ["Distribütörlük gücü", "LEMKEN ve FIELDKING Türkiye, CNH Cezayir distribütörlüğü; New Holland traktör, iş makinesi ve hassas tarım ürünleri."],
        ["Proje bazlı çözümler", "Agropark kurulumundan filo yenilemeye kadar ölçeğe göre makine seçimi, finansman ve teslim planlaması."],
        ["Lojistik ve satış sonrası", "Gümrük, sevkiyat ve belgelendirme süreçleri; yedek parça, teknik destek ve operatör eğitimi."],
      ]
    : [
        ["International supply network", "A trade infrastructure connecting manufacturers and buyers from Europe to Central Asia, Africa and the Far East."],
        ["Distribution strength", "Turkey distributor of LEMKEN and FIELDKING, Algeria distributor of CNH; New Holland tractors, construction equipment and precision technology."],
        ["Project-based solutions", "From agropark set-up to fleet renewal: machine selection, financing and delivery planning to scale."],
        ["Logistics and after-sales", "Customs, shipping and documentation; spare parts, technical support and operator training."],
      ];

  return (
    <main>
      <HomeHero />

      <div id="icerik" tabIndex={-1}>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "Dört Alan, Tek Tedarik Ortağı. Hectare." : "Four Areas, One Supply Partner. Hectare."}</h2>
              <p className="lede lede--wide">
                {tr
                  ? `Dört kıtada, ${trade.length} ülkede tarım holdingleri, agroparklar ve kiralama şirketleriyle yürüttüğümüz projelerin tamamını başarıyla teslim ettik. Otuz yılı aşkın tecrübeyle tarım ekipmanları, New Holland traktörler ve iş makinelerinde toptan tedarik ile ihracat yapıyor; LEMKEN ve FIELDKING Türkiye, CNH Cezayir distribütörlüklerini yürütüyoruz.`
                  : `Across four continents and ${trade.length} countries, we have delivered every project we took on for agri-food holdings, agroparks and rental companies. With over thirty years of experience we supply and export agricultural equipment, New Holland tractors and construction machinery, and hold the Turkey distributorships of LEMKEN and FIELDKING and the Algeria distributorship of CNH.`}
              </p>
            </div>
            <div className="lane-grid lane-grid-3 lane-grid-4">
              <Link className="lane-panel" href="/urunler">
                <LaneVideo src="/media/lanes/tarim.mp4" poster="/media/video4-poster.jpg" />
                <h3>{tr ? "Tarım Ekipmanları" : "Agricultural Equipment"}</h3>
                <p>
                  {tr
                    ? "Ekimden hasada katalog ürünleri."
                    : "Catalogue equipment from seeding to harvest."}
                </p>
                <span>{tr ? "Kataloğa Git" : "Open Catalogue"}</span>
              </Link>
              <Link className="lane-panel" href="/traktorler">
                <LaneVideo
                  src="/media/lanes/traktor-nh.mp4"
                  poster="/media/lanes/traktor-nh-poster.jpg"
                />
                <h3>{tr ? "Traktörler" : "Tractors"}</h3>
                <p>
                  {tr
                    ? "Kompakt bahçe traktörlerinden yüksek güçlü tarla traktörlerine New Holland serileri."
                    : "New Holland series from compact orchard tractors to high-power field tractors."}
                </p>
                <span>{tr ? "Serileri Gör" : "Browse Series"}</span>
              </Link>
              <Link className="lane-panel" href="/is-makineleri">
                {/* Source: Pexels video 38889069 by 23 Audiovisual, first 5 s (no visible brands)
                    https://www.pexels.com/video/excavator-loading-rocks-at-construction-site-38889069/
                    License: Pexels License (free for commercial use, no attribution required) https://www.pexels.com/license/ */}
                <LaneVideo src="/media/lanes/is-makineleri-v2.mp4" poster="/media/lanes/is-makineleri-v2-poster.jpg" />
                <h3>{tr ? "İş Makineleri" : "Heavy Equipment"}</h3>
                <p>
                  {tr
                    ? `New Holland ${heavyEquipmentCategories.length} ürün grubu, ${heavyModels} model.`
                    : `New Holland: ${heavyEquipmentCategories.length} product groups, ${heavyModels} models.`}
                </p>
                <span>{tr ? "Makineyi Seç" : "Browse Machines"}</span>
              </Link>
              <Link className="lane-panel lane-panel--brands" href="/distributorlukler">
                <div className="lane-panel-media" aria-hidden="true">
                  <Image src={withBase("/media/products/zirkon-side.jpg")} alt="" fill sizes="(max-width: 980px) 100vw, 25vw" />
                </div>
                <h3>{tr ? "Distribütörlükler" : "Distributorships"}</h3>
                <p>
                  {tr
                    ? "LEMKEN ve FIELDKING Türkiye, CNH Cezayir distribütörü."
                    : "Turkey distributor of LEMKEN and FIELDKING, Algeria distributor of CNH."}
                </p>
                <span>{tr ? "Markaları Gör" : "View Brands"}</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="co-figures" aria-label={tr ? "Rakamlarla Hectare" : "Hectare in figures"}>
          <ul className="wrap">
            {figures.map((f) => (
              <li key={f.t}>
                <strong>{f.n}</strong>
                <span>{f.t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section section-muted home-trade" id="projeler">
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "Dünyanın Her Yerinde, Başarıyla Tamamlanan Projeler." : "Projects Around the World, Delivered in Full."}</h2>
              <p className="lede">
                {tr
                  ? `Dört kıtada, ${trade.length} ülkede tarım holdingleri, agroparklar, distribütörler ve kiralama şirketleriyle projeler yürüttük ve hepsini başarıyla tamamladık.`
                  : `On four continents and in ${trade.length} countries we have run projects with agri-food holdings, agroparks, distributors and rental companies, and completed every one of them.`}
              </p>
            </div>
            <ul className="home-featured">
              {featured.map((f) => (
                <li key={f.key}>
                  <p className="home-featured-country">{countryName(lang, f.country!)}</p>
                  <span className="home-featured-logo-box"><PartnerLogo info={f.info} alt="" className="home-featured-logo" /></span>
                  <h3>{f.info.display ?? f.key}</h3>
                  <p className="home-featured-sector">{f.info.sector[lang]}</p>
                  <p>{f.info.text![lang]}</p>
                  <span className="home-featured-badge">{tr ? "✓ Başarıyla tamamlandı" : "✓ Successfully delivered"}</span>
                </li>
              ))}
            </ul>
            <TradeWorldMap />
            <ul className="home-partner-strip">
              {orderedReferences.map((r) => (
                <li key={r.key}>
                  {r.info.website ? (
                    <a href={r.info.website} target="_blank" rel="noopener noreferrer" title={r.name}>
                      {r.info.logo ? <PartnerLogo info={r.info} alt={r.name} className="home-strip-logo" /> : <strong>{r.name}</strong>}
                      <span>{countryName(lang, r.country)}</span>
                    </a>
                  ) : (
                    <>
                      {r.info.logo ? <PartnerLogo info={r.info} alt={r.name} className="home-strip-logo" /> : <strong>{r.name}</strong>}
                      <span>{countryName(lang, r.country)}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <InstitutionalRefs />
            <div className="action-row">
              <Link className="btn btn-dark" href="/kurumsal#ticaret">
                {tr ? "İş Ortaklarımızı Tanıyın" : "Meet Our Partners"}
              </Link>
            </div>
          </div>
        </section>

        <section className="section home-intro">
          <div className="wrap co-about">
            <div className="co-about-copy">
              <p className="corp-eyebrow" lang="en">Hectare AŞ · Hectare Agri</p>
              <h2>
                {tr
                  ? "Tarım ve iş makinelerinde uluslararası ölçekte tedarik ortağınız"
                  : "Your supply partner in agricultural and construction machinery, at international scale"}
              </h2>
              <p>
                {tr
                  ? "İstanbul merkezli Hectare; tarım holdinglerine, agroparklara, distribütörlere ve kiralama şirketlerine dört kıtada makine, traktör ve yedek parça tedarik ediyor. Otuz yılı aşkın sektör tecrübemizi, güçlü üretici ilişkilerimiz ve uluslararası lojistik altyapımızla birleştiriyoruz."
                  : "Istanbul-based Hectare supplies machinery, tractors and spare parts to agri-food holdings, agroparks, distributors and rental companies on four continents, combining over thirty years of experience with strong manufacturer relationships and international logistics."}
              </p>
              <div className="hero-actions">
                <Link className="btn btn-dark" href="/kurumsal">
                  {tr ? "Kurumsal" : "Corporate"}
                </Link>
                <Link className="btn btn-primary" href="/iletisim">
                  {tr ? "Teklif İsteyin" : "Request a Quote"}
                </Link>
              </div>
            </div>
            <ul className="home-strengths">
              {strengths.map(([title, text], i) => (
                <li key={title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ProductionBand />

        <section className="section home-catalog" aria-label={t.productsLink}>
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "Tarım Ekipmanları." : "Agricultural Equipment."}</h2>
              <p className="lede">
                {tr
                  ? "Gruplara göre seçin, modelleri ürün kodlarıyla inceleyin."
                  : "Browse by group and review models with product codes."}
              </p>
            </div>
            {homeGroups.map(({ group, categories }) => (
              <HomeCatalogRail
                key={group}
                groupId={`grup-${group}`}
                groupLabel={groupName(lang, group)}
                categories={categories}
              />
            ))}
          </div>
        </section>

        <section className="section section-muted" aria-label={navName(lang, "/traktorler", "Traktörler")}>
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "New Holland Traktörler." : "New Holland Tractors."}</h2>
              <p className="lede">
                {tr
                  ? "Her ihtiyaca uygun New Holland traktör serileri; modelleri ve teknik özellikleri inceleyin."
                  : "New Holland tractor series for every need; review models and specifications."}
              </p>
            </div>
            <ul className="nh-model-grid nh-model-grid--home">
              {homeTractorSeries.map((item) => (
                <li key={item.slug}>
                  <Link href={`/traktorler/${item.slug}`} className="nh-model-card">
                    <span className="nh-model-card-media">
                      <Image
                        src={withBase(item.image ?? "/media/newholland/tractors/tractors-hero.jpg")}
                        alt=""
                        fill
                        sizes="(max-width: 900px) 50vw, 25vw"
                      />
                    </span>
                    <span className="nh-model-card-body">
                      <span className="nh-model-brand">New Holland</span>
                      <strong>{item.name}</strong>
                      <span className="tile-meta">{t.productCount(item.models.length)}</span>
                      <span className="tile-more">{t.view}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="action-row">
              <Link className="btn btn-dark" href="/traktorler">
                {tr ? "Tüm Traktör Serileri" : "All Tractor Series"}
              </Link>
            </div>
          </div>
        </section>

        <section className="section" aria-label={navName(lang, "/is-makineleri", "İş Makineleri")}>
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "New Holland İş Makineleri." : "New Holland Heavy Equipment."}</h2>
              <p className="lede">
                {tr
                  ? "Kompakt lastikli yükleyicilerden mini paletli ekskavatörlere, tedarik ve ihracat."
                  : "From compact wheel loaders to mini crawler excavators, supply and export."}
              </p>
            </div>
            <ul className="he-machine-grid he-machine-grid--home">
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
                      <span>
                        {item.products.length} {tr ? "model" : "models"}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="action-row">
              <Link className="btn btn-dark" href="/is-makineleri">
                {navName(lang, "/is-makineleri", "İş Makineleri")}
              </Link>
              <Link className="btn btn-primary" href={`/is-makineleri/${heavyEquipmentExport.slug}`}>
                {tr ? "İhracat Ve Sevkiyat" : "Export & Shipping"}
              </Link>
            </div>
          </div>
        </section>

        <section className="section section-muted home-precision">
          <div className="wrap co-about">
            <div className="co-about-media">
              <Image src={withBase("/media/precision/hero.jpg")} alt="" fill sizes="(max-width: 980px) 100vw, 50vw" />
            </div>
            <div className="co-about-copy">
              <p className="corp-eyebrow">New Holland Intelligence™</p>
              <h2>{tr ? "Akıllı tarım ve hassas tarım teknolojileri" : "Smart and precision farming technology"}</h2>
              <p>
                {tr
                  ? "IntelliView™ ekranlar, IntelliSteer® otomatik dümenleme, RTK+ düzeltme sinyalleri, ISOBUS uygulamaları ve FieldOps™ bağlantılı çiftlik platformu. New Holland'ın sunduğu tüm hassas tarım çözümlerini tedarik ediyor, kurulum ve eğitimle destekliyoruz."
                  : "IntelliView™ displays, IntelliSteer® auto-guidance, RTK+ correction, ISOBUS applications and the FieldOps™ connected-farm platform. We supply New Holland's full precision portfolio, with installation and training."}
              </p>
              <ul className="home-precision-list">
                {(tr
                  ? ["1,5 cm'ye varan tekrarlanabilir hassasiyet", "Traktör, biçerdöver, silaj ve balya makinelerinde", "Uzaktan filo ve veri yönetimi"]
                  : ["Repeatable accuracy down to 1.5 cm", "Across tractors, combines, foragers and balers", "Remote fleet and data management"]
                ).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="hero-actions">
                <Link className="btn btn-dark" href="/urunler/akt">
                  {tr ? "Akıllı Tarım Çözümleri" : "Smart Farming Solutions"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <GalleryTeaser />

        <section className="section" id="distributorlukler">
          <div className="wrap">
            <div className="section-head">
              <h2>{tr ? "Distribütörlükler" : "Distributorships"}</h2>
              <p className="lede">
                {tr
                  ? "LEMKEN ve FIELDKING Türkiye, CNH Cezayir distribütörlükleri."
                  : "Turkey distributorships of LEMKEN and FIELDKING; Algeria distributorship of CNH."}
              </p>
            </div>
            <div className="brand-grid brand-grid--3">
              <article className="brand-card">
                <div className="brand-card-media">
                  <Image
                    src={withBase("/media/products/zirkon-side.jpg")}
                    alt="Lemken Zirkon 8"
                    fill
                    sizes="(max-width: 800px) 100vw, 50vw"
                  />
                </div>
                <div className="brand-card-copy">
                  <p className="brand-card-country">{tr ? "Türkiye distribütörü" : "Turkey distributor"}</p>
                  <BrandLogo logo={distLogo.lemken} alt="" className="card-brand-logo" />
                  <h3>LEMKEN</h3>
                  <p>
                    {tr
                      ? "LEMKEN, 240 yılı aşkın süredir faaliyet gösteren bir tarım makineleri markasıdır. Markanın Türkiye distribütörlüğü, 2022 yılından bu yana Hectare AŞ tarafından yürütülmektedir."
                      : "LEMKEN is an agricultural machinery brand with more than 240 years of history. Since 2022, Hectare AŞ has held its Turkey distributorship."}
                  </p>
                  <div className="brand-card-actions">
                    <Link className="btn btn-dark" href="/distributorlukler#lemken">
                      {t.view}
                    </Link>
                    <a className="btn btn-ghost-dark" href="https://lemken.com/en-en/agricultural-machines" target="_blank" rel="noopener noreferrer">
                      {tr ? "Ürün gamı" : "Product range"} ↗
                    </a>
                    <a className="btn btn-ghost-dark" href="https://lemken.com/" target="_blank" rel="noopener noreferrer" lang="en">
                      lemken.com ↗
                    </a>
                  </div>
                </div>
              </article>
              <article className="brand-card">
                <div className="brand-card-media">
                  <Image
                    src={withBase("/media/products/fieldking-mark.jpg")}
                    alt="Fieldking rotovatör"
                    fill
                    sizes="(max-width: 800px) 100vw, 50vw"
                  />
                </div>
                <div className="brand-card-copy">
                  <p className="brand-card-country">{tr ? "Türkiye distribütörü" : "Turkey distributor"}</p>
                  <BrandLogo logo={distLogo.fieldking} alt="" className="card-brand-logo" />
                  <h3>FIELDKING</h3>
                  <p>
                    {tr
                      ? "FIELDKING, 1978 yılında kurulmuş bir tarım ekipmanı üreticisidir. Markanın Türkiye distribütörlüğü, 2022 yılından bu yana Hectare AŞ tarafından yürütülmektedir. ISO 9001:2008 sertifikası FIELDKING’e aittir."
                      : "FIELDKING is an agricultural equipment manufacturer founded in 1978. Since 2022, Hectare AŞ has held its Turkey distributorship. The ISO 9001:2008 certification belongs to FIELDKING."}
                  </p>
                  <div className="brand-card-actions">
                    <Link className="btn btn-dark" href="/distributorlukler#fieldking">
                      {t.view}
                    </Link>
                    <a className="btn btn-ghost-dark" href="https://www.fieldking.com/product-portfolio/" target="_blank" rel="noopener noreferrer">
                      {tr ? "Ürün gamı" : "Product range"} ↗
                    </a>
                    <a className="btn btn-ghost-dark" href="https://www.fieldking.com/" target="_blank" rel="noopener noreferrer" lang="en">
                      fieldking.com ↗
                    </a>
                  </div>
                </div>
              </article>
              <article className="brand-card">
                <div className="brand-card-media">
                  <Image
                    src={withBase("/media/newholland/tractors/tractors-hero.jpg")}
                    alt="New Holland traktör"
                    fill
                    sizes="(max-width: 800px) 100vw, 50vw"
                  />
                </div>
                <div className="brand-card-copy">
                  <p className="brand-card-country">{tr ? "Cezayir distribütörü" : "Algeria distributor"}</p>
                  <BrandLogo logo={distLogo.cnh} alt="" className="card-brand-logo" />
                  <h3>CNH</h3>
                  <p>
                    {tr
                      ? "CNH; New Holland, Case IH ve CASE markalarının sahibi olan küresel tarım ve iş makineleri şirketidir. Markanın Cezayir distribütörlüğü Hectare AŞ tarafından yürütülmektedir."
                      : "CNH is the global agricultural and construction equipment company behind New Holland, Case IH and CASE. Hectare AŞ holds its Algeria distributorship."}
                  </p>
                  <Link className="btn btn-dark" href="/distributorlukler#cnh">
                    {t.view}
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="close-band">
          <div className="wrap">
            <h2>{tr ? "Bir Sonraki Projeniz İçin Hazırız." : "Ready for Your Next Project."}</h2>
            <p>
              {tr
                ? "Filo yenileme, agropark kurulumu, ihracat veya distribütörlük görüşmeleri için kurumsal satış ekibimize ulaşın."
                : "Contact our corporate sales team about fleet renewal, agropark projects, export or distribution."}
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/iletisim">
                {tr ? "Teklif İsteyin" : "Request a Quote"}
              </Link>
              <Link className="btn btn-dark" href="/kurumsal">
                {tr ? "Kurumsal" : "Corporate"}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
