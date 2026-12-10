import { tractorDetails, type ModelDetail } from "./model-details";
import type { FeatureBlock, Localized, NhProduct, NhTractorSeries, SpecSection } from "./types";

function L(tr: string, en: string): Localized {
  return { tr, en };
}

function section(title: Localized, rows: { tr: string; en: string; value: string }[]): SpecSection {
  return {
    title,
    rows: rows.map((r) => ({ label: L(r.tr, r.en), value: r.value })),
  };
}

function engineRows(values: {
  model?: string;
  ratedHp: string;
  maxHp?: string;
  epmHp?: string;
  torque: string;
  epmTorque?: string;
  torqueRise?: string;
  cylinders?: string;
  displacement?: string;
  injection?: string;
  emission?: string;
  fuel?: string;
  rpm?: string;
}): SpecSection {
  const rows: { tr: string; en: string; value: string }[] = [];
  if (values.model) rows.push({ tr: "Motor", en: "Engine", value: values.model });
  rows.push({ tr: "Nominal güç (ECE R120)", en: "Rated power (ECE R120)", value: values.ratedHp });
  if (values.maxHp) rows.push({ tr: "Maksimum güç (ECE R120)", en: "Max. power (ECE R120)", value: values.maxHp });
  if (values.epmHp)
    rows.push({
      tr: "EPM ile nominal / maks. güç",
      en: "Rated / max. power with EPM",
      value: values.epmHp,
    });
  rows.push({ tr: "Maksimum tork", en: "Max. torque", value: values.torque });
  if (values.epmTorque)
    rows.push({ tr: "EPM ile maksimum tork", en: "Max. torque with EPM", value: values.epmTorque });
  if (values.torqueRise) rows.push({ tr: "Tork rezervi", en: "Torque rise", value: values.torqueRise });
  if (values.cylinders)
    rows.push({ tr: "Silindir / hacim / aspirasyon", en: "Cylinders / capacity / aspiration", value: values.cylinders });
  if (values.displacement) rows.push({ tr: "Silindir hacmi", en: "Displacement", value: values.displacement });
  if (values.injection) rows.push({ tr: "Yakıt enjeksiyonu", en: "Fuel injection", value: values.injection });
  if (values.emission) rows.push({ tr: "Emisyon seviyesi", en: "Emission level", value: values.emission });
  if (values.rpm) rows.push({ tr: "Nominal motor devri", en: "Rated engine speed", value: values.rpm });
  if (values.fuel) rows.push({ tr: "Yakıt / AdBlue deposu", en: "Fuel / DEF tank", value: values.fuel });
  return section(L("Motor", "Engine"), rows);
}

type Enrichment = {
  tagline?: Localized;
  features?: FeatureBlock[];
  models?: Record<
    string,
    {
      summary?: Localized;
      highlights?: Localized[];
      specs?: SpecSection[];
    }
  >;
};

const T5S_FEATURES: FeatureBlock[] = [
  {
    title: L("Beklentilerin üstünde motor performansı", "Engine performance above expectations"),
    body: L(
      "3,6 litre 4 silindirli FPT F36 Common-Rail motor; 90–110 HP, düşük devirde yüksek tork ve Faz 5 / ECOBlue™ Compact HI-eSCR 2 emisyon teknolojisi. T5.110S’te 490 Nm (@1.300 d/dk) ve %46–47 tork rezervi ile ağır toprak işlerinde süreklilik sağlar.",
      "3.6-litre 4-cylinder FPT F36 Common-Rail engine; 90–110 hp, high low-rpm torque and Stage V / ECOBlue™ Compact HI-eSCR 2. The T5.110S delivers 490 Nm (@1,300 rpm) with ~46–47% torque rise for sustained heavy draft work.",
    ),
  },
  {
    title: L("Electronic Powershuttle ve Dynamic StartStop", "Electronic Powershuttle and Dynamic StartStop"),
    body: L(
      "12x12 şanzıman (isteğe bağlı 20x20 sürüngen), elektronik mekik ve üç kademeli tepki ayarı. Dynamic StartStop ile debriyajsız tek ayakla dur-kalk; yükleyici, balya ve sıra sonu işlerinde çevrim süresini kısaltır.",
      "12x12 transmission (optional 20x20 creeper), electronic shuttle with three aggressiveness levels. Dynamic StartStop enables one-foot, clutch-free stop-go — faster cycles for loader, baling and headland work.",
    ),
  },
  {
    title: L("Hidrolik, asansör ve hassas tarım", "Hydraulics, linkage and precision farming"),
    body: L(
      "Standart 64 l/dk, isteğe bağlı 82 l/dk MegaFlow™; arka kaldırma yaklaşık 4.390–4.700 kg. Class II ISOBUS, IntelliView™ IV, FieldOps™ ve opsiyonel Auto Guidance ile orta sınıfta büyük traktör teknolojisi.",
      "Standard 64 l/min, optional 82 l/min MegaFlow™; rear lift approx. 4,390–4,700 kg. Class II ISOBUS, IntelliView™ IV, FieldOps™ and optional Auto Guidance bring larger-tractor tech to the mid-range.",
    ),
  },
  {
    title: L("Kabin ve LU635 yükleyici uyumu", "Cab comfort and LU635 loader integration"),
    body: L(
      "Dört direkli kabin, ~76 dB, sunroof ve klima; U şeklinde egzoz ile önden görüş. Fabrika montajlı New Holland LU635 ön yükleyici ile dengeli ağırlık merkezi ve hızlı yön değiştirme.",
      "Four-pillar cab at ~76 dB with sunroof and A/C; U-shaped exhaust for forward visibility. Factory-fitted New Holland LU635 loader for balanced CG and fast shuttle work.",
    ),
  },
];

const TR6S_FEATURES: FeatureBlock[] = [
  {
    title: L("Horizon™ kabin", "Horizon™ cab"),
    body: L(
      "Tek parça ön cam ve geniş görüş; yaklaşık 69 dB(A) ses seviyesi ile uzun vardiyalarda yorgunluğu azaltır. Dijital-analog gösterge paneli AdBlue seviyesini yüzde olarak gösterir.",
      "One-piece windscreen and excellent visibility; around 69 dB(A) for long shifts. Combined digital/analogue cluster shows AdBlue level as a percentage.",
    ),
  },
  {
    title: L("Faz 5 NEF motor ve EPM", "Stage V NEF engine with EPM"),
    body: L(
      "FPT NEF ECOBlue™ HI-eSCR 2; 4 silindir 4,5 L veya 6 silindir 6,7 L. Nominal 116–145 HP, EPM ile ekstra güç (modele göre 34 HP’ye kadar). Bakım gerektirmeyen HI-eSCR 2 ile düşük emisyon.",
      "FPT NEF ECOBlue™ HI-eSCR 2; 4-cyl 4.5 L or 6-cyl 6.7 L. Rated 116–145 hp, with EPM boost (up to ~34 hp depending on model). Maintenance-free HI-eSCR 2 for Stage V compliance.",
    ),
  },
  {
    title: L("Yarı otomatik şanzıman ve hidrolik", "Semi-powershift and hydraulics"),
    body: L(
      "16x16 veya 17x16 yarı otomatik; 17. eko yol vitesi yakıt tasarrufu sağlar. 86 l/dk sabit veya 121 l/dk CCLS değişken pompa; maks. kaldırma ~7.864 kg. Terrolock™ otomatik çekiş yönetimi.",
      "16x16 or 17x16 semi-powershift; 17th eco road gear saves fuel. 86 l/min fixed or 121 l/min CCLS variable pump; max lift ~7,864 kg. Terrolock™ automatic traction management.",
    ),
  },
];

const T7_FEATURES: FeatureBlock[] = [
  {
    title: L("PLMI kabin ve SideWinder™ Ultra", "PLMI cab and SideWinder™ Ultra"),
    body: L(
      "Auto Command™ modellerde PLMI kabin: daha fazla cam ve hacim, IntelliView™ 12, SideWinder™ Ultra, CentreView™ ve kişiselleştirilebilir kumandalar. Kabin ve ön aks süspansiyonu standart donanımda.",
      "PLMI cab on Auto Command™ models: more glass and volume, IntelliView™ 12, SideWinder™ Ultra, CentreView™ and customisable controls. Cab and front-axle suspension as standard equipment.",
    ),
  },
  {
    title: L("FPT NEF Faz 5 / HI-eSCR 2", "FPT NEF Stage V / HI-eSCR 2"),
    body: L(
      "6 silindir / 6,75 L Common-Rail; nominal 140–260 HP, EPM ile maks. 300 HP’ye (T7.300). Yüksek tork rezervi ve kesintisiz güç eğrisi ağır sürüm ve nakliyede süreklilik sağlar.",
      "6-cylinder / 6.75 L Common-Rail; rated 140–260 hp, up to 300 hp max with EPM (T7.300). Strong torque rise and constant power for heavy draft and transport.",
    ),
  },
  {
    title: L("Range / Power / Auto Command™", "Range / Power / Auto Command™"),
    body: L(
      "Range Command™ yarı otomatik, Power Command™ tam otomatik ve ödüllü Auto Command™ CVT. CVT’de 4 mekanik nokta, Droop Control ve Active Stop/Start ile yakıt ve kontrol dengesi.",
      "Range Command™ semi-powershift, Power Command™ full powershift and award-winning Auto Command™ CVT. Four mechanical CVT points, Droop Control and Active Stop/Start balance fuel and control.",
    ),
  },
  {
    title: L("CCLS hidrolik güç", "CCLS hydraulic power"),
    body: L(
      "Kapalı devre yük algılamalı pompa (113–150 l/dk modele göre). Arka kaldırma 8.647 kg (standart dingil) / 10.464 kg (uzun dingil). Opsiyonel ön hidrolik ve ön PTO.",
      "Closed-centre load-sensing pumps (113–150 l/min by model). Rear lift 8,647 kg (SWB) / 10,464 kg (LWB). Optional front linkage and front PTO.",
    ),
  },
];

const T8_FEATURES: FeatureBlock[] = [
  {
    title: L("Cursor 9 güç ve 600 saat servis", "Cursor 9 power and 600-hour service"),
    body: L(
      "8,7 L FPT Cursor 9 ECOBlue™ HI-eSCR 2; 415–440 HP maksimum güç sınıfı, EPM ile ek güç ve 600 saat ana bakım aralığı.",
      "8.7 L FPT Cursor 9 ECOBlue™ HI-eSCR 2; 415–440 hp maximum class, EPM power growth and 600-hour main service interval.",
    ),
  },
  {
    title: L("IntelliView™ 12 ve SideWinder™ Ultra", "IntelliView™ 12 and SideWinder™ Ultra"),
    body: L(
      "Yenilenmiş kabin, kişiselleştirilebilir kol dayama ve IntelliView™ 12. FieldOps™ ile uzaktan izleme ve bağlı makine desteği.",
      "Redesigned cab, customisable armrest and IntelliView™ 12. FieldOps™ enables remote viewing and connected-machine support.",
    ),
  },
  {
    title: L("Ultra Command™ / Auto Command™ / SmartTrax™", "Ultra Command™ / Auto Command™ / SmartTrax™"),
    body: L(
      "21x5 Ultra Command™ full powershift veya Auto Command™ CVT. Segmentte uzun dingil mesafesi (3.550 mm). T8.440’ta SmartTrax™ yarı palet seçeneği.",
      "21x5 Ultra Command™ full powershift or Auto Command™ CVT. Segment-leading 3,550 mm wheelbase. SmartTrax™ half-track option on T8.440.",
    ),
  },
  {
    title: L("Yüksek debili CCLS hidrolik", "High-flow CCLS hydraulics"),
    body: L(
      "Standart 157 l/dk; yüksek debi seçenekleri Ultra Command’ta 236 l/dk (opsiyonel 236+122), Auto Command’ta 221 l/dk (opsiyonel 221+114).",
      "Standard 157 l/min; high-flow options up to 236 l/min (optional 236+122) on Ultra Command and 221 l/min (optional 221+114) on Auto Command.",
    ),
  },
];

const T5_DC_FEATURES: FeatureBlock[] = [
  {
    title: L("Yerli F36 motor", "Domestic F36 engine"),
    body: L(
      "TürkTraktör üretimi F36 Common-Rail; 90–117 HP, 380–506 Nm (@1.300 d/dk), Faz 5 ve elektronik akü şalteri. 128 / 16 L yakıt / AdBlue.",
      "TürkTraktör-built F36 Common-Rail; 90–117 hp, 380–506 Nm (@1,300 rpm), Stage V and electronic battery cut-off. 128 / 16 L fuel / DEF.",
    ),
  },
  {
    title: L("Hi-Lo Dual Command şanzıman", "Hi-Lo Dual Command transmission"),
    body: L(
      "24x24 Hi-Lo; isteğe bağlı 40x40 sürüngen ile 0,19 km/h’e kadar. Elektronik Power Shuttle ile debriyajsız yön değişimi ve TTConnect filo takibi standart.",
      "24x24 Hi-Lo; optional 40x40 creeper down to 0.19 km/h. Electronic Power Shuttle for clutch-free shuttle and standard TTConnect fleet tracking.",
    ),
  },
  {
    title: L("5.000 kg asansör ve PTO", "5,000 kg linkage and PTO"),
    body: L(
      "Elektronik Lift-O-Matic™, 5.000 kg kaldırma, 6 hidrolik çıkış, çamurluk üstü kontroller. 540 / 540E / 1000 ve senkron PTO standart.",
      "Electronic Lift-O-Matic™, 5,000 kg lift, 6 remotes, fender controls. 540 / 540E / 1000 and ground-speed PTO as standard.",
    ),
  },
];

const enrichments: Record<string, Enrichment> = {
  t5s: {
    tagline: L("90–110 HP · F36 Stage V · Powershuttle", "90–110 hp · F36 Stage V · Powershuttle"),
    features: T5S_FEATURES,
    models: {
      "t5-90s": {
        summary: L(
          "T5.90S: 90 HP / 380 Nm F36 Stage V; 12x12 şanzıman, ~4.390 kg asansör, 129/12,5 L yakıt/AdBlue — yükleyici ve genel tarla işleri için giriş modeli.",
          "T5.90S: 90 hp / 380 Nm F36 Stage V; 12x12 transmission, ~4,390 kg lift, 129/12.5 L fuel/DEF — entry model for loader and general field work.",
        ),
        highlights: [
          L("90 HP · 380 Nm @ 1.300 d/dk", "90 hp · 380 Nm @ 1,300 rpm"),
          L("Tork rezervi %39", "Torque rise 39%"),
          L("Dingil 2.350 mm · kabinli ağırlık ~4.350 kg", "Wheelbase 2,350 mm · cab weight ~4,350 kg"),
        ],
        specs: [
          engineRows({
            model: "FPT F36",
            ratedHp: "66 kW / 90 hp",
            torque: "380 Nm @ 1,300 rpm",
            torqueRise: "39%",
            cylinders: "4 / Turbo-Intercooler",
            displacement: "3.6 L",
            injection: "Common-Rail",
            emission: "Stage V / Faz 5",
            fuel: "129 / 12.5 L",
            rpm: "1,900 rpm (max hp)",
          }),
          section(L("Şanzıman", "Transmission"), [
            { tr: "Tip", en: "Type", value: "12x12 synchro / electronic powershuttle (opt. 20x20 creeper)" },
            { tr: "Maks. hız", en: "Max. speed", value: "40 km/h" },
          ]),
          section(L("Hidrolik ve asansör", "Hydraulics & linkage"), [
            { tr: "Pompa debisi", en: "Pump flow", value: "64 l/min (opt. 82 l/min MegaFlow™)" },
            { tr: "Arka kaldırma", en: "Rear lift capacity", value: "4,390 kg" },
            { tr: "Lift-O-Matic™", en: "Lift-O-Matic™", value: "Standard" },
          ]),
          section(L("PTO", "PTO"), [
            { tr: "Tip", en: "Type", value: "Servo / electro-hydraulic (Powershuttle)" },
            { tr: "Devirler", en: "Speeds", value: "540 / 540E (1000 available)" },
          ]),
          section(L("Ölçüler ve ağırlık", "Dimensions & weight"), [
            { tr: "Dingil açıklığı", en: "Wheelbase", value: "2,350 mm" },
            { tr: "Kabinli ağırlık (balastsız)", en: "Cab shipping weight", value: "approx. 4,350 kg" },
          ]),
        ],
      },
      "t5-100s": {
        summary: L(
          "T5.100S: 101 HP / 450 Nm; %47 tork rezervi ile orta sınıf toprak işleme ve hayvancılıkta dengeli güç.",
          "T5.100S: 101 hp / 450 Nm; 47% torque rise for balanced mid-range tillage and livestock work.",
        ),
        highlights: [
          L("101 HP · 450 Nm", "101 hp · 450 Nm"),
          L("Tork rezervi %47", "Torque rise 47%"),
          L("Electronic Powershuttle + Dynamic StartStop", "Electronic Powershuttle + Dynamic StartStop"),
        ],
        specs: [
          engineRows({
            model: "FPT F36",
            ratedHp: "74 kW / 101 hp",
            torque: "450 Nm @ 1,300 rpm",
            torqueRise: "47%",
            cylinders: "4 / Turbo-Intercooler",
            displacement: "3.6 L",
            injection: "Common-Rail",
            emission: "Stage V / Faz 5",
            fuel: "129 / 12.5 L",
          }),
          section(L("Şanzıman", "Transmission"), [
            { tr: "Tip", en: "Type", value: "12x12 electronic powershuttle (opt. 20x20 creeper)" },
            { tr: "Maks. hız", en: "Max. speed", value: "40 km/h" },
          ]),
          section(L("Hidrolik ve asansör", "Hydraulics & linkage"), [
            { tr: "Pompa debisi", en: "Pump flow", value: "64 l/min (opt. 82 l/min)" },
            { tr: "Arka kaldırma", en: "Rear lift capacity", value: "4,390–4,700 kg (market/config)" },
          ]),
          section(L("Ölçüler ve ağırlık", "Dimensions & weight"), [
            { tr: "Dingil açıklığı", en: "Wheelbase", value: "2,350 mm" },
            { tr: "Kabinli ağırlık", en: "Cab weight", value: "approx. 4,350 kg" },
          ]),
        ],
      },
      "t5-110s": {
        summary: L(
          "T5.110S: serinin tepesi — 110 HP / 490 Nm; ağır toprak işleme, yüksek hidrolik talep ve fabrika LU635 yükleyici paketleri için.",
          "T5.110S: range-topper — 110 hp / 490 Nm; for heavier tillage, higher hydraulic demand and factory LU635 loader packages.",
        ),
        highlights: [
          L("110 HP · 490 Nm @ 1.300 d/dk", "110 hp · 490 Nm @ 1,300 rpm"),
          L("Tork rezervi %46", "Torque rise 46%"),
          L("ISOBUS Class II · opsiyonel Auto Guidance", "ISOBUS Class II · optional Auto Guidance"),
        ],
        specs: [
          engineRows({
            model: "FPT F36",
            ratedHp: "81 kW / 110 hp",
            torque: "490 Nm @ 1,300 rpm",
            torqueRise: "46%",
            cylinders: "4 / Turbo-Intercooler",
            displacement: "3.6 L",
            injection: "Common-Rail",
            emission: "Stage V / Faz 5",
            fuel: "129 / 12.5 L",
          }),
          section(L("Şanzıman", "Transmission"), [
            { tr: "Tip", en: "Type", value: "12x12 electronic powershuttle (opt. 20x20 creeper)" },
            { tr: "Dynamic StartStop", en: "Dynamic StartStop", value: "Standard (3 response levels)" },
          ]),
          section(L("Hidrolik ve asansör", "Hydraulics & linkage"), [
            { tr: "Pompa debisi", en: "Pump flow", value: "64 l/min (opt. 82 l/min MegaFlow™)" },
            { tr: "Arka kaldırma", en: "Rear lift capacity", value: "up to ~4,700 kg" },
          ]),
          section(L("Hassas tarım", "Precision farming"), [
            { tr: "ISOBUS", en: "ISOBUS", value: "Class II" },
            { tr: "Ekran", en: "Display", value: "IntelliView™ IV (optional)" },
            { tr: "Telematics", en: "Telematics", value: "FieldOps™ / optional lifetime connectivity" },
          ]),
        ],
      },
    },
  },
  tr6s: {
    tagline: L("116–145 HP · Yerli montaj · Horizon™", "116–145 hp · Local assembly · Horizon™"),
    features: TR6S_FEATURES,
    models: {
      "tr6-125s": {
        summary: L(
          "TR6.125S: 116 HP nominal / 125 HP maks.; 4 silindir 4,5 L NEF, EPM ile 131/145 HP bandı — yüksek güçlü yerli seri giriş modeli.",
          "TR6.125S: 116 hp rated / 125 hp max; 4-cyl 4.5 L NEF, EPM band 131/145 hp — entry to the high-power domestic range.",
        ),
        highlights: [
          L("116 HP nominal · 125 HP maks.", "116 hp rated · 125 hp max"),
          L("EPM: 131 / 145 HP", "EPM: 131 / 145 hp"),
          L("528 Nm (EPM 590 Nm)", "528 Nm (EPM 590 Nm)"),
        ],
        specs: [
          engineRows({
            model: "FPT NEF",
            ratedHp: "116 hp",
            maxHp: "125 hp",
            epmHp: "131 / 145 hp",
            torque: "528 Nm @ 1,500 rpm",
            epmTorque: "590 Nm",
            torqueRise: "41% / 42% (std / EPM)",
            cylinders: "4 / Turbo-Intercooler",
            displacement: "4.5 L",
            injection: "Common-Rail",
            emission: "Faz 5 / HI-eSCR 2",
            fuel: "218 / 39 L",
            rpm: "2,200 rpm",
          }),
          section(L("Şanzıman ve hidrolik", "Transmission & hydraulics"), [
            { tr: "Şanzıman", en: "Transmission", value: "16x16 / 17x16 semi-powershift" },
            { tr: "Pompa", en: "Pump", value: "86 l/min fixed or 121 l/min CCLS (config)" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "7,864 kg" },
          ]),
        ],
      },
      "tr6-135s": {
        summary: L("TR6.135S: 125/135 HP; 560 Nm, EPM ile 140/155 HP.", "TR6.135S: 125/135 hp; 560 Nm, EPM 140/155 hp."),
        highlights: [L("125 HP nominal · 135 HP maks.", "125 hp rated · 135 hp max"), L("560 Nm (EPM 640 Nm)", "560 Nm (EPM 640 Nm)")],
        specs: [
          engineRows({
            model: "FPT NEF 4.5 L",
            ratedHp: "125 hp",
            maxHp: "135 hp",
            epmHp: "140 / 155 hp",
            torque: "560 Nm @ 1,500 rpm",
            epmTorque: "640 Nm",
            cylinders: "4 / Turbo-Intercooler",
            emission: "Faz 5 / HI-eSCR 2",
            fuel: "218 / 39 L",
            rpm: "2,200 rpm",
          }),
          section(L("Hidrolik", "Hydraulics"), [
            { tr: "Arka kaldırma", en: "Rear lift", value: "7,864 kg" },
            { tr: "PTO", en: "PTO", value: "540 / 540E / 1000 automatic" },
          ]),
        ],
      },
      "tr6-145s": {
        summary: L("TR6.145S: 135/145 HP; 605 Nm, EPM 155/169 HP — 4 silindir üst model.", "TR6.145S: 135/145 hp; 605 Nm, EPM 155/169 hp — top 4-cylinder."),
        highlights: [L("135 HP nominal · 145 HP maks.", "135 hp rated · 145 hp max"), L("605 Nm (EPM 700 Nm)", "605 Nm (EPM 700 Nm)")],
        specs: [
          engineRows({
            model: "FPT NEF 4.5 L",
            ratedHp: "135 hp",
            maxHp: "145 hp",
            epmHp: "155 / 169 hp",
            torque: "605 Nm @ 1,500 rpm",
            epmTorque: "700 Nm",
            cylinders: "4 / Turbo-Intercooler",
            emission: "Faz 5 / HI-eSCR 2",
            fuel: "218 / 39 L",
          }),
        ],
      },
      "tr6-160s": {
        summary: L(
          "TR6.160S: 6 silindir 6,7 L; 135 HP nominal / 145 HP maks., EPM 150/164 HP — yüksek çekiş ve 17x16 eko vites.",
          "TR6.160S: 6-cyl 6.7 L; 135 hp rated / 145 hp max, EPM 150/164 hp — high draft with 17x16 eco gear.",
        ),
        highlights: [L("6 silindir / 6,7 L", "6-cylinder / 6.7 L"), L("611 Nm (EPM 707 Nm)", "611 Nm (EPM 707 Nm)")],
        specs: [
          engineRows({
            model: "FPT NEF 6.7 L",
            ratedHp: "135 hp",
            maxHp: "145 hp",
            epmHp: "150 / 164 hp",
            torque: "611 Nm @ 1,500 rpm",
            epmTorque: "707 Nm",
            cylinders: "6 / Turbo-Intercooler / 24 valves",
            displacement: "6.7 L",
            emission: "Faz 5 / HI-eSCR 2",
            fuel: "218 / 39 L",
          }),
          section(L("Şanzıman", "Transmission"), [
            { tr: "Tip", en: "Type", value: "17x16 semi-powershift (eco 17th)" },
            { tr: "Pompa", en: "Pump", value: "121 l/min CCLS" },
          ]),
        ],
      },
      "tr6-170s": {
        summary: L(
          "TR6.170S: serinin tepesi — 145 HP nominal / 150 HP maks., EPM ile 165/175 HP ve 650–738 Nm.",
          "TR6.170S: range-topper — 145 hp rated / 150 hp max, EPM 165/175 hp and 650–738 Nm.",
        ),
        highlights: [L("145 HP nominal · EPM 175 HP maks.", "145 hp rated · EPM 175 hp max"), L("650 Nm (EPM 738 Nm)", "650 Nm (EPM 738 Nm)")],
        specs: [
          engineRows({
            model: "FPT NEF 6.7 L",
            ratedHp: "145 hp",
            maxHp: "150 hp",
            epmHp: "165 / 175 hp",
            torque: "650 Nm @ 1,500 rpm",
            epmTorque: "738 Nm",
            cylinders: "6 / Turbo-Intercooler / 24 valves",
            displacement: "6.7 L",
            emission: "Faz 5 / HI-eSCR 2",
            fuel: "218 / 39 L",
          }),
          section(L("Hidrolik ve PTO", "Hydraulics & PTO"), [
            { tr: "Arka kaldırma", en: "Rear lift", value: "7,864 kg" },
            { tr: "PTO", en: "PTO", value: "540 / 540E / 1000 automatic" },
            { tr: "Terrolock™", en: "Terrolock™", value: "Standard traction management" },
          ]),
        ],
      },
    },
  },
  t7: {
    tagline: L("140–260 HP · Range / Power / Auto Command™", "140–260 hp · Range / Power / Auto Command™"),
    features: T7_FEATURES,
    models: {
      "t7-165s": {
        summary: L("T7.165s: 150 HP nominal / 165 HP maks.; Range Command™ 18x6, 700 Nm.", "T7.165s: 150 hp rated / 165 hp max; Range Command™ 18x6, 700 Nm."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "150 hp",
            maxHp: "165 hp",
            torque: "700 Nm",
            torqueRise: "47%",
            cylinders: "6 / 6.75 L / Turbo-Intercooler",
            emission: "Faz 5 (HI-eSCR2)",
            rpm: "2,200 rpm",
          }),
          section(L("Şanzıman / hidrolik", "Transmission / hydraulics"), [
            { tr: "Şanzıman", en: "Transmission", value: "Range Command™ 18x6" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "8,647 kg" },
            { tr: "Pompa", en: "Pump", value: "113 l/min CCLS" },
            { tr: "Dingil", en: "Wheelbase", value: "2,774 mm" },
          ]),
        ],
      },
      "t7-175": {
        summary: L("T7.175: 140/155 HP; EPM 175 HP, 655–750 Nm.", "T7.175: 140/155 hp; EPM 175 hp, 655–750 Nm."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "140 hp",
            maxHp: "155 hp",
            epmHp: "175 hp (EPM)",
            torque: "655 Nm",
            epmTorque: "750 Nm",
            emission: "Faz 5 (HI-eSCR2)",
          }),
        ],
      },
      "t7-190": {
        summary: L("T7.190: 150/160 HP; EPM 190 HP, 700–805 Nm.", "T7.190: 150/160 hp; EPM 190 hp, 700–805 Nm."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "150 hp",
            maxHp: "160 hp",
            epmHp: "190 hp (EPM)",
            torque: "700 Nm",
            epmTorque: "805 Nm",
            emission: "Faz 5 (HI-eSCR2)",
          }),
        ],
      },
      "t7-210": {
        summary: L("T7.210: 165/180 HP; EPM 210 HP, 770–875 Nm — standart dingil çok yönlü model.", "T7.210: 165/180 hp; EPM 210 hp, 770–875 Nm — versatile SWB model."),
        highlights: [L("165 HP nominal · 770 Nm", "165 hp rated · 770 Nm"), L("Range Command™ 19x6", "Range Command™ 19x6")],
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "165 hp",
            maxHp: "180 hp",
            epmHp: "210 hp (EPM)",
            torque: "770 Nm",
            epmTorque: "875 Nm",
            torqueRise: "46%",
            emission: "Faz 5 (HI-eSCR2)",
            fuel: "400 / 54 L (class)",
          }),
          section(L("Aktarma / hidrolik", "Driveline / hydraulics"), [
            { tr: "Şanzıman", en: "Transmission", value: "Range Command™ 19x6" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "8,647 kg" },
            { tr: "Dingil", en: "Wheelbase", value: "2,774 mm" },
            { tr: "Ağırlık", en: "Weight", value: "approx. 6,700 kg" },
          ]),
        ],
      },
      "t7-230": {
        summary: L("T7.230: 180/200 HP; EPM 230 HP, 840–940 Nm — Power/Auto Command, uzun dingil.", "T7.230: 180/200 hp; EPM 230 hp, 840–940 Nm — Power/Auto Command, LWB."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "180 hp",
            maxHp: "200 hp",
            epmHp: "230 hp (EPM)",
            torque: "840 Nm",
            epmTorque: "940 Nm",
            emission: "Faz 5 (HI-eSCR2)",
          }),
          section(L("Aktarma / hidrolik", "Driveline / hydraulics"), [
            { tr: "Şanzıman", en: "Transmission", value: "Power Command™ 19x6 / Auto Command™ CVT" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "10,464 kg" },
            { tr: "Pompa", en: "Pump", value: "120 / 150 l/min" },
            { tr: "Dingil", en: "Wheelbase", value: "2,884 mm" },
          ]),
        ],
      },
      "t7-245": {
        summary: L("T7.245: 200/220 HP; EPM 245 HP, 930–1.035 Nm.", "T7.245: 200/220 hp; EPM 245 hp, 930–1,035 Nm."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "200 hp",
            maxHp: "220 hp",
            epmHp: "245 hp (EPM)",
            torque: "930 Nm",
            epmTorque: "1,035 Nm",
            emission: "Faz 5 (HI-eSCR2)",
          }),
        ],
      },
      "t7-260": {
        summary: L("T7.260: 220/240 HP; EPM 260 HP, 1.000–1.100 Nm.", "T7.260: 220/240 hp; EPM 260 hp, 1,000–1,100 Nm."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "220 hp",
            maxHp: "240 hp",
            epmHp: "260 hp (EPM)",
            torque: "1,000 Nm",
            epmTorque: "1,100 Nm",
            emission: "Faz 5 (HI-eSCR2)",
          }),
        ],
      },
      "t7-270": {
        summary: L("T7.270: 240/260 HP; EPM 270 HP, Auto Command™ CVT odaklı üst model.", "T7.270: 240/260 hp; EPM 270 hp, Auto Command™ CVT flagship of the classic T7 line."),
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L",
            ratedHp: "240 hp",
            maxHp: "260 hp",
            epmHp: "270 hp (EPM)",
            torque: "1,100 Nm",
            epmTorque: "1,160 Nm",
            emission: "Faz 5 (HI-eSCR2)",
            fuel: "470 / 54 L (class)",
          }),
          section(L("Aktarma", "Driveline"), [
            { tr: "Şanzıman", en: "Transmission", value: "Auto Command™ CVT" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "10,464 kg" },
            { tr: "Ekran", en: "Display", value: "IntelliView™ 12" },
          ]),
        ],
      },
      "t7-300": {
        summary: L(
          "T7.300 AC PLMI: 260 HP nominal / 280 HP maks., EPM ile 300 HP; e-VGT, ağır hizmet aks ve hidrolik+pnömatik römork freni.",
          "T7.300 AC PLMI: 260 hp rated / 280 hp max, 300 hp with EPM; e-VGT, heavy-duty axles and hydraulic+pneumatic trailer brakes.",
        ),
        highlights: [
          L("300 HP EPM maksimum", "300 hp EPM maximum"),
          L("PLMI kabin · IntelliView™ 12", "PLMI cab · IntelliView™ 12"),
          L("Class 4.5 ön aks", "Class 4.5 front axle"),
        ],
        specs: [
          engineRows({
            model: "FPT NEF 6.75 L e-VGT",
            ratedHp: "260 hp",
            maxHp: "280 hp",
            epmHp: "300 hp (EPM)",
            torque: "— / 1,250 Nm (EPM)",
            emission: "Faz 5 (HI-eSCR2)",
          }),
          section(L("Donanım", "Equipment"), [
            { tr: "Şanzıman", en: "Transmission", value: "Auto Command™ CVT" },
            { tr: "Römork freni", en: "Trailer brakes", value: "Hydraulic + pneumatic (standard)" },
            { tr: "Ön aks", en: "Front axle", value: "Class 4.5 heavy-duty" },
          ]),
        ],
      },
    },
  },
  "t5-dual-command": {
    tagline: L("90–117 HP · Hi-Lo · TTConnect", "90–117 hp · Hi-Lo · TTConnect"),
    features: T5_DC_FEATURES,
    models: {
      "t5-90-dual-command": {
        summary: L("T5.90 Dual Command: 90 HP / 380 Nm; 24x24 Hi-Lo, 5.000 kg asansör.", "T5.90 Dual Command: 90 hp / 380 Nm; 24x24 Hi-Lo, 5,000 kg lift."),
        specs: [
          engineRows({
            model: "F36 (TürkTraktör)",
            ratedHp: "90 hp",
            torque: "380 Nm @ 1,300 rpm",
            torqueRise: "39%",
            cylinders: "4 / Turbo-Intercooler",
            displacement: "3.6 L",
            emission: "Faz 5",
            fuel: "128 / 16 L",
          }),
          section(L("Şanzıman / hidrolik", "Transmission / hydraulics"), [
            { tr: "Şanzıman", en: "Transmission", value: "24x24 Hi-Lo (opt. 40x40 creeper)" },
            { tr: "Arka kaldırma", en: "Rear lift", value: "5,000 kg" },
            { tr: "Dingil", en: "Wheelbase", value: "2,463 mm" },
          ]),
        ],
      },
      "t5-100-dual-command": {
        summary: L("T5.100 Dual Command: 100 HP / 450 Nm; %47 tork rezervi.", "T5.100 Dual Command: 100 hp / 450 Nm; 47% torque rise."),
        specs: [
          engineRows({
            model: "F36",
            ratedHp: "100 hp",
            torque: "450 Nm @ 1,300 rpm",
            torqueRise: "47%",
            displacement: "3.6 L",
            emission: "Faz 5",
            fuel: "128 / 16 L",
          }),
        ],
      },
      "t5-110-dual-command": {
        summary: L("T5.110 Dual Command: 110 HP / 490 Nm.", "T5.110 Dual Command: 110 hp / 490 Nm."),
        specs: [
          engineRows({
            model: "F36",
            ratedHp: "110 hp",
            torque: "490 Nm @ 1,300 rpm",
            torqueRise: "46%",
            displacement: "3.6 L",
            emission: "Faz 5",
            fuel: "128 / 16 L",
          }),
        ],
      },
      "t5-120-dual-command": {
        summary: L("T5.120 Dual Command: 117 HP / 506 Nm — Dual Command tepesi.", "T5.120 Dual Command: 117 hp / 506 Nm — Dual Command range-topper."),
        specs: [
          engineRows({
            model: "F36",
            ratedHp: "117 hp",
            torque: "506 Nm @ 1,300 rpm",
            torqueRise: "42%",
            displacement: "3.6 L",
            emission: "Faz 5",
            fuel: "128 / 16 L",
          }),
          section(L("Hidrolik / PTO", "Hydraulics / PTO"), [
            { tr: "Arka kaldırma", en: "Rear lift", value: "5,000 kg electronic Lift-O-Matic™" },
            { tr: "PTO", en: "PTO", value: "540 / 540E / 1000 + ground speed" },
            { tr: "TTConnect", en: "TTConnect", value: "Standard fleet tracking" },
          ]),
        ],
      },
    },
  },
  "t8-genesis": {
    tagline: L("415–440 HP · PLM Intelligence™", "415–440 hp · PLM Intelligence™"),
    features: T8_FEATURES,
    models: {
      "t8-genesis": {
        summary: L(
          "T8 GENESIS™ with PLM Intelligence™: Cursor 9, Ultra/Auto Command, IntelliView™ 12, SmartTrax™ seçeneği — büyük işletme ve yüklenici için bayrak model.",
          "T8 GENESIS™ with PLM Intelligence™: Cursor 9, Ultra/Auto Command, IntelliView™ 12, optional SmartTrax™ — flagship for large farms and contractors.",
        ),
        highlights: [
          L("415–440 HP maksimum sınıf", "415–440 hp maximum class"),
          L("3.550 mm dingil mesafesi", "3,550 mm wheelbase"),
          L("157–236 l/dk hidrolik", "157–236 l/min hydraulics"),
        ],
        specs: [
          engineRows({
            model: "FPT Cursor 9 8.7 L",
            ratedHp: "up to ~380–400 hp class (by config)",
            maxHp: "415–440 hp max (by model)",
            epmHp: "up to +55 hp EPM",
            torque: "High torque @ 1,300–1,400 rpm (EPM)",
            cylinders: "6 / Cursor 9",
            displacement: "8.7 L",
            injection: "High-pressure Common Rail",
            emission: "Stage V ECOBlue™ HI-eSCR 2",
            fuel: "Large Auto/Ultra/SmartTrax tanks + AdBlue",
          }),
          section(L("Şanzıman", "Transmission"), [
            { tr: "Ultra Command™", en: "Ultra Command™", value: "21x5 full powershift (40 ECO / 50 kph)" },
            { tr: "Auto Command™", en: "Auto Command™", value: "CVT 40 ECO / 50 kph" },
          ]),
          section(L("Hidrolik", "Hydraulics"), [
            { tr: "Standart debi", en: "Standard flow", value: "157 l/min CCLS" },
            { tr: "Yüksek debi", en: "High flow", value: "up to 236 l/min (UC) / 221 l/min (AC)" },
          ]),
          section(L("Şasi", "Chassis"), [
            { tr: "Dingil", en: "Wheelbase", value: "3,550 mm" },
            { tr: "SmartTrax™", en: "SmartTrax™", value: "Optional on T8.440" },
            { tr: "Servis aralığı", en: "Service interval", value: "600 hours" },
          ]),
        ],
      },
    },
  },
};

function mergeProduct(base: NhProduct, patch?: Enrichment["models"] extends infer M ? M extends Record<string, infer V> ? V : never : never): NhProduct {
  if (!patch) return base;
  return {
    ...base,
    summary: patch.summary ?? base.summary,
    highlights: patch.highlights ?? base.highlights,
    specs: patch.specs && patch.specs.length ? patch.specs : base.specs,
  };
}

function defaultFeatures(series: NhTractorSeries): FeatureBlock[] {
  return [
    {
      title: L("New Holland orijinal seri", "Genuine New Holland series"),
      body: series.summary,
    },
    {
      title: L("Bayilik ve teklif desteği", "Dealership and quotation support"),
      body: L(
        "Hectare, New Holland resmi satıcısı olarak model seçimi, teknik konfigürasyon ve ihracat sürecinde yanınızdadır. İhtiyacınız olan donanımı paylaşın; üretici verilerine göre teklif hazırlayalım.",
        "As an authorised New Holland dealer, Hectare supports model selection, technical configuration and export. Share the equipment you need and we will prepare a quotation from manufacturer data.",
      ),
    },
    {
      title: L("Konfigürasyon seçenekleri", "Configuration options"),
      body: L(
        "Donanım paketleri, şanzıman ve opsiyonlar modele göre değişir. Kullanımınıza uygun konfigürasyonu satış ekibimizle birlikte belirleyebilirsiniz.",
        "Equipment packages, transmissions and options vary by model. Our sales team will help you specify the right configuration for your work.",
      ),
    },
  ];
}

/** Apply researched New Holland marketing + per-model specs onto the base catalogue. */
function enrichTractorSeriesListBase(list: readonly NhTractorSeries[]): NhTractorSeries[] {
  return list.map((series) => {
    const extra = enrichments[series.slug];
    if (!extra) {
      return {
        ...series,
        features: series.features?.length ? series.features : defaultFeatures(series),
        models: series.models.map((m) => ({
          ...m,
          highlights:
            m.highlights ??
            [
              L(`New Holland ${m.name}`, `New Holland ${m.name}`),
              L("Teklif ile teknik doğrulama", "Technical confirmation with quotation"),
            ],
        })),
      };
    }

    const models = series.models.map((model) => mergeProduct(model, extra.models?.[model.slug]));

    // Add T7.300 if missing
    if (series.slug === "t7" && !models.some((m) => m.slug === "t7-300") && extra.models?.["t7-300"]) {
      const patch = extra.models["t7-300"];
      models.push(
        mergeProduct(
          {
            slug: "t7-300",
            brand: "New Holland",
            name: "T7.300",
            title: L("New Holland T7.300", "New Holland T7.300"),
            summary: patch.summary!,
            markets: ["tr"],
            highlights: patch.highlights,
            images: ["/media/newholland/tractors/t7-300.jpg"],
            specs: patch.specs ?? [],
            sourceUrls: { tr: series.sourceUrls.tr },
          },
          patch,
        ),
      );
    }

    return {
      ...series,
      tagline: extra.tagline ?? series.tagline,
      features: extra.features ?? series.features ?? defaultFeatures(series),
      models,
    };
  });
}

const specRowCount = (p: NhProduct) => p.specs.reduce((sum, s) => sum + s.rows.length, 0);

/** Model code such as "T7.290", "T4.90B" or "60-66s"; null for range names like "T6 Auto Command". */
function modelCode(name: string): string | null {
  const m = name.match(/^([A-Z]+\d*[.-]\d+[A-Z]?|\d+-\d+s)/i);
  return m ? m[1].toLowerCase() : null;
}

function matchDetail(name: string, details: ModelDetail[]): ModelDetail | undefined {
  const exact = details.find((d) => d.name.toLowerCase() === name.toLowerCase());
  if (exact) return exact;
  const code = modelCode(name);
  if (!code) return undefined;
  return details.find((d) => {
    const n = d.name.toLowerCase();
    return n === code || (n.startsWith(code) && !/[a-z0-9]/.test(n.charAt(code.length)));
  });
}

function rangeSection(details: ModelDetail[]): SpecSection {
  return {
    title: L("Serideki modeller", "Models in the range"),
    rows: details.map((d) => ({
      label: L(d.name, d.name),
      value: [d.hp, d.torque].filter(Boolean).join(" · ") || d.engine || d.trans || "—",
    })),
  };
}

/** Rows that every model of the range shares (engine, lift, wheelbase...), for range-level pages. */
function commonSection(details: ModelDetail[]): SpecSection | null {
  if (details.length < 2) return null;
  const key = (r: { label: Localized; value: string | Localized }) =>
    `${r.label.tr}=${typeof r.value === "string" ? r.value : r.value.tr}`;
  const first = details[0].specs.flatMap((s) => s.rows);
  const rows = first.filter((r) =>
    details.every((d) => d.specs.some((s) => s.rows.some((x) => key(x) === key(r)))),
  );
  const hps = details.map((d) => parseInt(d.hp, 10)).filter((n) => !Number.isNaN(n));
  const out = [...rows];
  if (hps.length > 1) {
    const lo = Math.min(...hps);
    const hi = Math.max(...hps);
    if (lo !== hi) out.unshift({ label: L("Güç aralığı", "Power range"), value: `${lo}–${hi} hp` });
  }
  return out.length ? { title: L("Seri ortak verileri", "Range data"), rows: out } : null;
}

function detailHighlights(d: ModelDetail): Localized[] {
  const out: Localized[] = [];
  if (d.hp) out.push(L(`${d.hp} maksimum güç`, `${d.hp} max. power`));
  if (d.torque) out.push(L(`${d.torque} maksimum tork`, `${d.torque} max. torque`));
  if (d.engine) out.push(L(`${d.engine} motor`, `${d.engine} engine`));
  if (d.trans) out.push(L(`${d.trans} şanzıman`, `${d.trans} transmission`));
  return out.slice(0, 4);
}

/** Apply researched New Holland marketing + per-model specs onto the base catalogue. */
export function enrichTractorSeriesList(list: readonly NhTractorSeries[]): NhTractorSeries[] {
  return enrichTractorSeriesListBase(list).map((series) => {
    const detail = tractorDetails[series.slug];
    if (!detail) return series;
    const hasOwnFeatures = Boolean(enrichments[series.slug]?.features);
    const models = series.models.map((model) => {
      if (specRowCount(model) >= 4) return model;
      const match = matchDetail(model.name, detail.models);
      const specs: SpecSection[] = match ? [...match.specs] : [];
      if (!match) {
        const common = commonSection(detail.models);
        if (common) specs.push(common);
      }
      if (detail.models.length > 1) specs.push(rangeSection(detail.models));
      const highlights = match
        ? detailHighlights(match)
        : detail.features.slice(0, 3).map((f) => f.title);
      const summary = match
        ? L(
            `${model.name}: ${[match.hp && `${match.hp} maksimum güç`, match.torque && `${match.torque} tork`, match.engine && `${match.engine} motor`].filter(Boolean).join(", ")}. ${series.summary.tr}`,
            `${model.name}: ${[match.hp && `${match.hp} max. power`, match.torque && `${match.torque} torque`, match.engine && `${match.engine} engine`].filter(Boolean).join(", ")}. ${series.summary.en}`,
          )
        : series.summary;
      return { ...model, specs: specs.length ? specs : model.specs, highlights, summary };
    });
    return { ...series, features: hasOwnFeatures ? series.features : detail.features, models };
  });
}
