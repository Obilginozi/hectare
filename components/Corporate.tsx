"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { BrandLogo, PartnerLogo } from "@/components/BrandLogo";
import { CorpCta } from "@/components/CorpCta";
import { faq } from "@/lib/faq";
import { distributorships } from "@/lib/distributorships";
import { PageHeader } from "@/components/PageHeader";
import { InstitutionalRefs } from "@/components/InstitutionalRefs";
import { TradeWorldMap } from "@/components/TradeWorldMap";
import { useLocale } from "@/components/Locale";
import { agriProducts } from "@/lib/agri-products";
import { trade } from "@/lib/content";
import { countryName } from "@/lib/i18n";
import { tractorModelCount } from "@/lib/newholland";
import { partnerOf } from "@/lib/partners";
import { withBase } from "@/lib/paths";

export function Corporate() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const named = trade.filter((item) => item.works.length > 0);
  const places = trade.filter((item) => item.works.length === 0);
  const partnerCount = named.reduce((sum, item) => sum + item.works.length, 0);

  const figures = [
    { n: "30+", t: tr ? "Yıllık sektör tecrübesi" : "Years in the sector" },
    { n: "10+", t: tr ? "Yıllık uluslararası ticaret" : "Years of international trade" },
    { n: String(trade.length), t: tr ? "Ülkede ticari faaliyet" : "Countries traded with" },
    { n: `${partnerCount}+`, t: tr ? "Kurumsal iş ortağı" : "Corporate partners" },
    { n: String(agriProducts.length + tractorModelCount), t: tr ? "Ürün ve model portföyü" : "Products and models" },
  ];

  const areas = [
    {
      href: "/urunler",
      image: "/media/video5-poster.jpg",
      title: tr ? "Tarım makineleri" : "Agricultural machinery",
      text: tr
        ? "Toprak işlemeden hasada ve hayvancılığa 19 kategoride, Hectare teknik föylü 130 ürün."
        : "130 products with Hectare datasheets in 19 categories, from tillage to harvest and livestock.",
    },
    {
      href: "/traktorler",
      image: "/media/video2-poster.jpg",
      title: tr ? "New Holland traktörler" : "New Holland tractors",
      text: tr
        ? "Kompakt bahçe traktörlerinden 440 hp tarla traktörlerine kadar tüm seriler."
        : "Every range, from compact orchard tractors to 440 hp field tractors.",
    },
    {
      href: "/is-makineleri",
      image: "/media/newholland/construction/construction-hero-b115d.jpg",
      title: tr ? "İş makineleri" : "Construction equipment",
      text: tr
        ? "Lastikli yükleyiciler, ekskavatörler ve kompakt makinelerde tedarik ve ihracat."
        : "Supply and export of wheel loaders, excavators and compact machines.",
    },
    {
      href: "/urunler/akt",
      image: "/media/precision/hero.jpg",
      title: tr ? "Hassas tarım" : "Precision farming",
      text: tr
        ? "Otomatik dümenleme, GNSS, ISOBUS ve FieldOps™ ile bağlantılı çiftlik çözümleri."
        : "Auto-steering, GNSS, ISOBUS and FieldOps™ connected-farm solutions.",
    },
  ];

  const process = tr
    ? [
        ["İhtiyaç analizi", "İşletmenin ölçeğini, arazi koşullarını ve kullanım amacını birlikte değerlendiriyoruz."],
        ["Kaynak ve teklif", "Üretici ağımızdan doğru modeli, rekabetçi fiyat ve teslim koşullarıyla öneriyoruz."],
        ["Lojistik ve gümrük", "Ulusal ve uluslararası sevkiyatı, belgelendirme ve gümrük süreçleriyle yönetiyoruz."],
        ["Satış sonrası", "Yedek parça, teknik destek ve eğitimle makinenin ömrü boyunca yanınızdayız."],
      ]
    : [
        ["Needs analysis", "We assess farm scale, field conditions and intended use together."],
        ["Sourcing and quotation", "We propose the right model from our manufacturer network at competitive price and terms."],
        ["Logistics and customs", "We manage domestic and international shipping with documentation and customs."],
        ["After-sales", "Spare parts, technical support and training for the life of the machine."],
      ];

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "Kurumsal" : "Corporate" }]}
        eyebrow="Hectare AŞ · Hectare Agri"
        eyebrowLang="en"
        title={tr ? "Kurumsal" : "Corporate"}
        lede={
          tr
            ? "Otuz yılı aşkın sektör tecrübesi ve dört kıtaya uzanan ticaret ağıyla tarım ve iş makinelerinde güvenilir tedarik ortağı."
            : "A trusted supply partner in agricultural and construction machinery, with over thirty years of experience and a trade network across four continents."
        }
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Ülke" : "Countries"}</dt>
              <dd>{trade.length}</dd>
            </div>
            <div>
              <dt>{tr ? "Tecrübe" : "Experience"}</dt>
              <dd>30+</dd>
            </div>
          </dl>
        }
      />

      <section className="corp-section">
        <div className="wrap co-about">
          <div className="co-about-media">
            <Image src={withBase("/media/facility/campus-aerial.jpg")} alt="" fill sizes="(max-width: 980px) 100vw, 50vw" />
          </div>
          <div className="co-about-copy">
            <p className="corp-eyebrow">{tr ? "Hakkımızda" : "About us"}</p>
            <h2>
              {tr
                ? "Doğru makineyi, doğru koşullarla, dünyanın neresinde olursa olsun"
                : "The right machine, on the right terms, wherever it is needed"}
            </h2>
            {(tr
              ? [
                  "Hectare AŞ; tarım makineleri, traktörler, iş makineleri ve yedek parça alanlarında toptan tedarik ve dış ticaret yapan bir İstanbul şirketidir. Otuz yılı aşkın sektörel birikimimizi, Hectare Agri bünyesinde on yılı aşkın uluslararası ticaret deneyimimizle birleştiriyoruz.",
                  "Avrupa, Kafkasya, Orta Asya, Orta Doğu, Afrika ve Uzak Doğu'da 24 ülkede tarım holdingleri, agroparklar, distribütörler ve ekipman kiralama şirketleriyle çalışıyoruz. LEMKEN ve FIELDKING markalarının Türkiye, CNH'nin ise Cezayir distribütörlüğünü yürütüyor; New Holland traktör, iş makinesi ve hassas tarım ürünlerini tedarik ediyoruz.",
                ]
              : [
                  "Hectare AŞ is an Istanbul company in wholesale supply and foreign trade of agricultural machinery, tractors, construction equipment and spare parts. We combine more than thirty years of sector expertise with over a decade of international trade under Hectare Agri.",
                  "We work with agri-food holdings, agroparks, distributors and equipment rental companies in 24 countries across Europe, the Caucasus, Central Asia, the Middle East, Africa and the Far East. We are the Turkey distributor of LEMKEN and FIELDKING and the Algeria distributor of CNH, and we supply New Holland tractors, construction equipment and precision technology.",
                ]
            ).map((p) => (
              <p key={p}>{p}</p>
            ))}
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

      <section className="corp-section">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Faaliyet alanlarımız" : "What we do"}</h2>
            <p>
              {tr
                ? "Tarlanın ihtiyaç duyduğu her makine, tek bir tedarik ortağından."
                : "Every machine a farm needs, from a single supply partner."}
            </p>
          </div>
          <ul className="corp-grid corp-grid--4">
            {areas.map((a) => (
              <li key={a.href}>
                <Link className="corp-card" href={a.href}>
                  <span className="corp-card-media">
                    <Image src={withBase(a.image)} alt="" fill sizes="(max-width: 980px) 50vw, 25vw" />
                  </span>
                  <span className="corp-card-body">
                    <span className="corp-card-title">{a.title}</span>
                    <span className="corp-card-text">{a.text}</span>
                    <span className="corp-card-foot">
                      <span>{tr ? "İncele" : "Explore"}</span>
                      <span className="corp-arrow" aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="corp-section corp-section--muted">
        <div className="wrap corp-two">
          <article className="corp-panel co-statement">
            <p className="corp-eyebrow">{tr ? "Vizyonumuz" : "Our vision"}</p>
            <h3>{tr ? "Tedarikte ilk tercih edilen iş ortağı olmak" : "To be the preferred partner in supply"}</h3>
            <p>
              {tr
                ? "Tarım ve iş makineleri sektöründe müşterilerimizin ihtiyaç duyduğu ürünlere kolayca ulaşabildiği, alternatifleri karşılaştırabildiği ve güvenle satın alma kararı verebildiği en müşteri odaklı tedarik şirketi olmak."
                : "To be the most customer-focused supply company, where customers can reach the products they need, compare alternatives and buy with confidence."}
            </p>
          </article>
          <article className="corp-panel co-statement">
            <p className="corp-eyebrow">{tr ? "Misyonumuz" : "Our mission"}</p>
            <h3>{tr ? "En doğru ürünü, en uygun koşullarda erişilebilir kılmak" : "To make the right product accessible on the right terms"}</h3>
            <p>
              {tr
                ? "Geniş tedarik ağımız, uluslararası ticaret deneyimimiz ve rekabetçi fiyat politikamızla müşterilerimize ekonomik, kaliteli ve sürdürülebilir tedarik çözümleri sunmak."
                : "To offer economical, high-quality and sustainable supply through our network, international trade experience and competitive pricing."}
            </p>
          </article>
        </div>
      </section>

      <section className="corp-section">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Nasıl çalışıyoruz" : "How we work"}</h2>
          </div>
          <ol className="co-process">
            {process.map(([title, text], i) => (
              <li key={title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="corp-section corp-section--muted" id="markalar">
        <div className="wrap">
          <div className="corp-section-head">
            <h2>{tr ? "Markalar ve distribütörlükler" : "Brands and distributorships"}</h2>
            <p>
              {tr
                ? "Hectare AŞ, LEMKEN ve FIELDKING markalarının Türkiye, CNH'nin ise Cezayir distribütörlüğünü yürütmektedir."
                : "Hectare AŞ holds the Turkey distributorships of LEMKEN and FIELDKING and the Algeria distributorship of CNH."}
            </p>
          </div>
          <div className="corp-two corp-two--3">
            {[
              {
                name: "LEMKEN",
                image: "/media/products/zirkon-side.jpg",
                text: tr
                  ? "1780'den bu yana faaliyet gösteren Alman tarım makineleri markası. Toprak işleme, ekim ve bitki koruma çözümleri. Türkiye distribütörlüğü 2022'den bu yana Hectare AŞ'dedir."
                  : "German agricultural machinery brand since 1780: tillage, seeding and crop protection. Hectare AŞ has held its Turkey distributorship since 2022.",
              },
              {
                name: "FIELDKING",
                image: "/media/products/fieldking-mark.jpg",
                text: tr
                  ? "1978'de kurulmuş tarım ekipmanı üreticisi. Türkiye distribütörlüğü 2022'den bu yana Hectare AŞ'dedir. ISO 9001:2008 sertifikası FIELDKING'e aittir."
                  : "Agricultural equipment manufacturer founded in 1978. Hectare AŞ has held its Turkey distributorship since 2022. The ISO 9001:2008 certificate belongs to FIELDKING.",
              },
              {
                name: "CNH",
                image: "/media/newholland/tractors/tractors-hero.jpg",
                text: tr
                  ? "New Holland, Case IH ve CASE markalarının sahibi olan küresel tarım ve iş makineleri şirketi. Cezayir distribütörlüğü Hectare AŞ'dedir."
                  : "Global agricultural and construction equipment company behind New Holland, Case IH and CASE. Hectare AŞ holds its Algeria distributorship.",
              },
            ].map((b) => (
              <article key={b.name} className="corp-panel co-brand">
                <div className="co-brand-media">
                  <Image src={withBase(b.image)} alt={b.name} fill sizes="(max-width: 800px) 100vw, 40vw" />
                </div>
                <div>
                  {distributorships.find((d) => d.name === b.name) ? (
                    <BrandLogo logo={distributorships.find((d) => d.name === b.name)!.logo} alt="" className="card-brand-logo" />
                  ) : null}
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="ds-more">
            <Link className="btn btn-dark" href="/distributorlukler">
              {tr ? "Distribütörlüklerimizi inceleyin" : "Explore our distributorships"}
            </Link>
          </p>
        </div>
      </section>

      <section className="corp-section" id="ticaret">
        <div className="wrap">
          <div className="corp-section-head">
            <p className="corp-eyebrow" lang="en">Hectare Agri</p>
            <h2>{tr ? "Uluslararası ticaret ağımız" : "Our international trade network"}</h2>
            <p>
              {tr
                ? "24 ülkede tarım holdingleri, agroparklar, distribütörler ve kiralama şirketleriyle ticaret yapıyoruz. Şirket kartlarını görmek için isimlerin üzerine gelin."
                : "We trade with agri-food holdings, agroparks, distributors and rental companies in 24 countries. Hover over a name to see its card."}
            </p>
          </div>

          <TradeWorldMap />

          <ul className="co-network">
            {named.map((item) => (
              <li key={item.country}>
                <h3>{countryName(lang, item.country)}</h3>
                <ul className="co-partners">
                  {item.works.map((name) => {
                    const info = partnerOf(name);
                    const shown = info.display ?? name;
                    const id = `partner-${shown.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                    return (
                      <li key={name} className="co-partner">
                        <button type="button" className="co-partner-name" aria-describedby={id}>
                          {shown}
                        </button>
                        <div className="co-partner-card" role="tooltip" id={id}>
                          <p className="co-partner-country">{countryName(lang, item.country)}</p>
                          <PartnerLogo info={info} alt="" className="card-partner-logo" />
                          <h4>{shown}</h4>
                          <p className="co-partner-sector">{info.sector[lang]}</p>
                          <p>
                            {info.text
                              ? info.text[lang]
                              : tr
                                ? `${countryName(lang, item.country)} pazarında Hectare Agri ticaret ağında yer alan kurumsal iş ortağı.`
                                : `Corporate partner in Hectare Agri's network in ${countryName(lang, item.country)}.`}
                          </p>
                          {info.website ? (
                            <a href={info.website} target="_blank" rel="noopener noreferrer">
                              {info.website.replace(/^https?:\/\//, "")} ↗
                            </a>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>

          {places.length ? (
            <div className="co-other">
              <p className="corp-aside-title">{tr ? "Ticaret yapılan diğer ülkeler" : "Other countries traded with"}</p>
              <ul>
                {places.map((item) => (
                  <li key={item.country}>{countryName(lang, item.country)}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <InstitutionalRefs />
        </div>
      </section>

      <section className="corp-section corp-section--muted" id="sss">
        <div className="wrap corp-split">
          <div className="corp-section-head">
            <h2>{tr ? "Sık sorulan sorular" : "Frequently asked questions"}</h2>
          </div>
          <dl className="co-faq">
            {faq(lang).map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CorpCta
        title={{ tr: "Projeniz için bizimle çalışın", en: "Work with us on your project" }}
        text={{
          tr: "Filo yenileme, ihracat veya distribütörlük görüşmeleri için kurumsal satış ekibimize ulaşın.",
          en: "Contact our corporate sales team about fleet renewal, export or distribution.",
        }}
      />
    </>
  );
}
