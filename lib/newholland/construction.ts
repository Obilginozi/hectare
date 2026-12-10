import { constructionFeatures, constructionSpecs } from "./construction-details";
import type { FeatureBlock, Localized, NhConstructionCategory, NhProduct, SpecSection } from "./types";
import { slugifyModel } from "./types";

const brand = "New Holland" as const;
const EU = "https://agriculture.newholland.com/en-gb/europe/products/construction";

function L(tr: string, en: string): Localized {
  return { tr, en };
}

function product(
  name: string,
  summary: Localized,
  opts: {
    euPath?: string;
    highlights?: Localized[];
    specs?: SpecSection[];
    image?: string;
  } = {},
): NhProduct {
  const slug = slugifyModel(name);
  return {
    slug,
    brand,
    name,
    title: L(`${brand} ${name}`, `${brand} ${name}`),
    summary,
    markets: ["eu"],
    highlights: opts.highlights,
    images: opts.image
      ? [opts.image]
      : [`/media/newholland/construction/${slug}.jpg`],
    specs: opts.specs ?? [],
    sourceUrls: { eu: opts.euPath ? `${EU}/${opts.euPath}` : EU },
  };
}

function engineSpec(rows: { tr: string; en: string; value: string }[]): SpecSection {
  return {
    title: L("Motor", "Engine"),
    rows: rows.map((r) => ({ label: L(r.tr, r.en), value: r.value })),
  };
}

function hydraulicsSpec(rows: { tr: string; en: string; value: string }[]): SpecSection {
  return {
    title: L("Hidrolik", "Hydraulics"),
    rows: rows.map((r) => ({ label: L(r.tr, r.en), value: r.value })),
  };
}

function weightSpec(value: string): SpecSection {
  return {
    title: L("Ağırlık", "Weight"),
    rows: [{ label: L("Çalışma ağırlığı", "Operating weight"), value }],
  };
}

const transmissionTr: Record<string, string> = {
  "Electric traction motor 17 kW": "Elektrikli çekiş motoru, 17 kW",
  "Hydrostatic 4WD (2-speed)": "Hidrostatik 4WD (2 vitesli)",
  "Hydrostatic 4WD (2-speed), optional High Speed": "Hidrostatik 4WD (2 vitesli), opsiyonel yüksek hız",
  "Hydrostatic with cruise control / Eco mode": "Hidrostatik, hız sabitleme / Eko mod",
};

function transmissionSpec(value: string): SpecSection {
  return {
    title: L("Şanzıman", "Transmission"),
    rows: [{ label: L("Tip", "Type"), value: transmissionTr[value] ? L(transmissionTr[value], value) : value }],
  };
}

const compactWheelLoaders: NhProduct[] = [
  product("W40X Z-BAR", L(
    "New Holland’ın elektrikli kompakt lastik yükleyicisi; düşük gürültü ve sıfır egzoz emisyonu ile çiftlik ve şantiye taşıma işleri.",
    "New Holland’s electric compact wheel loader — low noise and zero exhaust emissions for farm and site handling.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [
      transmissionSpec("Electric traction motor 17 kW"),
      hydraulicsSpec([{ tr: "Ana pompa debisi", en: "Main pump flow", value: "40 l/min" }]),
    ],
    highlights: [
      L("Elektrikli çekiş, sıfır egzoz emisyonu", "Electric drive, zero exhaust emissions"),
      L("Z-BAR kaldırma geometrisi", "Z-BAR lift geometry"),
    ],
  }),
  product("W50C Z-BAR", L(
    "58 HP Stage V kompakt lastik yükleyici; Z-BAR bağlantı ile yüksek kırılma kuvveti ve çok yönlü ataşman kullanımı.",
    "58 hp Stage V compact wheel loader with Z-BAR linkage for high breakout force and versatile attachments.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [
      engineSpec([
        { tr: "Nominal güç (ISO 14396)", en: "Rated power (ISO 14396)", value: "43 kW / 58 hp" },
        { tr: "Motor", en: "Engine", value: "FPT F5H 3.4 L Stage V" },
      ]),
      transmissionSpec("Hydrostatic 4WD (2-speed)"),
      hydraulicsSpec([{ tr: "Ana pompa debisi", en: "Main pump flow", value: "67 l/min" }]),
      weightSpec("5.02 t (Z-BAR)"),
    ],
  }),
  product("W60C Z-BAR", L(
    "Kompakt C serisi lastik yükleyici; hidrostatik şanzıman ve Z-BAR ile verimli malzeme taşıma.",
    "C Series compact wheel loader with hydrostatic drive and Z-BAR for efficient material handling.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [
      transmissionSpec("Hydrostatic 4WD (2-speed)"),
      hydraulicsSpec([{ tr: "Ana pompa debisi", en: "Main pump flow", value: "67 l/min" }]),
      weightSpec("approx. 5.2 t"),
    ],
  }),
  product("W70C Z-BAR", L(
    "Yüksek debi hidrolik ve isteğe bağlı yüksek hız ile çiftlik içi ve yol taşımalarında güçlü kompakt yükleyici.",
    "Powerful compact loader with high-flow hydraulics and optional high-speed travel for farm and road moves.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [
      engineSpec([{ tr: "Maks. güç sınıfı", en: "Power class", value: "up to 75 hp (range)" }]),
      transmissionSpec("Hydrostatic 4WD (2-speed), optional High Speed"),
      hydraulicsSpec([{ tr: "Ana pompa debisi", en: "Main pump flow", value: "85 l/min" }]),
    ],
  }),
  product("W80C Z-BAR", L(
    "C serisinin üst modeli; yüksek kaldırma kapasitesi, Stage V motor ve Z-BAR performansı.",
    "Top of the C Series — high lift capacity, Stage V engine and Z-BAR performance.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [
      transmissionSpec("Hydrostatic 4WD (2-speed), optional High Speed"),
      hydraulicsSpec([{ tr: "Ana pompa debisi", en: "Main pump flow", value: "85 l/min" }]),
    ],
  }),
  product("W80C LR", L(
    "W80C Long Reach varyantı; uzatılmış bom ile daha yüksek boşaltma yüksekliği ve erişim.",
    "W80C Long Reach variant — extended boom for greater dump height and reach.",
  ), {
    euPath: "compact-wheel-loaders-stage-v",
    specs: [transmissionSpec("Hydrostatic 4WD (2-speed)")],
  }),
];

const wheelLoaders: NhProduct[] = [
  product("W100D", L(
    "Kompakt lastik yükleyici; hidrostatik şanzıman, Eco mod ve çok yönlü ataşman desteği.",
    "Compact wheel loader with hydrostatic drive, Eco mode and versatile attachment support.",
  ), {
    euPath: "wheel-loaders-w100d",
    highlights: [
      L("Hidrostatik şanzıman ve Eco mod", "Hydrostatic transmission and Eco mode"),
      L("360° kabin görüşü", "360° cab visibility"),
    ],
    specs: [
      transmissionSpec("Hydrostatic with cruise control / Eco mode"),
      engineSpec([{ tr: "Azami hız", en: "Max travel speed", value: "40 km/h (optional 20 km/h limiter)" }]),
    ],
  }),
  product("W110 D", L(
    "D serisi lastik yükleyici; inşaat ve tarımsal malzeme taşıma için dengeli güç ve kapasite.",
    "D Series wheel loader — balanced power and capacity for construction and agricultural handling.",
  ), { euPath: "wheel-loaders" }),
  product("W130 D", L(
    "Orta sınıf D serisi lastik yükleyici; stoklama, yükleme ve ağır hizmet uygulamaları.",
    "Mid-range D Series wheel loader for stockpiling, loading and heavy-duty applications.",
  ), { euPath: "wheel-loaders" }),
  product("W150 D", L(
    "Yüksek kapasiteli D serisi lastik yükleyici; zorlu saha ve taş ocağı işleri.",
    "Higher-capacity D Series wheel loader for demanding site and quarry work.",
  ), { euPath: "wheel-loaders" }),
  product("W170 D", L(
    "Ağır hizmet lastik yükleyici; büyük hacimli malzeme taşıma ve uzun vardiya performansı.",
    "Heavy-duty wheel loader for high-volume material handling and long-shift performance.",
  ), { euPath: "wheel-loaders" }),
  product("W190 D", L(
    "D serisinin üst lastik yükleyici modeli; maksimum kaldırma ve itme gücü.",
    "Flagship D Series wheel loader — maximum lift and push performance.",
  ), { euPath: "wheel-loaders" }),
  product("W170D+ Forage Power", L(
    "Yem ve tarımsal taşıma için özelleştirilmiş W170D+ Forage Power konfigürasyonu.",
    "W170D+ Forage Power configuration tailored for forage and agricultural handling.",
  ), { euPath: "wheel-loaders-w170d-forage-power" }),
];

const backhoeLoaders: NhProduct[] = [
  product("B100 D", L(
    "D serisi kazıcı yükleyici; ön yükleme ve arka kazı için çok amaçlı şantiye makinesi.",
    "D Series backhoe loader — multi-purpose site machine for front loading and rear digging.",
  ), { euPath: "backhoe-loaders" }),
  product("B110 D", L(
    "Orta sınıf beko loder; hendek, altyapı ve malzeme taşıma uygulamaları.",
    "Mid-range backhoe loader for trenching, utilities and material handling.",
  ), { euPath: "backhoe-loaders" }),
  product("B115 D", L(
    "D serisinin güçlü kazıcı yükleyicisi; yüksek hidrolik performans ve çok yönlülük.",
    "Powerful D Series backhoe loader with strong hydraulics and job-site versatility.",
  ), { euPath: "backhoe-loaders" }),
];

const skidSteerLoaders: NhProduct[] = [
  product("L318", L(
    "300 Series mini lastik yükleyici; dar alanlarda çevik malzeme taşıma.",
    "300 Series skid steer — agile material handling in tight spaces.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("L320", L(
    "300 Series skid steer; dengeli işletme yükü ve hızlı çevrim süreleri.",
    "300 Series skid steer with balanced operating load and fast cycle times.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("L321", L(
    "Çok yönlü 300 Series skid steer; tarım, peyzaj ve şantiye ataşmanları.",
    "Versatile 300 Series skid steer for farm, landscaping and site attachments.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("L328", L(
    "Yüksek performanslı skid steer; güçlü hidrolik ve konforlu kabin.",
    "High-performance skid steer with strong hydraulics and a comfortable cab.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("L334", L(
    "300 Series’in üst skid steer modeli; yüksek işletme yükü ve kaldırma yüksekliği.",
    "Top 300 Series skid steer — high operating load and lift height.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
];

const compactTrackLoaders: NhProduct[] = [
  product("C327", L(
    "Kompakt paletli yükleyici; yumuşak zeminde düşük baskı ve yüksek denge.",
    "Compact track loader — low ground pressure and high stability on soft terrain.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("C332", L(
    "300 Series kompakt paletli yükleyici; Super Boom veya radial kaldırma seçenekleri.",
    "300 Series compact track loader with Super Boom or radial lift options.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
  product("C337", L(
    "Üst sınıf kompakt paletli yükleyici; zorlu arazi ve ağır ataşman işleri.",
    "Upper-class compact track loader for tough terrain and heavy attachments.",
  ), { euPath: "300-series-skid-steer-loaders-compact-track-loaders" }),
];

const miniTrackLoaders: NhProduct[] = [
  product("C314", L(
    "Mini paletli yükleyici; dar geçitler ve hassas peyzaj çalışmaları.",
    "Mini track loader for narrow access and precise landscaping work.",
  ), { euPath: "mini-track-loaders" }),
  product("C314X", L(
    "C314X mini paletli yükleyici; artırılmış performans ve ataşman uyumu.",
    "C314X mini track loader with enhanced performance and attachment compatibility.",
  ), { euPath: "mini-track-loaders" }),
];

const midiExcavators: NhProduct[] = [
  product("E70D Mono-boom Zero tail", L(
    "Orta sınıf paletli ekskavatör; mono bom ve sıfır kuyruk salınımı ile dar alan kazısı.",
    "Midi crawler excavator with mono boom and zero-tail swing for confined digging.",
  ), { euPath: "midi-crawler-excavators" }),
  product("E75D 2-piece-boom Short radius", L(
    "İki parçalı bom ve kısa yarıçap; çok yönlü orta sınıf ekskavatör.",
    "Two-piece boom and short radius — versatile midi excavator.",
  ), { euPath: "midi-crawler-excavators" }),
  product("E85D Fixed boom", L(
    "Sabit bomlu midi ekskavatör; güçlü kazı ve altyapı uygulamaları.",
    "Fixed-boom midi excavator for strong digging and utility applications.",
  ), { euPath: "midi-crawler-excavators" }),
  product("E90D Boom swing Zero tail", L(
    "Bom salınımlı sıfır kuyruk midi ekskavatör; duvar ve hendek kenarı çalışmaları.",
    "Boom-swing zero-tail midi excavator for wall-side and trench-edge work.",
  ), { euPath: "midi-crawler-excavators" }),
  product("E100D 2-piece-boom", L(
    "İki parçalı bomlu E100D; erişim ve çok yönlülük odaklı midi ekskavatör.",
    "E100D with two-piece boom — reach and versatility-focused midi excavator.",
  ), { euPath: "midi-crawler-excavators" }),
];

const miniExcavators: NhProduct[] = [
  product("E12D", L(
    "Ultra kompakt mini ekskavatör; ~790 mm genişlik ve sıfır kuyruk salınımı.",
    "Ultra-compact mini excavator — ~790 mm width with zero-tail swing.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E14D", L(
    "Dar geçit mini ekskavatör; kısa yarıçap ve kapı geçişine uygun boyutlar.",
    "Narrow-access mini excavator with short radius and doorway-friendly size.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E15X", L(
    "E15X mini ekskavatör; kompakt kazı ve peyzaj uygulamaları.",
    "E15X mini excavator for compact digging and landscaping applications.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E17D", L(
    "Değişken alt takımlı mini ekskavatör; dar geçiş ve geniş çalışma dengesi.",
    "Variable undercarriage mini excavator — narrow access and wide working stability.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E18D", L(
    "D serisi mini ekskavatör; çok amaçlı ataşmanlar ve çevik manevra.",
    "D Series mini excavator with multi-purpose attachments and agile handling.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E19D", L(
    "Dengeli güç ve boyut; tarım, peyzaj ve hafif inşaat kazısı.",
    "Balanced power and size for farm, landscaping and light construction digging.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E20D", L(
    "Daha yüksek işletme ağırlığı sınıfı mini ekskavatör; üretken kazı çevrimleri.",
    "Higher operating-weight mini excavator for productive digging cycles.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
  product("E22D", L(
    "D serisi mini ekskavatör üst modellerinden; güç ve ataşman kapasitesi.",
    "Upper D Series mini excavator — power and attachment capacity.",
  ), { euPath: "d-series-mini-crawler-excavators" }),
];

const constructionCategoriesBase: readonly NhConstructionCategory[] = [
  {
    slug: "compact-wheel-loaders",
    name: L("Kompakt Lastikli Yükleyiciler", "Compact Wheel Loaders"),
    card: L(
      "Çiftlik ve hafif şantiye taşıması için çevik kompakt lastik yükleyiciler.",
      "Agile compact wheel loaders for farm and light site handling.",
    ),
    tagline: L("Kompakt güç. Z-BAR performansı.", "Compact power. Z-BAR performance."),
    intro: {
      tr: [
        "New Holland Compact Wheel Loaders; malzeme taşıma, yem ve genel çiftlik işlerinde yüksek manevra kabiliyeti sunar.",
        "C serisi Stage V motorlar, hidrostatik şanzıman ve Z-BAR / Tool Carrier seçenekleriyle çok yönlü kullanım sağlar.",
      ],
      en: [
        "New Holland Compact Wheel Loaders deliver high manoeuvrability for material handling, forage and general farm work.",
        "C Series Stage V engines, hydrostatic drive and Z-BAR / Tool Carrier options enable versatile use.",
      ],
    },
    applications: [
      L("Yem ve gübre taşıma", "Forage and manure handling"),
      L("Palet ve kutu taşıma", "Pallet and crate handling"),
      L("Şantiye malzeme yükleme", "Site material loading"),
    ],
    image: "/media/newholland/construction/compact-wheel-loaders.jpg",
    products: compactWheelLoaders,
  },
  {
    slug: "wheel-loaders",
    name: L("Lastikli Yükleyiciler", "Wheel Loaders"),
    card: L(
      "Stoklama, yükleme ve ağır hizmet malzeme taşıma için D serisi lastik yükleyiciler.",
      "D Series wheel loaders for stockpiling, loading and heavy-duty material handling.",
    ),
    tagline: L("Verimlilik için tasarlandı.", "Built for productivity."),
    intro: {
      tr: [
        "New Holland Wheel Loaders; inşaat, tarım ve endüstriyel malzeme taşımada yüksek kapasite sunar.",
        "W100D’den W190 D’ye ve Forage Power varyantına kadar orijinal New Holland modellerini sunuyoruz.",
      ],
      en: [
        "New Holland Wheel Loaders deliver high capacity for construction, agriculture and industrial handling.",
        "From the W100D to the W190 D and Forage Power variant, we offer original New Holland models.",
      ],
    },
    applications: [
      L("Toplu malzeme yükleme", "Bulk material loading"),
      L("Tarımsal taşıma", "Agricultural handling"),
      L("Taş ocağı ve stok yönetimi", "Quarry and stockpile management"),
    ],
    image: "/media/newholland/construction/wheel-loaders.jpg",
    products: wheelLoaders,
  },
  {
    slug: "backhoe-loaders",
    name: L("Kazıcı Yükleyiciler", "Backhoe Loaders"),
    card: L(
      "Ön yükleme ve arka kazıyı birleştiren D serisi beko loderler.",
      "D Series backhoe loaders combining front loading and rear digging.",
    ),
    tagline: L("İki işlev. Tek makine.", "Two functions. One machine."),
    intro: {
      tr: [
        "New Holland Backhoe Loaders; hendek, altyapı, yol bakımı ve genel inşaat için çok amaçlı çözümler sunar.",
      ],
      en: [
        "New Holland Backhoe Loaders provide multi-purpose solutions for trenching, utilities, road maintenance and general construction.",
      ],
    },
    applications: [
      L("Hendek ve altyapı", "Trenching and utilities"),
      L("Malzeme yükleme", "Material loading"),
      L("Belediye ve yol bakımı", "Municipal and road maintenance"),
    ],
    image: "/media/newholland/construction/backhoe-loaders.jpg",
    products: backhoeLoaders,
  },
  {
    slug: "skid-steer-loaders",
    name: L("Mini Lastikli Yükleyiciler", "Skid Steer Loaders"),
    card: L(
      "300 Series skid steer yükleyiciler; dar alanlarda hızlı çevrim ve çok ataşman.",
      "300 Series skid steers — fast cycles and many attachments in tight spaces.",
    ),
    tagline: L("Kompakt. Çevik. Çok yönlü.", "Compact. Agile. Versatile."),
    intro: {
      tr: [
        "New Holland 300 Series Skid Steer Loaders; çiftlik, peyzaj ve şantiye işlerinde yüksek çeviklik sunar.",
      ],
      en: [
        "New Holland 300 Series Skid Steer Loaders deliver high agility for farm, landscaping and site work.",
      ],
    },
    applications: [
      L("Yem ve balya taşıma", "Forage and bale handling"),
      L("Peyzaj ve temizlik", "Landscaping and clean-up"),
      L("Kar temizleme ve süpürme", "Snow clearing and sweeping"),
    ],
    image: "/media/newholland/construction/skid-steer-loaders.jpg",
    products: skidSteerLoaders,
  },
  {
    slug: "compact-track-loaders",
    name: L("Kompakt Paletli Yükleyiciler", "Compact Track Loaders"),
    card: L(
      "Yumuşak zeminde düşük baskı ve yüksek çekiş için kompakt paletli yükleyiciler.",
      "Compact track loaders for low ground pressure and high traction on soft ground.",
    ),
    tagline: L("Paletli denge. Yüksek çekiş.", "Tracked stability. High traction."),
    intro: {
      tr: [
        "New Holland Compact Track Loaders; yumuşak tarla, eğimli arazi ve düzensiz zeminlerde güvenli çalışma sağlar.",
      ],
      en: [
        "New Holland Compact Track Loaders enable confident work on soft fields, slopes and uneven ground.",
      ],
    },
    applications: [
      L("Yumuşak zemin taşıma", "Soft-ground handling"),
      L("Tesviye ve peyzaj", "Grading and landscaping"),
      L("Ağır ataşman işleri", "Heavy attachment work"),
    ],
    image: "/media/newholland/construction/compact-track-loaders.jpg",
    products: compactTrackLoaders,
  },
  {
    slug: "mini-track-loaders",
    name: L("Mini Paletli Yükleyiciler", "Mini Track Loaders"),
    card: L(
      "Dar geçitler ve hassas işler için mini paletli yükleyiciler.",
      "Mini track loaders for narrow access and precision work.",
    ),
    tagline: L("Küçük iz. Büyük iş.", "Small footprint. Big jobs."),
    intro: {
      tr: [
        "New Holland Mini Track Loaders; sınırlı erişim alanlarında malzeme taşıma ve ataşman işleri için tasarlanmıştır.",
      ],
      en: [
        "New Holland Mini Track Loaders are designed for material handling and attachment work in limited-access areas.",
      ],
    },
    applications: [
      L("Dar alan erişimi", "Narrow-access work"),
      L("Peyzaj", "Landscaping"),
      L("Hafif inşaat", "Light construction"),
    ],
    image: "/media/newholland/construction/mini-track-loaders.jpg",
    products: miniTrackLoaders,
  },
  {
    slug: "midi-crawler-excavators",
    name: L("Orta Sınıf Paletli Ekskavatörler", "Midi Crawler Excavators"),
    card: L(
      "Mono bom, iki parçalı bom ve sıfır kuyruk seçenekleriyle midi ekskavatörler.",
      "Midi excavators with mono boom, two-piece boom and zero-tail options.",
    ),
    tagline: L("Orta sınıf güç. Esnek bom.", "Midi power. Flexible boom."),
    intro: {
      tr: [
        "New Holland Midi Crawler Excavators; altyapı, tarım ve genel inşaat kazısında çok yönlü çözümler sunar.",
      ],
      en: [
        "New Holland Midi Crawler Excavators offer versatile solutions for utilities, agriculture and general excavation.",
      ],
    },
    applications: [
      L("Altyapı ve drenaj", "Utilities and drainage"),
      L("Hendek kazısı", "Trenching"),
      L("Genel inşaat", "General construction"),
    ],
    image: "/media/newholland/construction/midi-crawler-excavators.jpg",
    products: midiExcavators,
  },
  {
    slug: "mini-crawler-excavators",
    name: L("Mini Paletli Ekskavatörler", "Mini Crawler Excavators"),
    card: L(
      "1–6.5 ton sınıfı D serisi mini ekskavatörler; sıfır kuyruk ve değişken alt takım.",
      "1–6.5 t class D Series mini excavators with zero-tail and variable undercarriage.",
    ),
    tagline: L("Kompakt kazı. Maksimum erişim.", "Compact digging. Maximum access."),
    intro: {
      tr: [
        "New Holland Mini Crawler Excavators; peyzaj, tarım, konut ve dar alan kazısı için geniş model yelpazesi sunar.",
      ],
      en: [
        "New Holland Mini Crawler Excavators offer a wide range for landscaping, agriculture, residential and confined digging.",
      ],
    },
    applications: [
      L("Peyzaj ve bahçe", "Landscaping and gardening"),
      L("Dar alan kazısı", "Confined-space digging"),
      L("Altyapı kurulumu", "Utility installation"),
    ],
    image: "/media/newholland/construction/mini-crawler-excavators.jpg",
    products: miniExcavators,
  },
] as const;

function categoryFeatures(category: NhConstructionCategory): FeatureBlock[] {
  const own = constructionFeatures[category.slug];
  if (own) return own;
  const blocks: FeatureBlock[] = [
    { title: L("Seri hakkında", "About the range"), body: L(category.intro.tr.join(" "), category.intro.en.join(" ")) },
  ];
  if (category.applications.length) {
    blocks.push({
      title: L("Kullanım alanları", "Applications"),
      body: L(
        category.applications.map((a) => a.tr).join(", ") + ".",
        category.applications.map((a) => a.en).join(", ") + ".",
      ),
    });
  }
  return blocks;
}

export const constructionCategories: readonly NhConstructionCategory[] = constructionCategoriesBase.map((category) => {
  const features = categoryFeatures(category);
  return {
    ...category,
    products: category.products.map((product) => {
      const rows = product.specs.reduce((sum, sec) => sum + sec.rows.length, 0);
      const extra = constructionSpecs[product.name];
      return {
        ...product,
        specs: rows >= 3 || !extra ? product.specs : [...extra, ...product.specs],
        features,
        highlights: product.highlights?.length ? product.highlights : features.slice(0, 4).map((f) => f.title),
      };
    }),
  };
});

export const constructionProductCount = constructionCategories.reduce(
  (sum, cat) => sum + cat.products.length,
  0,
);

export function findConstructionCategory(slug: string) {
  return constructionCategories.find((c) => c.slug === slug);
}

export function findConstructionProduct(categorySlug: string, modelSlug: string) {
  const category = findConstructionCategory(categorySlug);
  if (!category) return undefined;
  const product = category.products.find((p) => p.slug === modelSlug);
  if (!product) return undefined;
  return { category, product };
}

export function allConstructionModelParams() {
  return constructionCategories.flatMap((category) =>
    category.products.map((product) => ({
      slug: category.slug,
      model: product.slug,
    })),
  );
}

export const constructionCategorySlugs = constructionCategories.map((c) => c.slug);
