/*
 * Brand facts for the Distributorships page. Every figure below comes from the
 * brand's own official publication; nothing is estimated. Checked 2026-12-14.
 *
 * CNH
 *   - https://www.cnh.com/en-US/Our-Company
 *       history back to 1842; listed on NYSE (CNH)
 *   - https://www.cnh.com/-/media/CNHi/cnhicorporate/Our-Company/About-Us/docs/AtAGlance-A5-300726-v2.pdf
 *       "CNH At A Glance 2026" (figures at end of 2025, US GAAP, per the 10-K):
 *       $18.1B consolidated revenues, 34,000+ full-time employees, 40 manufacturing
 *       plants, 49 R&D centers, $853M R&D spending, commercial presence in ~170 countries;
 *       brands Case IH, New Holland, STEYR, CASE Construction Equipment, New Holland Construction
 *
 * LEMKEN
 *   - https://lemken.com/en-en/company
 *       since 1780; annual turnover €420 million (2024); 2,000 employees worldwide;
 *       1,200 employees at the headquarters in Alpen; traditional family business
 *
 * FIELDKING (Beri Udyog Pvt. Ltd.)
 *   - https://www.fieldking.com/about-us/
 *       established 1978; exports to 108 countries; 3 manufacturing facilities
 *       spanning 160,000 sqm; ISO 9001:2008; head office Karnal, Haryana, India;
 *       product range (rotary tillers, disc harrows, ridgers, trailers, power harrows …)
 *
 * Logos (public/media/logos/), from each brand's own website:
 *   cnh.png / cnh-white.png  https://www.cnh.com/-/media/CNHi/cnhicorporate/Home-Page/media/CNH_RGB-AREA_TransparentBackground.png
 *                            and CNH_WHITE_RGB-AREA_TransparentBackground.png (cnh.com header)
 *   lemken.svg               https://lemken.com/_assets/839f43470577730fdfc90abed7c6b83d/images/Lemken_Logo_TAC_sRGB.svg
 *   fieldking.png            https://www.fieldking.com/images/logo.webp
 *
 * Hectare's own role (confirmed by Hectare): Turkey distributor of LEMKEN and FIELDKING
 * since 2022; Algeria distributor of CNH (no start year stated).
 */

import type { Logo } from "@/lib/partners";

export type Bi = { tr: string; en: string };

export type BrandFact = { value: Bi; label: Bi };

export type Distributorship = {
  id: string;
  name: string;
  logo: Logo;
  country: Bi;
  since?: string;
  origin: Bi;
  image: string;
  imageAlt: Bi;
  tagline: Bi;
  story: Bi[];
  facts: BrandFact[];
  families: Bi[];
  site: { href: string; label: string };
  links?: { href: string; label: Bi }[];
  /** The brand's own product range page (opens in a new tab). */
  range?: { href: string; label: Bi };
  source: Bi;
};

const same = (s: string): Bi => ({ tr: s, en: s });

export const distributorships: Distributorship[] = [
  {
    id: "cnh",
    name: "CNH",
    logo: { src: "/media/logos/cnh.png", dark: "/media/logos/cnh-white.png", width: 719, height: 240 },
    country: { tr: "Cezayir", en: "Algeria" },
    origin: { tr: "Küresel · NYSE: CNH", en: "Global · NYSE: CNH" },
    image: "/media/home/hero-combine.jpg",
    imageAlt: { tr: "New Holland biçerdöver hasatta", en: "New Holland combine harvesting" },
    tagline: {
      tr: "Tarım ve iş makinelerinde dünyanın önde gelen üreticilerinden biri.",
      en: "One of the world's leading agricultural and construction equipment makers.",
    },
    story: [
      {
        tr: "CNH; Case IH, New Holland ve STEYR tarım markalarıyla, CASE ve New Holland Construction iş makinesi markalarını tek çatı altında toplayan, New York Borsası'nda işlem gören küresel bir şirkettir. Kökleri 1842'ye uzanır; traktör, biçerdöver, iş makinesi ve hassas tarım teknolojilerinde sektörün öncü isimlerini bünyesinde barındırır.",
        en: "CNH is a global company listed on the New York Stock Exchange, bringing together the agricultural brands Case IH, New Holland and STEYR and the construction brands CASE and New Holland Construction. Its roots go back to 1842, and it gathers pioneering names in tractors, combines, construction equipment and precision farming.",
      },
      {
        tr: "Hectare AŞ, CNH'nin Cezayir distribütörüdür. Bu yetkiyle New Holland traktörlerini, biçerdöverlerini, iş makinelerini ve hassas tarım çözümlerini Cezayir pazarına üreticinin standartlarında ulaştırıyoruz.",
        en: "Hectare AŞ is the Algeria distributor of CNH. Under this mandate we bring New Holland tractors, combines, construction equipment and precision farming solutions to the Algerian market to the manufacturer's standards.",
      },
    ],
    facts: [
      { value: { tr: "18,1 milyar $", en: "$18.1 billion" }, label: { tr: "Konsolide gelir (2025)", en: "Consolidated revenues (2025)" } },
      { value: same("34.000+"), label: { tr: "Tam zamanlı çalışan", en: "Full-time employees" } },
      { value: same("~170"), label: { tr: "Ülkede ticari varlık", en: "Countries with commercial presence" } },
      { value: same("40"), label: { tr: "Üretim tesisi", en: "Manufacturing plants" } },
      { value: same("49"), label: { tr: "Ar-Ge merkezi", en: "R&D centres" } },
      { value: same("1842"), label: { tr: "Köklerin uzandığı yıl", en: "Heritage dating back to" } },
    ],
    families: [
      { tr: "New Holland traktörler", en: "New Holland tractors" },
      { tr: "Biçerdöver ve hasat makineleri", en: "Combines and harvesting equipment" },
      { tr: "Yükleyici, ekskavatör ve kompakt iş makineleri", en: "Loaders, excavators and compact equipment" },
      { tr: "Hassas tarım ve otomatik dümenleme", en: "Precision farming and auto-guidance" },
      { tr: "Orijinal yedek parça", en: "Genuine spare parts" },
    ],
    site: { href: "https://www.cnh.com/", label: "cnh.com" },
    links: [
      { href: "/traktorler", label: { tr: "Traktörler", en: "Tractors" } },
      { href: "/is-makineleri", label: { tr: "İş Makineleri", en: "Construction Equipment" } },
      { href: "/urunler/akt", label: { tr: "Akıllı Tarım", en: "Smart Farming" } },
    ],
    source: {
      tr: "Kaynak: cnh.com, “CNH At A Glance 2026” (2025 yıl sonu verileri).",
      en: "Source: cnh.com, “CNH At A Glance 2026” (year-end 2025 figures).",
    },
  },
  {
    id: "lemken",
    name: "LEMKEN",
    logo: { src: "/media/logos/lemken.svg", width: 283, height: 43 },
    country: { tr: "Türkiye", en: "Turkey" },
    since: "2022",
    origin: { tr: "Alpen, Almanya · 1780'den beri", en: "Alpen, Germany · since 1780" },
    image: "/media/products/zirkon-8.jpg",
    imageAlt: { tr: "LEMKEN Zirkon rotatif tırmık tarlada", en: "LEMKEN Zirkon power harrow in the field" },
    tagline: {
      tr: "240 yılı aşkın Alman mühendisliği; toprak işleme ve ekimde referans marka.",
      en: "More than 240 years of German engineering; a reference in tillage and seeding.",
    },
    story: [
      {
        tr: "1780'de Almanya'nın Alpen kasabasında kurulan LEMKEN, geleneksel bir aile şirketinin değerlerini küresel bir oyuncunun süreçleriyle birleştirir. Pulluk, kültivatör, diskli tırmık, rotatif tırmık, ekim makineleri, bitki koruma ve çapalama makinelerinde dünyanın dört bir yanındaki çiftçilere çözüm üretir.",
        en: "Founded in 1780 in Alpen, Germany, LEMKEN combines the values of a traditional family business with the processes of a global player. It builds ploughs, cultivators, disc harrows, power harrows, seed drills, crop protection and hoeing machines for farmers around the world.",
      },
      {
        tr: "Hectare AŞ, 2022'den bu yana LEMKEN'in Türkiye distribütörüdür.",
        en: "Hectare AŞ has been the Turkey distributor of LEMKEN since 2022.",
      },
    ],
    facts: [
      { value: same("1780"), label: { tr: "Kuruluş yılı", en: "Founded" } },
      { value: { tr: "420 milyon €", en: "€420 million" }, label: { tr: "Yıllık ciro (2024)", en: "Annual turnover (2024)" } },
      { value: same("2.000"), label: { tr: "Dünya genelinde çalışan", en: "Employees worldwide" } },
      { value: same("1.200"), label: { tr: "Alpen merkezde çalışan", en: "Employees at Alpen headquarters" } },
    ],
    families: [
      { tr: "Pulluklar", en: "Ploughs" },
      { tr: "Kültivatör ve diskli tırmıklar", en: "Cultivators and disc harrows" },
      { tr: "Rotatif tırmıklar", en: "Power harrows" },
      { tr: "Ekim makineleri", en: "Seed drills" },
      { tr: "Bitki koruma ve çapalama", en: "Crop protection and hoeing" },
    ],
    site: { href: "https://lemken.com/", label: "lemken.com" },
    range: { href: "https://lemken.com/en-en/agricultural-machines", label: { tr: "LEMKEN ürün gamı", en: "LEMKEN product range" } },
    links: [{ href: "/urunler", label: { tr: "Ürün kataloğu", en: "Product catalogue" } }],
    source: {
      tr: "Kaynak: lemken.com, Şirket sayfası.",
      en: "Source: lemken.com, Company page.",
    },
  },
  {
    id: "fieldking",
    name: "FIELDKING",
    logo: { src: "/media/logos/fieldking.png", width: 799, height: 186 },
    country: { tr: "Türkiye", en: "Turkey" },
    since: "2022",
    origin: { tr: "Karnal, Hindistan · 1978'den beri", en: "Karnal, India · since 1978" },
    image: "/media/products/fieldking-mark.jpg",
    imageAlt: { tr: "FIELDKING rotovatör", en: "FIELDKING rotary tiller" },
    tagline: {
      tr: "108 ülkeye ihracat yapan, Hindistan'ın önde gelen tarım ekipmanı üreticisi.",
      en: "A leading Indian farm-equipment maker exporting to 108 countries.",
    },
    story: [
      {
        tr: "Beri Udyog Pvt. Ltd. bünyesinde 1978'de kurulan FIELDKING; rotovatör, diskli tırmık, sırt yapıcı, römork, rotatif tırmık, arazi tesviye makinesi ve çok sayıda toprak işleme ekipmanını üç modern üretim tesisinde üretir. ISO 9001 kalite yönetim sistemiyle sertifikalıdır.",
        en: "Founded in 1978 under Beri Udyog Pvt. Ltd., FIELDKING builds rotary tillers, disc harrows, ridgers, trailers, power harrows, land levellers and a wide range of tillage equipment in three modern manufacturing facilities. It is certified to the ISO 9001 quality management system.",
      },
      {
        tr: "Hectare AŞ, 2022'den bu yana FIELDKING'in Türkiye distribütörüdür.",
        en: "Hectare AŞ has been the Turkey distributor of FIELDKING since 2022.",
      },
    ],
    facts: [
      { value: same("1978"), label: { tr: "Kuruluş yılı", en: "Founded" } },
      { value: same("108"), label: { tr: "İhracat yapılan ülke", en: "Export countries" } },
      { value: same("3"), label: { tr: "Üretim tesisi", en: "Manufacturing facilities" } },
      { value: { tr: "160.000 m²", en: "160,000 m²" }, label: { tr: "Üretim alanı", en: "Production area" } },
    ],
    families: [
      { tr: "Rotovatörler", en: "Rotary tillers" },
      { tr: "Diskli tırmık ve diskli sırt yapıcılar", en: "Disc harrows and disc ridgers" },
      { tr: "Rotatif tırmık ve ripper", en: "Power harrows and rippers" },
      { tr: "Damperli römorklar", en: "Tipping trailers" },
      { tr: "Arazi tesviye ve çukur açma", en: "Land levellers and post-hole diggers" },
    ],
    site: { href: "https://www.fieldking.com/", label: "fieldking.com" },
    range: { href: "https://www.fieldking.com/product-portfolio/", label: { tr: "FIELDKING ürün gamı", en: "FIELDKING product range" } },
    links: [{ href: "/urunler", label: { tr: "Ürün kataloğu", en: "Product catalogue" } }],
    source: {
      tr: "Kaynak: fieldking.com, Hakkımızda sayfası.",
      en: "Source: fieldking.com, About Us page.",
    },
  },
];
