/**
 * Short profiles for the companies Hectare trades with (shown as hover cards on Kurumsal).
 * Only verified facts; add text / website when confirmed by Hectare.
 *
 * Logos (public/media/logos/), each taken from the company's own website, 2026-12-14:
 *   azersun.svg     https://www.azersun.com/logo.svg (site header; anniversary version, kept but no longer used)
 *   agromila*.png   https://agromila.com/ header logo (dark and light versions served by the site)
 *   gtgroup.png     https://gtgroup.ge/en header logo
 *   animex.png      https://static.animex.bg/images/animex_logo.png (animex.bg header)
 *   kmrent.png      https://kmrent.pl/wp-content/uploads/2019/09/kmrent_logo_small.png (kmrent.pl header)
 *   lemken.svg      https://lemken.com/_assets/.../images/Lemken_Logo_TAC_sRGB.svg (lemken.com header)
 *   fieldking.png   https://www.fieldking.com/images/logo.webp (fieldking.com header)
 *
 * Logos supplied by Hectare (sent by the company, 2026-12-14; white backgrounds made transparent).
 * No larger or vector version of the same logo was found on an official site for these:
 *   azersun-hectare.png, afgan-holding.png, aqropark-azerbaycan.png (Ağsu Agropark),
 *   copenhagen-global.png, tomar.png, prime-cotton.png (colour), and mkt.png / niab.png (kept as tiles with
 *   their own background).
 * Same logos, taken in higher quality from the companies' own sites, 2026-12-14:
 *   jics.png               https://www.jics.or.jp/images/jics-logo.png (601 px; Hectare's copy was 207 px)
 *   aqromarket-servis.png  https://agromarket.az/wp-content/uploads/2023/01/aq.png (transparent)
 *   prime-cotton-white.svg https://www.primecotton.az/_next/static/media/logo.0gxrtui3x26xy.svg
 *                          (site header, white vector; used on dark backgrounds)
 *   rbauto-white.png       https://www.rbauto.ru/upload/webp/100/local/templates/rbauto-common/images/RBA-Logo-1993-White-810x110.webp
 *                          (site header, white; rbauto.png is the same logo on a dark tile for light backgrounds)
 * Correction from Hectare (2026-12-14): the grey/orange logo first filed as mkt.png belongs to AMET
 *   (Azerbaijan); MKT and Prime Cotton are the same company (one entry, shown as Prime Cotton).
 *   amet.png               https://www.ametsolution.com/images/logo/logo.png (512 px, site header)
 *   futurebud.png          https://www.futurebud.co.jp/favicon/apple-touch-icon.png (180 px; the largest
 *                          version the site serves, white made transparent; header logo is only 53 px)
 *   agrohol.png            https://agrohol.com/wp-content/uploads/2017/07/logo_agrohol-4-Converted.png (official site
 *                          header logo, via the Internet Archive; agrohol.com itself currently shows a WordPress error)
 *   tomar.svg / -white     https://tomar.info.pl/wp-content/uploads/2020/10/LOGO_NOWE_SVG.svg and STOPKA_LOGO-02.svg
 *   niab-site.png          https://niab.az/assets/custom/images/logo.png (NIAB MMC)
 * Websites found 2026-12-14: Copenhagen Global is part of Copenhagen Group (cphgroup.com, same star logo).
 * No official website found: Ağsu Agropark, Afgan Holding, Top Field (Facebook page only).
 *   altair.png             https://altair-ak.ru/local/templates/main/images/logo.png (ГК «Альтаир», confirmed by Hectare)
 * Institutional references (emblems from official government sites):
 *   gov-sierra-leone.png   https://maf.gov.sl/wp-content/uploads/2026/06/cropped-pngegg.png (national coat of arms)
 *   gov-chad.png           https://presidence.td/wp-content/uploads/2020/10/logoTchad-1.png (national coat of arms)
 *   gov-mauritania.png     national emblem cropped from https://www.agriculture.gov.mr/sites/default/files/2024-08/mdr22024.png
 * Added 2026-12-14 from the sites Hectare named (or found by search and checked against name + country):
 *   tpas.svg               https://www.tpas.ru/img/Logo.svg (ГК «Техпортавтосервис», replaces "St. Petersburg İllia")
 *   pj-condellis.svg       https://www.pjc.gr/wp-content/themes/vg-twig/assets/img/logo.svg + logo--text.svg (joined)
 *   alcar.svg              https://www.alcarsrl.it/wp-content/uploads/2016/04/alcar_logo_sticky-1.svg
 *   imac.png               https://imac-rondelli.it/wp-content/uploads/thegem/logos/logo_ac3b7e0d3f8f829388d879b9effed0ae_2x.png
 *                          (40th-anniversary badge cropped off)
 *   utirom.png / -white    https://utirom.ro/wp-content/uploads/2024/02/utirom.png-1-1.webp and the site's white header logo
 *   smirlakis.svg          https://www.smirlakis.gr/logo.svg
 *   united-industrial.svg  https://unitedindustrial.ru/i/t/Logo.svg
 *   bestkop.png            https://www.bestkop.pl/images/logo.png (only size the site serves)
 *   rold.png / -white      https://www.roldmaskinhandel.dk/wp-content/uploads/2019/11/RMH-LOGO-lille.png and RMH-LOGO-hvid2
 *   topfield.png           Facebook page og:image of facebook.com/topfield.palestint (round crop)
 */
export type Logo = {
  src: string;
  width: number;
  height: number;
  /** Light-on-dark version served by the company. */
  dark?: string;
  /** On dark backgrounds show as-is (badge-style logos with their own background). */
  keep?: boolean;
};

export type PartnerInfo = {
  display?: string;
  sector: { tr: string; en: string };
  text?: { tr: string; en: string };
  website?: string;
  logo?: Logo;
  /** A second logo shown beside the first (a brand of the same partner). */
  extraLogo?: Logo & { alt: string };
};

const l = (tr: string, en: string) => ({ tr, en });

const trade = l("Ticari iş ortağı", "Trade partner");

export const partnerInfo: Record<string, PartnerInfo> = {
  TPAS: {
    display: "TPAS (Техпортавтосервис)",
    sector: l("İş ve yol makineleri bayisi", "Construction and road machinery dealer"),
    text: l(
      "St. Petersburg merkezli ГК «Техпортавтосервис»; 2020'den bu yana SANY'nin resmi bayisi.",
      "St Petersburg-based group TehPortAvtoServis; an official SANY dealer since 2020.",
    ),
    website: "https://www.tpas.ru",
    logo: { src: "/media/logos/tpas.svg", width: 239, height: 29 },
  },
  "PJ Condellis SA": {
    sector: trade,
    website: "https://www.pjc.gr",
    logo: { src: "/media/logos/pj-condellis.svg", width: 590, height: 80 },
  },
  Alcar: {
    display: "Alcar Srl",
    sector: l("Tarım makineleri yedek parçaları", "Agricultural machinery spare parts"),
    website: "https://www.alcarsrl.it",
    logo: { src: "/media/logos/alcar.svg", width: 124, height: 39 },
  },
  "IMAC Rondelli": {
    sector: l("Patates ve soğan makineleri üreticisi", "Potato and onion machinery manufacturer"),
    text: l(
      "Budrio (Bologna) merkezli; 40 yılı aşkın süredir İtalya'da patates ve soğan hasat, dikim ve bakım makineleri tasarlar ve üretir.",
      "Based in Budrio (Bologna); has designed and built potato and onion harvesting, planting and care machinery in Italy for over 40 years.",
    ),
    website: "https://imac-rondelli.it",
    logo: { src: "/media/logos/imac.png", width: 400, height: 121 },
  },
  Smirlakis: {
    sector: l("Tarım makineleri", "Agricultural machinery"),
    website: "https://www.smirlakis.gr",
    logo: { src: "/media/logos/smirlakis.svg", width: 255, height: 45 },
  },
  "United Industrial": {
    sector: l("Tarım makineleri distribütörü", "Agricultural machinery distributor"),
    text: l(
      "Rusya'da Case IH, New Holland ve McCormick tarım makinelerinin distribütörü; orijinal yedek parça tedariki yapar.",
      "Distributor of Case IH, New Holland and McCormick agricultural equipment in Russia, with original spare parts supply.",
    ),
    website: "https://unitedindustrial.ru",
    logo: { src: "/media/logos/united-industrial.svg", width: 1405, height: 378 },
  },
  Bestkop: {
    sector: l("İş makineleri satışı", "Construction machinery sales"),
    website: "https://www.bestkop.pl",
    logo: { src: "/media/logos/bestkop.png", width: 178, height: 28 },
  },
  "Rold Maskinhandel": {
    sector: l("İkinci el makine satışı ve kiralama", "Used machinery sales and rental"),
    website: "https://www.roldmaskinhandel.dk",
    logo: { src: "/media/logos/rold.png", dark: "/media/logos/rold-white.png", width: 483, height: 300 },
  },
  "FutureBud International": {
    sector: trade,
    website: "https://www.futurebud.co.jp/en/",
    logo: { src: "/media/logos/futurebud.png", width: 166, height: 180, keep: true },
  },
  Agrohol: {
    display: "Agrohol (Агрохол)",
    sector: l("Tarım makineleri ticaret ve servis", "Agricultural machinery trade and repair"),
    text: l(
      "Bulgaristan'ın Dobriç kentinde tarım makineleri ticareti ve tamiri yapan iş ortağımız.",
      "Our partner for agricultural machinery trade and repair in Dobrich, Bulgaria.",
    ),
    website: "https://www.facebook.com/Agrohol",
    logo: { src: "/media/logos/agrohol.png", width: 200, height: 60 },
  },
  "Top Field Agricultural Co": {
    sector: trade,
    website: "https://www.facebook.com/topfield.palestint",
    logo: { src: "/media/logos/topfield.png", width: 300, height: 300, keep: true },
  },
  "Afqan Grup": {
    display: "Afgan Holding",
    sector: trade,
    logo: { src: "/media/logos/afgan-holding.png", width: 154, height: 96 },
  },
  Niap: {
    display: "NİAB",
    sector: trade,
    website: "https://niab.az",
    logo: { src: "/media/logos/niab-site.png", width: 417, height: 505, keep: true },
  },
  // Source: https://agromarket.az/ (company profile, founded 2014)
  "Aqromarket Servis": {
    sector: l("Sulama sistemleri ve tarım girdileri", "Irrigation systems and farm inputs"),
    text: l(
      "2014'te kurulan Azerbaycan şirketi; pivot, damla ve yağmurlama sulama sistemlerinin projelendirme, satış, kurulum ve servisinin yanında tarım ilacı, tohum ve tarım ekipmanı satışı yapar.",
      "Azerbaijani company founded in 2014; designs, sells, installs and services pivot, drip and sprinkler irrigation systems, and sells crop protection products, seed and farm equipment.",
    ),
    website: "https://agromarket.az",
    logo: { src: "/media/logos/aqromarket-servis.png", width: 249, height: 109 },
  },
  Tomar: {
    sector: trade,
    website: "https://tomar.info.pl",
    logo: { src: "/media/logos/tomar.svg", dark: "/media/logos/tomar-white.svg", width: 384, height: 96 },
  },
  "RB Auto": {
    display: "RBA",
    sector: trade,
    website: "https://www.rbauto.ru",
    logo: { src: "/media/logos/rbauto.png", dark: "/media/logos/rbauto-white.png", width: 840, height: 138 },
  },
  "Copenhagen Global": {
    sector: trade,
    website: "https://www.cphgroup.com/groups/cphglobal",
    logo: { src: "/media/logos/copenhagen-global.png", width: 314, height: 66 },
  },
  Cigs: {
    display: "JICS",
    sector: trade,
    website: "https://www.jics.or.jp",
    logo: { src: "/media/logos/jics.png", width: 601, height: 159 },
  },
  Azersun: {
    sector: l("Tarım ve gıda holdingi", "Agri-food holding"),
    text: l(
      "Azerbaycan'ın en büyük özel sektör gruplarından; tarım, gıda, perakende, lojistik ve inşaat dahil sekiz sektörde faaliyet gösterir ve ülke genelinde agroparklar işletir.",
      "One of Azerbaijan's largest private groups, active in eight sectors including agriculture, food, retail, logistics and construction, and operating agroparks nationwide.",
    ),
    website: "https://www.azersun.com",
    logo: { src: "/media/logos/azersun-hectare.png", width: 321, height: 300 },
  },
  "Ağsu Agropark T8.380 FR500": {
    display: "Ağsu Agropark",
    sector: l("Entegre tarım parkı", "Integrated agropark"),
    text: l(
      "Azerbaycan'ın Ağsu bölgesinde, yüksek verimli buğday ve yem üretimi yapan büyük ölçekli entegre tarım parkı.",
      "A large-scale integrated agropark in Azerbaijan's Agsu district producing high-yield wheat and forage.",
    ),
    logo: { src: "/media/logos/aqropark-azerbaycan.png", width: 182, height: 42 },
  },
  AMET: {
    sector: l("İş makineleri satış ve kiralama", "Construction equipment sales and rental"),
    text: l(
      "Azerbaycan'da iş makineleri satış ve kiralama alanında çalışan iş ortağımız.",
      "Our partner for construction equipment sales and rental in Azerbaijan.",
    ),
    website: "https://www.ametsolution.com",
    logo: { src: "/media/logos/amet.png", width: 512, height: 135, keep: true },
  },
  "Prime Cotton": {
    sector: l("Pamuk üretimi", "Cotton production"),
    text: l(
      "Azerbaycan'da pamuk üretimi yapan iş ortağımız (MKT).",
      "Our partner in cotton production in Azerbaijan (MKT).",
    ),
    website: "https://www.primecotton.az",
    logo: { src: "/media/logos/prime-cotton.png", dark: "/media/logos/prime-cotton-white.svg", width: 329, height: 75 },
  },
  Altair: {
    display: "Altair (Альтаир)",
    sector: l("Tarım makineleri satış ve servis", "Agricultural machinery sales and service"),
    text: l(
      "Rusya'nın güneyinde, Rostov merkezli tarım makineleri satış, servis ve yedek parça grubu.",
      "Rostov-based agricultural machinery sales, service and spare parts group in southern Russia.",
    ),
    website: "https://altair-ak.ru",
    logo: { src: "/media/logos/altair.png", width: 627, height: 126 },
  },
  CNH: {
    sector: l("Distribütörlük · Cezayir", "Distributorship · Algeria"),
    website: "https://www.cnh.com",
    logo: { src: "/media/logos/cnh.png", dark: "/media/logos/cnh-white.png", width: 719, height: 240 },
  },
  "Ramazan Karaşahin Agromilia": {
    display: "Agromila",
    sector: l("Tarımsal üretim ve organik gübre", "Farming and organic fertiliser"),
    text: l(
      "Gilan Holding bünyesinde sera, meyve bahçesi ve endüstriyel bitki üretimi yapan, Azerbaycan'da AZ-Agromila organik gübre tesisini işleten tarım şirketi.",
      "Gilan Holding's agriculture company, growing greenhouse, orchard and industrial crops and running the AZ-Agromila organic fertiliser plant in Azerbaijan.",
    ),
    website: "https://agromila.com",
    logo: { src: "/media/logos/agromila.png", dark: "/media/logos/agromila-white.png", width: 646, height: 120 },
  },
  "GT Group": {
    sector: l("Çok markalı makine ve otomotiv grubu", "Multi-brand machinery and automotive group"),
    text: l(
      "Gürcistan'ın önde gelen çok markalı şirketlerinden; New Holland, Case Construction, Iveco ve Ford Trucks dahil birçok markanın ülke temsilcisi.",
      "One of Georgia's leading multi-brand companies, representing New Holland, Case Construction, Iveco, Ford Trucks and more.",
    ),
    website: "https://gtgroup.ge/en",
    logo: { src: "/media/logos/gtgroup.png", width: 209, height: 200, keep: true },
  },
  Animex: {
    sector: l("Tarım makineleri satıcısı", "Agricultural machinery dealer"),
    text: l(
      "LEMKEN, BCS ve Celli gibi Avrupa markalarının traktör ve toprak işleme ekipmanlarını satan tarım makineleri şirketi.",
      "Agricultural machinery company selling tractors and tillage equipment from European brands such as LEMKEN, BCS and Celli.",
    ),
    website: "https://animex.bg",
    logo: { src: "/media/logos/animex.png", width: 439, height: 76 },
  },
  "K M Rent": {
    display: "KM Rent",
    sector: l("Makine kiralama ve ticareti", "Machinery rental and trade"),
    text: l(
      "Polonya'nın Aşağı Silezya bölgesinde iş, maden ve orman makineleri kiralama, satış ve servis hizmeti veren şirket.",
      "Rents, sells and services construction, mining and forestry machinery in Poland's Lower Silesia region.",
    ),
    website: "https://kmrent.pl",
    logo: { src: "/media/logos/kmrent.png", width: 229, height: 72, keep: true },
  },
  Utirom: {
    sector: l("İş makineleri distribütörü", "Construction equipment distributor"),
    text: l(
      "Romanya'da Hitachi iş makineleri ile Terex Finlay ve Ecotec kırma-eleme ekipmanlarının yetkili distribütörü; satış, yedek parça ve servis hizmeti verir.",
      "Authorised Romanian distributor of Hitachi construction equipment and Terex Finlay and Ecotec crushing and screening plant, with sales, parts and service.",
    ),
    display: "Utirom Invest",
    website: "https://www.utirom.ro",
    logo: { src: "/media/logos/utirom.png", dark: "/media/logos/utirom-white.png", width: 836, height: 200 },
  },
  Lemken: {
    sector: l("Tarım makineleri üreticisi", "Agricultural machinery manufacturer"),
    text: l(
      "1780'den bu yana faaliyet gösteren Alman toprak işleme, ekim ve bitki koruma makineleri üreticisi. Hectare, 2022'den bu yana Türkiye distribütörüdür.",
      "German maker of tillage, seeding and crop-protection machinery since 1780. Hectare has been its Turkey distributor since 2022.",
    ),
    website: "https://lemken.com",
    logo: { src: "/media/logos/lemken.svg", width: 283, height: 43 },
  },
  Fieldking: {
    sector: l("Tarım ekipmanı üreticisi", "Agricultural equipment manufacturer"),
    text: l(
      "1978'de kurulan, Hindistan merkezli tarım ekipmanı üreticisi. Hectare, 2022'den bu yana Türkiye distribütörüdür.",
      "India-based agricultural equipment maker founded in 1978. Hectare has been its Turkey distributor since 2022.",
    ),
    website: "https://fieldking.com",
    logo: { src: "/media/logos/fieldking.png", width: 799, height: 186 },
  },
};

export function partnerOf(name: string): PartnerInfo {
  return partnerInfo[name] ?? { sector: trade };
}

/** Shown first, in this order, wherever partner logos are listed (Hectare's request). */
export const referencePriority = ["CNH", "Lemken", "Fieldking", "Cigs", "Copenhagen Global"] as const;

/** Government bodies Hectare has worked with (Kurumsal Referanslar). Names as on official sites. */
export const institutionalRefs = [
  {
    country: "Sierra Leone",
    name: l("Tarım ve Gıda Güvenliği Bakanlığı", "Ministry of Agriculture and Food Security"),
    official: "Ministry of Agriculture and Food Security",
    website: "https://maf.gov.sl",
    logo: { src: "/media/logos/gov-sierra-leone.png", width: 393, height: 320, keep: true },
  },
  {
    country: "Çad",
    name: l("Tarım Bakanlığı", "Ministry of Agriculture"),
    official: "Ministère de l'Agriculture",
    logo: { src: "/media/logos/gov-chad.png", width: 287, height: 251, keep: true },
  },
  {
    country: "Moritanya",
    name: l("Tarım ve Gıda Egemenliği Bakanlığı", "Ministry of Agriculture and Food Sovereignty"),
    official: "Ministère de l'Agriculture et de la Souveraineté Alimentaire",
    website: "https://www.agriculture.gov.mr",
    logo: { src: "/media/logos/gov-mauritania.png", width: 158, height: 143, keep: true },
  },
] as const;
