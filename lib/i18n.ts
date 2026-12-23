export type Lang = "tr" | "en";

export const messages = {
  tr: {
    skip: "İçeriğe geç",
    menu: "Menü",
    close: "Kapat",
    navLabel: "Ana menü",
    mobileLabel: "Mobil menü",
    footerLabel: "Alt menü",
    view: "İncele",
    quote: "Teklif İste",
    quoteBody: (name: string, code: string) => `${name} (${code}) için teklif almak istiyorum.`,
    productCount: (count: number) => `${count} ürün`,
    scroll: "Kaydır",
    contactLabel: "İletişim",
    pagesLabel: "Sayfalar",
    legalLabel: "Yasal Bilgiler",
    socialLabel: "Sosyal Medya",
    phone: "Telefon",
    email: "E-posta",
    address: "Adres",
    otherCountries: "Diğer Ülkeler",
    productsLink: "Ürünler",
    viewProducts: "Ürünleri İncele",
    language: "Dil",
  },
  en: {
    skip: "Skip To Content",
    menu: "Menu",
    close: "Close",
    navLabel: "Main Menu",
    mobileLabel: "Mobile Menu",
    footerLabel: "Footer Menu",
    view: "View",
    quote: "Request A Quote",
    quoteBody: (name: string, code: string) => `I would like a quotation for ${name} (${code}).`,
    productCount: (count: number) => (count === 1 ? "1 product" : `${count} products`),
    scroll: "Scroll",
    contactLabel: "Contact",
    pagesLabel: "Pages",
    legalLabel: "Legal",
    socialLabel: "Social Media",
    phone: "Phone",
    email: "Email",
    address: "Address",
    otherCountries: "Other Countries",
    productsLink: "Products",
    viewProducts: "View The Products",
    language: "Language",
  },
} as const;

const nav: Record<string, Record<Lang, string>> = {
  "/": { tr: "Ana Sayfa", en: "Home" },
  "/kurumsal": { tr: "Kurumsal", en: "Corporate" },
  "/galeri": { tr: "Galeri", en: "Gallery" },
  "/urunler": { tr: "Ürünler", en: "Products" },
  "/traktorler": { tr: "Traktörler", en: "Tractors" },
  "/is-makineleri": { tr: "İş Makineleri", en: "Heavy Equipment" },
  "/distributorlukler": { tr: "Distribütörlükler", en: "Distributorships" },
  "/iletisim": { tr: "İletişim", en: "Contact" },
  "/yasal/gizlilik-politikasi": {
    tr: "Gizlilik Politikası",
    en: "Privacy Policy",
  },
  "/yasal/kisisel-verilerin-korunmasi": {
    tr: "Kişisel Verilerin Korunması",
    en: "Personal Data Protection",
  },
  "/yasal/kullanim-kosullari": {
    tr: "Kullanım Koşulları",
    en: "Terms of Use",
  },
  "/yasal/cerez-politikasi": {
    tr: "Çerez Politikası",
    en: "Cookie Policy",
  },
};

const groups: Record<string, string> = {
  "Ekim Ve Bakım": "Seeding And Care",
  "Toprak İşleme": "Tillage",
  "Ot Hasadı": "Forage Harvesting",
  "Hayvancılık": "Livestock",
  "Römork Ve Tankerler": "Trailers And Tankers",
  "Traktör Ekipmanları": "Tractor Equipment",
};

const categories: Record<string, string> = {
  mib: "Cereal And Seed Drills",
  cap: "Hoeing And Inter-Row Cultivation",
  gub: "Fertiliser Spreaders",
  akt: "Smart Farming Systems",
  top: "Disc Tillage And Cultivators",
  rot: "Rotavators",
  tes: "Levelling Equipment",
  bic: "Grass And Forage Mowers",
  otk: "Tedders",
  otr: "Rotary Rakes",
  ytr: "Wheel And Tine Rakes",
  bal: "Balers",
  sar: "Bale Wrappers",
  sil: "Forage Harvesters",
  kaz: "Tractor Rear Excavators",
  yuk: "Tractor Front Loaders",
  rom: "Farm Trailers",
  tnk: "Water Tankers",
  yem: "Feed Mixer Wagons",
};

const countries: Record<string, string> = {
  Azerbaycan: "Azerbaijan",
  Bulgaristan: "Bulgaria",
  Slovenya: "Slovenia",
  Polonya: "Poland",
  Rusya: "Russia",
  Yunanistan: "Greece",
  İtalya: "Italy",
  Romanya: "Romania",
  Filistin: "Palestine",
  Irak: "Iraq",
  Gürcistan: "Georgia",
  Almanya: "Germany",
  Hindistan: "India",
  Danimarka: "Denmark",
  "Sierra Leone": "Sierra Leone",
  Moritanya: "Mauritania",
  Çad: "Chad",
  Belarus: "Belarus",
  Arnavutluk: "Albania",
  Kosova: "Kosovo",
  Fas: "Morocco",
  Mısır: "Egypt",
  Kazakistan: "Kazakhstan",
  Japonya: "Japan",
  Cezayir: "Algeria",
};

export function navName(lang: Lang, href: string, fallback: string) {
  return nav[href]?.[lang] ?? fallback;
}

/** Turkish title case keeps conjunctions lower-case ("Ekim ve Bakım"). */
function trTitle(name: string) {
  return name.replace(/ (Ve|İle) /g, (m) => m.toLocaleLowerCase("tr"));
}

export function groupName(lang: Lang, name: string) {
  return lang === "en" ? (groups[name] ?? name) : trTitle(name);
}

export function categoryName(lang: Lang, slug: string, name: string) {
  return lang === "en" ? (categories[slug] ?? name) : trTitle(name);
}

export function countryName(lang: Lang, name: string) {
  return lang === "en" ? (countries[name] ?? name) : name;
}

/** Tractor names and spec values come from the Turkish range ("T5S Faz 5"): put their Turkish terms in English. */
export function tractorName(lang: Lang, name: string) {
  return lang === "en"
    ? name.replace(/\bFaz 5\b/gi, "Stage V").replace(/tam senkromeç/g, "full synchromesh")
    : name;
}

/** What buyers type for one machine of each construction group. */
const machineTypes: Record<string, Record<Lang, string>> = {
  "wheel-loaders": { tr: "Lastikli Yükleyici", en: "Wheel Loader" },
  "compact-wheel-loaders": { tr: "Kompakt Lastikli Yükleyici", en: "Compact Wheel Loader" },
  "backhoe-loaders": { tr: "Beko Loder", en: "Backhoe Loader" },
  "skid-steer-loaders": { tr: "Skid Steer Mini Yükleyici", en: "Skid Steer Loader" },
  "compact-track-loaders": { tr: "Paletli Mini Yükleyici", en: "Compact Track Loader" },
  "mini-track-loaders": { tr: "Mini Paletli Yükleyici", en: "Mini Track Loader" },
  "mini-crawler-excavators": { tr: "Mini Ekskavatör", en: "Mini Excavator" },
  "midi-crawler-excavators": { tr: "Midi Ekskavatör", en: "Midi Excavator" },
};

export function machineType(lang: Lang, slug: string) {
  return machineTypes[slug]?.[lang];
}
