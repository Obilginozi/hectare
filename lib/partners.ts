/**
 * Short profiles for the companies Hectare trades with (shown as hover cards on Kurumsal).
 * Only verified facts; add text / website when confirmed by Hectare.
 *
 * Logos (public/media/logos/), each taken from the company's own website, 2026-12-14:
 *   azersun.svg     https://www.azersun.com/logo.svg (site header)
 *   agromila*.png   https://agromila.com/ header logo (dark and light versions served by the site)
 *   gtgroup.png     https://gtgroup.ge/en header logo
 *   animex.png      https://static.animex.bg/images/animex_logo.png (animex.bg header)
 *   kmrent.png      https://kmrent.pl/wp-content/uploads/2019/09/kmrent_logo_small.png (kmrent.pl header)
 *   lemken.svg      https://lemken.com/_assets/.../images/Lemken_Logo_TAC_sRGB.svg (lemken.com header)
 *   fieldking.png   https://www.fieldking.com/images/logo.webp (fieldking.com header)
 * Not added (no official site could be confidently identified, or it did not load):
 *   MKT, Ağsu Agropark, Afqan Grup, Niap, 1290, Agrohol, Tomar, Bestkop, St. Petersburg İllia,
 *   RB Auto, United Industrial, Altair, Smirlakis, Condaallis, Alcar, İmac, Utirom (utirom.ro
 *   does not resolve), Copenhagen Global, Rold Maskinhandel, Futurebud, Cigs.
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
};

const l = (tr: string, en: string) => ({ tr, en });

export const partnerInfo: Record<string, PartnerInfo> = {
  Azersun: {
    sector: l("Tarım ve gıda holdingi", "Agri-food holding"),
    text: l(
      "Azerbaycan'ın en büyük özel sektör gruplarından; tarım, gıda, perakende, lojistik ve inşaat dahil sekiz sektörde faaliyet gösterir ve ülke genelinde agroparklar işletir.",
      "One of Azerbaijan's largest private groups, active in eight sectors including agriculture, food, retail, logistics and construction, and operating agroparks nationwide.",
    ),
    website: "https://www.azersun.com",
    logo: { src: "/media/logos/azersun.svg", width: 100, height: 94 },
  },
  "Ağsu Agropark T8.380 FR500": {
    display: "Ağsu Agropark",
    sector: l("Entegre tarım parkı", "Integrated agropark"),
    text: l(
      "Azerbaycan'ın Ağsu bölgesinde, yüksek verimli buğday ve yem üretimi yapan büyük ölçekli entegre tarım parkı.",
      "A large-scale integrated agropark in Azerbaijan's Agsu district producing high-yield wheat and forage.",
    ),
  },
  "MKT yedek parça": {
    display: "MKT",
    sector: l("Yedek parça", "Spare parts"),
    text: l(
      "Azerbaycan'da tarım makineleri yedek parça tedarik ve dağıtımı alanında çalışan iş ortağımız.",
      "Our partner for agricultural machinery spare parts supply and distribution in Azerbaijan.",
    ),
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
    logo: { src: "/media/logos/gtgroup.png", width: 209, height: 200, keep: true },
  },
  Animex: {
    sector: l("Tarım makineleri satıcısı", "Agricultural machinery dealer"),
    text: l(
      "LEMKEN, BCS ve Celli gibi Avrupa markalarının traktör ve toprak işleme ekipmanlarını satan tarım makineleri şirketi.",
      "Agricultural machinery company selling tractors and tillage equipment from European brands such as LEMKEN, BCS and Celli.",
    ),
    logo: { src: "/media/logos/animex.png", width: 439, height: 76 },
  },
  "K M Rent": {
    display: "KM Rent",
    sector: l("Makine kiralama ve ticareti", "Machinery rental and trade"),
    text: l(
      "Polonya'nın Aşağı Silezya bölgesinde iş, maden ve orman makineleri kiralama, satış ve servis hizmeti veren şirket.",
      "Rents, sells and services construction, mining and forestry machinery in Poland's Lower Silesia region.",
    ),
    logo: { src: "/media/logos/kmrent.png", width: 229, height: 72, keep: true },
  },
  Utirom: {
    sector: l("İş makineleri distribütörü", "Construction equipment distributor"),
    text: l(
      "Romanya'da Hitachi iş makineleri ile Terex Finlay ve Ecotec kırma-eleme ekipmanlarının yetkili distribütörü; satış, yedek parça ve servis hizmeti verir.",
      "Authorised Romanian distributor of Hitachi construction equipment and Terex Finlay and Ecotec crushing and screening plant, with sales, parts and service.",
    ),
    website: "https://www.utirom.ro",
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
  return partnerInfo[name] ?? { sector: l("Ticari iş ortağı", "Trade partner") };
}
