import {
  constructionCategories,
  constructionCategorySlugs,
  findConstructionCategory,
  type NhConstructionCategory,
} from "@/lib/newholland";

export type HeavyEquipmentSlug = (typeof constructionCategorySlugs)[number] | "ihracat";

type Localized = { tr: string; en: string };

export function heavyEquipmentImage(slug: string) {
  if (slug === "ihracat") return "/media/heavy/ihracat.jpg";
  const category = findConstructionCategory(slug);
  return category?.image ?? `/media/newholland/construction/${slug}.jpg`;
}

export const heavyEquipmentHero = {
  video: "/media/heavy/hero.mp4",
  poster: "/media/heavy/hero-poster.jpg",
} as const;

export const heavyEquipmentScrollFilm = {
  poster: "/media/heavy/crane-frames/frame-001.jpg",
  frames: {
    dir: "/media/heavy/crane-frames",
    prefix: "frame-",
    ext: ".jpg",
    count: 148,
    pad: 3,
  },
} as const;

/** New Holland construction categories (replaces former generic machine lines). */
export const heavyEquipmentCategories: readonly NhConstructionCategory[] = constructionCategories;

export const heavyEquipmentExport = {
  slug: "ihracat" as const,
  image: "/media/heavy/ihracat.jpg",
  title: {
    tr: "Makine İhracatı Ve Dünya Çapında Sevkiyat",
    en: "Machinery Export & Worldwide Shipping",
  } satisfies Localized,
  tagline: {
    tr: "Türkiye’den Hedefinize",
    en: "From Türkiye To Your Destination",
  } satisfies Localized,
  intro: {
    tr: [
      "New Holland iş makineleri ve tarım ekipmanlarının uluslararası tedarikinde; ihracat belgelerinden sevkiyata kadar süreci koordine ediyoruz.",
      "İhracat hizmetimiz; ilk taleplerden sevkiyat düzenlemelerine kadar uluslararası makine alımını daha anlaşılır hale getirmek için tasarlanmıştır.",
    ],
    en: [
      "We coordinate international supply of New Holland construction and agricultural equipment — from export documentation through to shipping.",
      "Our export service is designed to make international machinery purchasing more straightforward, from initial enquiries to shipping arrangements.",
    ],
  },
  processTitle: {
    tr: "İhracat Sürecimiz",
    en: "Our Export Process",
  } satisfies Localized,
  steps: [
    {
      n: "01",
      title: { tr: "Gereksinimlerinizi Paylaşın", en: "Share Your Requirements" },
      text: {
        tr: "İhtiyacınız olan New Holland modelini; teknik özellikler ve hedef ülke ile birlikte bize bildirin.",
        en: "Tell us which New Holland model you need, including specifications and destination country.",
      },
    },
    {
      n: "02",
      title: { tr: "Makine Tedariği", en: "Machinery Sourcing" },
      text: {
        tr: "Gereksinimlerinize ve bütçenize göre uygun makine seçeneklerini belirliyoruz.",
        en: "We identify suitable machinery options based on your requirements and budget.",
      },
    },
    {
      n: "03",
      title: { tr: "Teklif Ve Onay", en: "Quotation & Confirmation" },
      text: {
        tr: "Mevcut ekipman detaylarını, fiyatlandırmayı ve ilgili ticari bilgileri sağlıyoruz.",
        en: "We provide available equipment details, pricing and relevant commercial information.",
      },
    },
    {
      n: "04",
      title: { tr: "İhracat Belgeleri", en: "Export Documentation" },
      text: {
        tr: "Gerekli ihracat belgelerinin ve sevkiyat hazırlıklarının koordinasyonunu sağlıyoruz.",
        en: "We coordinate the necessary export documentation and shipping preparations.",
      },
    },
    {
      n: "05",
      title: { tr: "Uluslararası Sevkiyat", en: "International Shipping" },
      text: {
        tr: "Hedef ülke, ekipman ölçüleri ve kararlaştırılan teslim şartlarına göre sevkiyat koordinasyonunu düzenliyoruz.",
        en: "We arrange shipping coordination according to the destination, equipment dimensions and agreed delivery terms.",
      },
    },
  ] as const,
  marketsTitle: {
    tr: "Dünya Çapında Makine Tedariki",
    en: "Worldwide Machinery Supply",
  } satisfies Localized,
  markets: {
    tr: [
      "Avrupa, Afrika, Orta Doğu, Orta Asya ve diğer uluslararası pazarlardaki müşterilere hizmet etmeyi hedefliyoruz.",
      "Tek bir New Holland makinesi veya daha büyük bir filo için ekibimiz gereksinimlerinizi görüşmeye hazırdır.",
    ],
    en: [
      "We aim to serve customers across Europe, Africa, the Middle East, Central Asia and other international markets.",
      "Whether you are purchasing a single New Holland machine or sourcing a larger fleet, our team is ready to discuss your requirements.",
    ],
  },
  ctaTitle: {
    tr: "Türkiye’den Makine İthal Etmek mi İstiyorsunuz?",
    en: "Looking To Import Machinery From Türkiye?",
  } satisfies Localized,
  ctaText: {
    tr: "Hedef ülkeniz, ekipman gereksinimleriniz ve sevkiyat seçeneklerinizi görüşmek için ihracat ekibimizle iletişime geçin.",
    en: "Get in touch with our export team to discuss your destination, equipment requirements and shipping options.",
  } satisfies Localized,
  ctaLabel: {
    tr: "İhracat Ekibiyle İletişime Geçin",
    en: "Contact Our Export Team",
  } satisfies Localized,
} as const;

export const heavyEquipmentPage = {
  eyebrow: {
    tr: "New Holland · Resmi Satıcı",
    en: "New Holland · Authorised Dealer",
  },
  hero: {
    tr: "New Holland İş Makineleri. Güvenilir Tedarik.",
    en: "New Holland Construction Equipment. Reliable Supply.",
  },
  intro: {
    tr: [
      "Hectare olarak New Holland resmi satıcısıyız. Kompakt lastik yükleyicilerden mini ve midi ekskavatörlere, skid steer ve paletli yükleyicilere kadar orijinal New Holland modellerini sunuyoruz.",
      "Teknik özellikler, görseller ve ihracat desteğiyle işletmenize uygun makineyi bulmanıza yardımcı oluyoruz.",
    ],
    en: [
      "Hectare is an authorised New Holland dealer. We offer original New Holland models from compact wheel loaders to mini and midi excavators, skid steers and track loaders.",
      "With specifications, imagery and export support, we help you find the right machine for your business.",
    ],
  },
  primaryCta: { tr: "Ürün Gruplarını Keşfedin", en: "Explore Product Groups" },
  secondaryCta: { tr: "Teklif İsteyin", en: "Request a Quote" },
  partnerTitle: {
    tr: "New Holland İş Makinelerinde Güvenilir Ortağınız",
    en: "Your Trusted Partner For New Holland Construction Equipment",
  },
  partnerText: {
    tr: "Üreticinin orijinal model isimleri ve teknik verileriyle; Compact Wheel Loaders’dan Mini Crawler Excavators’a kadar 8 ürün grubu ve 39 model sunuyoruz.",
    en: "Using the manufacturer’s original model names and technical data, we offer 8 product groups and 39 models — from Compact Wheel Loaders to Mini Crawler Excavators.",
  },
  partnerPoints: {
    tr: [
      "New Holland resmi satıcılık",
      "8 ürün grubu · 39 model",
      "İki dilli teknik özellikler",
      "Dünya çapında ihracat ve lojistik",
      "Profesyonel satış desteği",
    ],
    en: [
      "Authorised New Holland dealership",
      "8 product groups · 39 models",
      "Bilingual technical specifications",
      "Worldwide export and logistics",
      "Professional sales support",
    ],
  },
  machineryTitle: { tr: "Ürün Gruplarımız", en: "Our Product Groups" },
  machineryLede: {
    tr: "New Holland iş makineleri yelpazesini keşfedin.",
    en: "Explore the New Holland construction equipment range.",
  },
  bridgeTitle: {
    tr: "Türkiye’yi Küresel Pazarlara Bağlıyoruz",
    en: "Connecting Türkiye to Global Markets",
  },
  bridgeText: {
    tr: "Türkiye merkezli olarak New Holland iş makinelerinin tedarik, satış ve ihracat sürecini koordine ediyoruz.",
    en: "Based in Türkiye, we coordinate sourcing, sales and export of New Holland construction equipment.",
  },
  bridgeCta: {
    tr: "İhracat Ve Sevkiyat",
    en: "Export & Shipping",
  },
  closeTitle: {
    tr: "Doğru New Holland Modelini mi Arıyorsunuz?",
    en: "Looking for the Right New Holland Model?",
  },
  closeText: {
    tr: "İhtiyacınız olan modeli bize söyleyin; ekibimiz uygun çözümü bulmanıza yardımcı olsun.",
    en: "Tell us which model you need, and our team will help you find a suitable solution.",
  },
  contactCta: {
    tr: "Satış Ekibimizle İletişime Geçin",
    en: "Contact Our Sales Team",
  },
  quoteCta: {
    tr: "Özel Teklif Alın",
    en: "Get a Custom Quote",
  },
} as const;

export { findConstructionCategory as findHeavyEquipmentCategory };

export function isHeavyEquipmentSlug(slug: string): slug is HeavyEquipmentSlug {
  return slug === heavyEquipmentExport.slug || constructionCategorySlugs.includes(slug as never);
}

export const heavyEquipmentSlugs: HeavyEquipmentSlug[] = [
  ...constructionCategorySlugs,
  heavyEquipmentExport.slug,
];
