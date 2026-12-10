import { enrichTractorSeriesList } from "./tractor-enrichment";
import type { Localized, Market, NhProduct, NhTractorSeries, SpecSection } from "./types";
import { slugifyModel } from "./types";

const brand = "New Holland" as const;
const EU_BASE = "https://agriculture.newholland.com/en-gb/europe/products/agricultural-tractors";
const TR_BASE = "https://www.newholland.com.tr/traktorler";

function L(tr: string, en: string): Localized {
  return { tr, en };
}

function model(
  name: string,
  summary: Localized,
  markets: Market[],
  opts: {
    euSeries?: string;
    trPath?: string;
    specs?: SpecSection[];
    highlights?: Localized[];
  } = {},
): NhProduct {
  const slug = slugifyModel(name);
  return {
    slug,
    brand,
    name,
    title: L(`${brand} ${name}`, `${brand} ${name}`),
    summary,
    markets,
    highlights: opts.highlights,
    images: [`/media/newholland/tractors/${slug}.jpg`],
    specs: opts.specs ?? [],
    sourceUrls: {
      eu: opts.euSeries ? `${EU_BASE}/${opts.euSeries}` : undefined,
      tr: opts.trPath ? `${TR_BASE}/${opts.trPath}` : undefined,
    },
  };
}

function series(
  name: string,
  slug: string,
  summary: Localized,
  markets: Market[],
  models: NhProduct[],
  sourceUrls: { eu?: string; tr?: string },
  image?: string,
): NhTractorSeries {
  return {
    slug,
    name,
    title: L(`${brand} ${name}`, `${brand} ${name}`),
    summary,
    markets,
    image: image ?? `/media/newholland/tractors/${slug}.jpg`,
    models,
    sourceUrls,
  };
}

function powerSpec(hp: string, torque?: string): SpecSection[] {
  const rows = [
    { label: L("Maks. güç", "Max. horsepower"), value: hp },
  ];
  if (torque) rows.push({ label: L("Maks. tork", "Max. torque"), value: torque });
  return [{ title: L("Motor", "Engine"), rows }];
}

/** Merged EU + TR tractor catalogue (base records before enrichment) */
const tractorSeriesBase: readonly NhTractorSeries[] = [
  // —— Europe-only flagships ——
  series(
    "T8 GENESIS™",
    "t8-genesis",
    L(
      "New Holland T8 GENESIS™; yüksek güçlü tarla traktörü serisi, PLM ve ileri şanzıman seçenekleriyle.",
      "New Holland T8 GENESIS™ — high-power field tractor range with PLM and advanced transmission options.",
    ),
    ["eu"],
    [
      model("T8 GENESIS™", L("T8 GENESIS™ yüksek güçlü tarla traktörü serisi.", "T8 GENESIS™ high-power field tractor range."), ["eu"], {
        euSeries: "t8-genesis",
      }),
    ],
    { eu: `${EU_BASE}/t8-genesis` },
  ),
  series(
    "T7 XD",
    "t7-xd",
    L("T7 XD; uzun dingil mesafesi ve yüksek güç odaklı T7 varyantı.", "T7 XD — long-wheelbase, high-power focused T7 variant."),
    ["eu"],
    [model("T7 XD", L("T7 XD tarla traktörü.", "T7 XD field tractor."), ["eu"], { euSeries: "t7-xd" })],
    { eu: `${EU_BASE}/t7-xd` },
  ),
  series(
    "T7 HEAVY DUTY WITH PLM INTELLIGENCE™",
    "t7-heavy-duty-plm-intelligence",
    L(
      "T7 Heavy Duty with PLM Intelligence™; ağır hizmet ve hassas tarım teknolojileri.",
      "T7 Heavy Duty with PLM Intelligence™ — heavy-duty performance with precision farming tech.",
    ),
    ["eu", "tr"],
    [
      model("T7.290 HD PLMI", L("T7.290 Heavy Duty PLM Intelligence.", "T7.290 Heavy Duty PLM Intelligence."), ["eu", "tr"], {
        euSeries: "t7-heavy-duty-with-plm-intelligence",
        trPath: "t7-hd-plmi",
      }),
      model("T7.315 HD PLMI", L("T7.315 Heavy Duty PLM Intelligence.", "T7.315 Heavy Duty PLM Intelligence."), ["eu", "tr"], {
        euSeries: "t7-heavy-duty-with-plm-intelligence",
        trPath: "t7-hd-plmi",
      }),
      model("T7.340 HD PLMI", L("T7.340 Heavy Duty PLM Intelligence.", "T7.340 Heavy Duty PLM Intelligence."), ["eu", "tr"], {
        euSeries: "t7-heavy-duty-with-plm-intelligence",
        trPath: "t7-hd-plmi",
      }),
    ],
    {
      eu: `${EU_BASE}/t7-heavy-duty-with-plm-intelligence`,
      tr: `${TR_BASE}/t7-hd-plmi`,
    },
  ),
  series(
    "T7.270 METHANE POWER WITH PLM INTELLIGENCE™",
    "t7-270-methane-power-plm-intelligence",
    L(
      "Metan yakıtlı T7.270; sürdürülebilir güç ve PLM Intelligence™.",
      "Methane-powered T7.270 with sustainable power and PLM Intelligence™.",
    ),
    ["eu"],
    [
      model("T7.270 Methane Power", L("Metan yakıtlı T7.270.", "Methane-powered T7.270."), ["eu"], {
        euSeries: "t7-270-methane-power-with-plm-intelligence",
      }),
    ],
    { eu: `${EU_BASE}/t7-270-methane-power-with-plm-intelligence` },
  ),
  series(
    "T7 LWB WITH PLM INTELLIGENCE™",
    "t7-lwb-plm-intelligence",
    L("Uzun dingil mesafeli T7 LWB with PLM Intelligence™.", "Long-wheelbase T7 LWB with PLM Intelligence™."),
    ["eu"],
    [
      model("T7 LWB PLM Intelligence", L("T7 LWB PLM Intelligence serisi.", "T7 LWB PLM Intelligence range."), ["eu"], {
        euSeries: "t7-lwb-with-plm-intelligence",
      }),
    ],
    { eu: `${EU_BASE}/t7-lwb-with-plm-intelligence` },
  ),
  series(
    "T7 LWB",
    "t7-lwb",
    L("T7 Long Wheelbase; yüksek konfor ve tarla performansı.", "T7 Long Wheelbase — high comfort and field performance."),
    ["eu"],
    [model("T7 LWB", L("T7 LWB tarla traktörü.", "T7 LWB field tractor."), ["eu"], { euSeries: "t7-lwb" })],
    { eu: `${EU_BASE}/t7-lwb` },
  ),
  series(
    "NEW T7 SWB",
    "new-t7-swb",
    L("Yeni T7 Short Wheelbase; çevik orta-üst sınıf tarla traktörü.", "New T7 Short Wheelbase — agile upper mid-range field tractor."),
    ["eu"],
    [model("NEW T7 SWB", L("Yeni T7 SWB.", "New T7 SWB."), ["eu"], { euSeries: "new-t7-swb" })],
    { eu: `${EU_BASE}/new-t7-swb` },
  ),
  series(
    "T7 SWB",
    "t7-swb",
    L("T7 Short Wheelbase serisi.", "T7 Short Wheelbase range."),
    ["eu"],
    [model("T7 SWB", L("T7 SWB tarla traktörü.", "T7 SWB field tractor."), ["eu"], { euSeries: "t7-swb" })],
    { eu: `${EU_BASE}/t7-swb` },
  ),
  series(
    "T7S",
    "t7s",
    L("T7S; T7 ailesinin sadeleştirilmiş yüksek performanslı üyesi.", "T7S — streamlined high-performance member of the T7 family."),
    ["eu"],
    [model("T7S", L("T7S tarla traktörü.", "T7S field tractor."), ["eu"], { euSeries: "t7s" })],
    { eu: `${EU_BASE}/t7s` },
  ),

  // —— Merged T7 Türkiye models (standard T7 range on TR site) ——
  series(
    "T7",
    "t7",
    L(
      "T7 serisi; Range Command™, Power Command™ ve Auto Command™ seçenekleriyle 150–260 HP sınıfı.",
      "T7 range with Range Command™, Power Command™ and Auto Command™ options in the 150–260 hp class.",
    ),
    ["eu", "tr"],
    [
      model("T7.165s", L("T7.165s — 150 HP sınıfı.", "T7.165s — 150 hp class."), ["tr"], { trPath: "t7" }),
      model("T7.175", L("T7.175 tarla traktörü.", "T7.175 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.190", L("T7.190 tarla traktörü.", "T7.190 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.210", L("T7.210 tarla traktörü.", "T7.210 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.230", L("T7.230 tarla traktörü.", "T7.230 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.245", L("T7.245 tarla traktörü.", "T7.245 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.260", L("T7.260 tarla traktörü.", "T7.260 field tractor."), ["tr"], { trPath: "t7" }),
      model("T7.270", L("T7.270 tarla traktörü.", "T7.270 field tractor."), ["eu", "tr"], { trPath: "t7" }),
    ],
    { eu: `${EU_BASE}`, tr: `${TR_BASE}/t7` },
  ),

  series(
    "T6 METHANE POWER",
    "t6-methane-power",
    L("Metan yakıtlı T6; sürdürülebilir orta-üst sınıf güç.", "Methane-powered T6 — sustainable upper mid-range power."),
    ["eu"],
    [model("T6 Methane Power", L("T6 Methane Power.", "T6 Methane Power."), ["eu"], { euSeries: "t6-methane-power" })],
    { eu: `${EU_BASE}/t6-methane-power` },
  ),
  series(
    "T6 ELECTRO / DYNAMIC / AUTO COMMAND",
    "t6-electro-dynamic-auto-command",
    L(
      "T6 Electro Command, Dynamic Command ve Auto Command şanzıman seçenekleri.",
      "T6 with Electro Command, Dynamic Command and Auto Command transmission choices.",
    ),
    ["eu", "tr"],
    [
      model("T6 Electro Command", L("T6 Electro Command.", "T6 Electro Command."), ["eu"], {
        euSeries: "t6-electro-dynamic-auto-command",
      }),
      model("T6 Dynamic Command", L("T6 Dynamic Command.", "T6 Dynamic Command."), ["eu", "tr"], {
        euSeries: "t6-electro-dynamic-auto-command",
        trPath: "t6",
      }),
      model("T6 Auto Command", L("T6 Auto Command.", "T6 Auto Command."), ["eu", "tr"], {
        euSeries: "t6-electro-dynamic-auto-command",
        trPath: "t6",
      }),
    ],
    { eu: `${EU_BASE}/t6-electro-dynamic-auto-command`, tr: `${TR_BASE}/t6` },
  ),
  series(
    "T6",
    "t6",
    L(
      "T6 serisi; Faz 5 motor, Auto Command ve Dynamic Command ile 135–150 HP nominal güç sınıfı.",
      "T6 range — Stage V engine with Auto Command and Dynamic Command in the 135–150 hp class.",
    ),
    ["tr"],
    [
      model("T6", L("T6 tarla traktörü serisi.", "T6 field tractor range."), ["tr"], { trPath: "t6" }),
    ],
    { tr: `${TR_BASE}/t6` },
  ),
  series(
    "TR6S",
    "tr6s",
    L(
      "TR6S; TürkTraktör montajlı yüksek güçlü yerli seri, 145–175 HP maks. güç aralığı.",
      "TR6S — TürkTraktör-assembled high-power domestic range, 145–175 hp max power class.",
    ),
    ["tr"],
    [
      model("TR6.125S", L("TR6.125S — 116 HP nominal.", "TR6.125S — 116 hp rated."), ["tr"], {
        trPath: "tr6s",
        specs: powerSpec("116 hp"),
      }),
      model("TR6.135S", L("TR6.135S — 125 HP nominal.", "TR6.135S — 125 hp rated."), ["tr"], {
        trPath: "tr6s",
        specs: powerSpec("125 hp"),
      }),
      model("TR6.145S", L("TR6.145S — 135 HP nominal.", "TR6.145S — 135 hp rated."), ["tr"], {
        trPath: "tr6s",
        specs: powerSpec("135 hp"),
      }),
      model("TR6.160S", L("TR6.160S.", "TR6.160S."), ["tr"], { trPath: "tr6s", specs: powerSpec("135 hp") }),
      model("TR6.170S", L("TR6.170S — 145 HP nominal.", "TR6.170S — 145 hp rated."), ["tr"], {
        trPath: "tr6s",
        specs: powerSpec("145 hp"),
      }),
    ],
    { tr: `${TR_BASE}/tr6s` },
  ),

  series(
    "T5 DYNAMIC COMMAND™ & AUTO COMMAND™",
    "t5-dynamic-command-auto-command",
    L(
      "T5 Dynamic Command™ ve Auto Command™; orta sınıf hassas tarım ve şanzıman seçenekleri.",
      "T5 Dynamic Command™ and Auto Command™ — mid-range precision farming and transmission choices.",
    ),
    ["eu"],
    [
      model("T5 Dynamic Command™", L("T5 Dynamic Command™.", "T5 Dynamic Command™."), ["eu"], {
        euSeries: "t5-dynamic-command-auto-command",
      }),
      model("T5 Auto Command™", L("T5 Auto Command™.", "T5 Auto Command™."), ["eu"], {
        euSeries: "t5-dynamic-command-auto-command",
      }),
    ],
    { eu: `${EU_BASE}/t5-dynamic-command-auto-command` },
  ),
  series(
    "T5 ELECTRO COMMAND",
    "t5-electro-command",
    L(
      "T5 Electro Command; ergonomik kabin ve zengin donanım ile orta sınıf performans.",
      "T5 Electro Command — mid-range performance with an ergonomic cab and rich equipment.",
    ),
    ["eu", "tr"],
    [
      model("T5.100 EC", L("T5.100 Electro Command.", "T5.100 Electro Command."), ["tr"], { trPath: "t5-electro-command" }),
      model("T5.110 EC", L("T5.110 Electro Command.", "T5.110 Electro Command."), ["tr"], { trPath: "t5-electro-command" }),
      model("T5.120 EC", L("T5.120 Electro Command.", "T5.120 Electro Command."), ["tr"], { trPath: "t5-electro-command" }),
      model("T5 Electro Command", L("T5 Electro Command serisi.", "T5 Electro Command range."), ["eu"], {
        euSeries: "t5-electro-command",
      }),
    ],
    { eu: `${EU_BASE}/t5-electro-command`, tr: `${TR_BASE}/t5-electro-command` },
  ),
  series(
    "T5 DUAL COMMAND",
    "t5-dual-command",
    L(
      "T5 Dual Command; Hi-Lo şanzıman ve elektronik Power Shuttle ile üretken orta sınıf.",
      "T5 Dual Command — productive mid-range with Hi-Lo transmission and electronic Power Shuttle.",
    ),
    ["eu", "tr"],
    [
      model("T5.90 Dual Command", L("T5.90 Dual Command — 90 HP.", "T5.90 Dual Command — 90 hp."), ["tr"], {
        trPath: "t5-dual-command",
        specs: powerSpec("90 hp"),
      }),
      model("T5.100 Dual Command", L("T5.100 Dual Command — 100 HP.", "T5.100 Dual Command — 100 hp."), ["tr"], {
        trPath: "t5-dual-command",
        specs: powerSpec("100 hp"),
      }),
      model("T5.110 Dual Command", L("T5.110 Dual Command — 110 HP.", "T5.110 Dual Command — 110 hp."), ["tr"], {
        trPath: "t5-dual-command",
        specs: powerSpec("110 hp"),
      }),
      model("T5.120 Dual Command", L("T5.120 Dual Command — 117 HP.", "T5.120 Dual Command — 117 hp."), ["tr"], {
        trPath: "t5-dual-command",
        specs: powerSpec("117 hp"),
      }),
    ],
    { eu: `${EU_BASE}/t5-dual-command`, tr: `${TR_BASE}/t5-dual-command` },
  ),
  series(
    "T5S",
    "t5s",
    L(
      "T5S; 90–110 HP FPT F36 Stage V, Electronic Powershuttle ve Dynamic StartStop.",
      "T5S — 90–110 hp FPT F36 Stage V with Electronic Powershuttle and Dynamic StartStop.",
    ),
    ["eu", "tr"],
    [
      model("T5.90S", L("T5.90S — 90 HP / 380 Nm.", "T5.90S — 90 hp / 380 Nm."), ["eu", "tr"], {
        euSeries: "t5s-range",
        trPath: "t5s-faz-5",
        specs: powerSpec("66 kW / 90 hp", "380 Nm"),
        highlights: [
          L("FPT F36 3.6 L Stage V", "FPT F36 3.6 L Stage V"),
          L("12x12 Electronic Powershuttle", "12x12 Electronic Powershuttle"),
        ],
      }),
      model("T5.100S", L("T5.100S — 101 HP / 450 Nm.", "T5.100S — 101 hp / 450 Nm."), ["eu", "tr"], {
        euSeries: "t5s-range",
        trPath: "t5s-faz-5",
        specs: powerSpec("74 kW / 101 hp", "450 Nm"),
      }),
      model("T5.110S", L("T5.110S — 110 HP / 490 Nm.", "T5.110S — 110 hp / 490 Nm."), ["eu", "tr"], {
        euSeries: "t5s-range",
        trPath: "t5s-faz-5",
        specs: powerSpec("81 kW / 110 hp", "490 Nm"),
      }),
    ],
    { eu: `${EU_BASE}/t5s-range`, tr: `${TR_BASE}/t5s-faz-5` },
  ),
  series(
    "T5 Bluemaster Faz 5",
    "t5-bluemaster",
    L(
      "T5 Bluemaster Faz 5; 90–117 HP, TTConnect standart, Türkiye pazarı.",
      "T5 Bluemaster Stage V — 90–117 hp with standard TTConnect for the Turkish market.",
    ),
    ["tr"],
    [
      model("T5.90 Bluemaster", L("T5.90 Bluemaster Faz 5.", "T5.90 Bluemaster Stage V."), ["tr"], { trPath: "t5-bluemaster" }),
      model("T5.100 Bluemaster", L("T5.100 Bluemaster Faz 5.", "T5.100 Bluemaster Stage V."), ["tr"], { trPath: "t5-bluemaster" }),
      model("T5.110 Bluemaster", L("T5.110 Bluemaster Faz 5.", "T5.110 Bluemaster Stage V."), ["tr"], { trPath: "t5-bluemaster" }),
      model("T5.120 Bluemaster", L("T5.120 Bluemaster Faz 5.", "T5.120 Bluemaster Stage V."), ["tr"], { trPath: "t5-bluemaster" }),
    ],
    { tr: `${TR_BASE}/t5-bluemaster` },
  ),
  series(
    "T5 Bluemaster MasterDrive Faz 5",
    "t5-bluemaster-masterdrive",
    L(
      "Fabrika çıkışlı uydu destekli otomatik dümenleme ile T5 Bluemaster MasterDrive.",
      "T5 Bluemaster MasterDrive with factory-fit satellite-assisted auto guidance.",
    ),
    ["tr"],
    [
      model("T5 Bluemaster MasterDrive", L("T5 Bluemaster MasterDrive Faz 5.", "T5 Bluemaster MasterDrive Stage V."), ["tr"], {
        trPath: "t5-bluemaster-masterdrive",
      }),
    ],
    { tr: `${TR_BASE}/t5-bluemaster-masterdrive` },
  ),
  series(
    "T5 Bluemaster FL 4.20 Master Faz 5",
    "t5-bluemaster-fl-420-master",
    L(
      "FL 4.20 Master ön yükleyicili T5 Bluemaster paketleri; hayvancılık ve malzeme taşıma.",
      "T5 Bluemaster packages with FL 4.20 Master loader — livestock and material handling.",
    ),
    ["tr"],
    [
      model("T5 Bluemaster FL 4.20 Master", L("Ön yükleyicili T5 Bluemaster FL 4.20 Master.", "T5 Bluemaster FL 4.20 Master with loader."), ["tr"], {
        trPath: "t5-bluemaster-fl-420-master",
      }),
    ],
    { tr: `${TR_BASE}/t5-bluemaster-fl-420-master` },
  ),
  series(
    "T5.140",
    "t5-140",
    L(
      "T5.140; Auto Command veya Dynamic Command şanzıman seçenekleriyle segment üstü donanım.",
      "T5.140 — above-segment equipment with Auto Command or Dynamic Command choices.",
    ),
    ["tr"],
    [model("T5.140", L("T5.140 tarla traktörü.", "T5.140 field tractor."), ["tr"], { trPath: "t5-140" })],
    { tr: `${TR_BASE}/t5-140` },
  ),

  series(
    "T4",
    "t4",
    L("T4 serisi; çok yönlü orta-alt sınıf tarla ve hayvancılık traktörü.", "T4 range — versatile lower mid-range field and livestock tractor."),
    ["eu"],
    [model("T4", L("T4 tarla traktörü serisi.", "T4 field tractor range."), ["eu"], { euSeries: "t4" })],
    { eu: `${EU_BASE}/t4` },
  ),
  series(
    "T4 FNV AUTO COMMAND™",
    "t4-fnv-auto-command",
    L("T4 FNV Auto Command™; meyve bahçesi / bağ özel Auto Command.", "T4 FNV Auto Command™ — orchard/vineyard Auto Command specialty."),
    ["eu"],
    [model("T4 FNV Auto Command™", L("T4 FNV Auto Command™.", "T4 FNV Auto Command™."), ["eu"], { euSeries: "t4-fnv-auto-command" })],
    { eu: `${EU_BASE}/t4-fnv-auto-command` },
  ),
  series(
    "T4 FNV",
    "t4-fnv",
    L("T4 FNV; meyve bahçesi ve bağ için dar profil.", "T4 FNV — narrow profile for orchards and vineyards."),
    ["eu"],
    [model("T4 FNV", L("T4 FNV.", "T4 FNV."), ["eu"], { euSeries: "t4-fnv" })],
    { eu: `${EU_BASE}/t4-fnv` },
  ),
  series(
    "T4F S",
    "t4f-s",
    L("T4F S; meyve bahçesi odaklı T4F S serisi.", "T4F S — orchard-focused T4F S range."),
    ["eu"],
    [model("T4F S", L("T4F S.", "T4F S."), ["eu"], { euSeries: "t4f-s" })],
    { eu: `${EU_BASE}/t4f-s` },
  ),
  series(
    "T4S",
    "t4s",
    L(
      "T4S Faz 5; yerli Common-Rail motor, kabinli/kabinsiz ve 2WD/4WD seçenekleri.",
      "T4S Stage V — domestic Common-Rail engine with cab/open and 2WD/4WD options.",
    ),
    ["eu", "tr"],
    [
      model("T4S", L("T4S Faz 5 serisi.", "T4S Stage V range."), ["eu", "tr"], {
        euSeries: "t4s",
        trPath: "t4s-faz-5",
      }),
    ],
    { eu: `${EU_BASE}/t4s`, tr: `${TR_BASE}/t4s-faz-5` },
  ),
  series(
    "T4 LP",
    "t4-lp",
    L("T4 LP; düşük profil özel amaçlı traktör.", "T4 LP — low-profile specialty tractor."),
    ["eu"],
    [model("T4 LP", L("T4 LP.", "T4 LP."), ["eu"], { euSeries: "t4-lp" })],
    { eu: `${EU_BASE}/t4-lp` },
  ),
  series(
    "T4B Faz 5",
    "t4b",
    L(
      "T4B Faz 5 bahçe traktörü; T4.70B–T4.110B modelleri, SuperSteer seçenekleri.",
      "T4B Stage V orchard tractor — T4.70B–T4.110B models with SuperSteer options.",
    ),
    ["tr"],
    [
      model("T4.70B", L("T4.70B Faz 5.", "T4.70B Stage V."), ["tr"], { trPath: "t4b-faz-5" }),
      model("T4.80B", L("T4.80B Faz 5.", "T4.80B Stage V."), ["tr"], { trPath: "t4b-faz-5" }),
      model("T4.90B", L("T4.90B Faz 5.", "T4.90B Stage V."), ["tr"], { trPath: "t4b-faz-5" }),
      model("T4.100B", L("T4.100B Faz 5.", "T4.100B Stage V."), ["tr"], { trPath: "t4b-faz-5" }),
      model("T4.110B", L("T4.110B Faz 5.", "T4.110B Stage V."), ["tr"], { trPath: "t4b-faz-5" }),
    ],
    { tr: `${TR_BASE}/t4b-faz-5` },
  ),
  series(
    "T4 F/V Faz 5",
    "t4-fv",
    L(
      "T4F ve T4V Faz 5; dar sıra arası meyve bahçesi ve bağ için.",
      "T4F and T4V Stage V — for narrow orchard and vineyard rows.",
    ),
    ["tr"],
    [
      model("T4F Faz 5", L("T4F Faz 5.", "T4F Stage V."), ["tr"], { trPath: "t4-fv-faz-5" }),
      model("T4V Faz 5", L("T4V Faz 5.", "T4V Stage V."), ["tr"], { trPath: "t4-fv-faz-5" }),
    ],
    { tr: `${TR_BASE}/t4-fv-faz-5` },
  ),
  series(
    "TK4",
    "tk4",
    L("TK4; paletli özel amaçlı New Holland traktör serisi.", "TK4 — New Holland tracked specialty tractor range."),
    ["eu"],
    [model("TK4", L("TK4 paletli traktör.", "TK4 tracked tractor."), ["eu"], { euSeries: "tk4" })],
    { eu: `${EU_BASE}/tk4` },
  ),
  series(
    "T3F/LP",
    "t3f-lp",
    L("T3F/LP; meyve bahçesi ve düşük profil uygulamalar.", "T3F/LP — orchard and low-profile applications."),
    ["eu"],
    [model("T3F/LP", L("T3F/LP.", "T3F/LP."), ["eu"], { euSeries: "t3f-lp" })],
    { eu: `${EU_BASE}/t3f-lp` },
  ),
  series(
    "T3F Faz 5",
    "t3f",
    L(
      "T3F Faz 5; T3.60F, T3.70F ve T3.75F — 55–75 HP yerli Common-Rail.",
      "T3F Stage V — T3.60F, T3.70F and T3.75F with 55–75 hp domestic Common-Rail.",
    ),
    ["tr"],
    [
      model("T3.60F", L("T3.60F Faz 5 — 55 HP sınıfı.", "T3.60F Stage V — 55 hp class."), ["tr"], { trPath: "t3f-faz-5" }),
      model("T3.70F", L("T3.70F Faz 5.", "T3.70F Stage V."), ["tr"], { trPath: "t3f-faz-5" }),
      model("T3.75F", L("T3.75F Faz 5 — 75 HP sınıfı.", "T3.75F Stage V — 75 hp class."), ["tr"], { trPath: "t3f-faz-5" }),
    ],
    { tr: `${TR_BASE}/t3f-faz-5` },
  ),
  series(
    "T3B Faz 5",
    "t3b",
    L(
      "T3B Faz 5 bahçe traktörü; 55–75 HP yerli motor, 341 Nm maks. tork.",
      "T3B Stage V orchard tractor — 55–75 hp domestic engine, 341 Nm max torque.",
    ),
    ["tr"],
    [
      model("T3B Faz 5", L("T3B Faz 5 bahçe traktörü.", "T3B Stage V orchard tractor."), ["tr"], {
        trPath: "t3b-faz-5",
        specs: powerSpec("55–75 hp", "up to 341 Nm"),
      }),
    ],
    { tr: `${TR_BASE}/t3b-faz-5` },
  ),
  series(
    "T3S Faz 5",
    "t3s",
    L("T3S Faz 5; kompakt tarla/bahçe, T3.70S 65 HP yerli motor.", "T3S Stage V — compact field/orchard, T3.70S 65 hp domestic engine."),
    ["tr"],
    [
      model("T3.70S", L("T3.70S Faz 5 — 65 HP.", "T3.70S Stage V — 65 hp."), ["tr"], {
        trPath: "t3s-faz-5",
        specs: powerSpec("65 hp"),
      }),
    ],
    { tr: `${TR_BASE}/t3s-faz-5` },
  ),
  series(
    "T3 Electric Power",
    "t3-electric-power",
    L(
      "T3 Electric Power; sıfır emisyonlu elektrikli traktör, ~100 HP eşdeğer performans.",
      "T3 Electric Power — zero-emission electric tractor with ~100 hp equivalent performance.",
    ),
    ["tr"],
    [
      model("T3 Electric Power", L("T3 Electric Power elektrikli traktör.", "T3 Electric Power electric tractor."), ["tr"], {
        trPath: "t3-electric-power",
      }),
    ],
    { tr: `${TR_BASE}/t3-electric-power` },
  ),
  series(
    "T580B Faz 5",
    "t580b",
    L("T580B Faz 5 bahçe; 55 HP, 2WD/4WD.", "T580B Stage V orchard — 55 hp, 2WD/4WD."),
    ["tr"],
    [
      model("T580B", L("T580B Faz 5 — 55 HP.", "T580B Stage V — 55 hp."), ["tr"], {
        trPath: "t580b-faz-5",
        specs: powerSpec("55 hp"),
      }),
    ],
    { tr: `${TR_BASE}/t580b-faz-5` },
  ),
  series(
    "T580S Faz 5",
    "t580s",
    L("T580S Faz 5; yerli S8000 55 HP, tarla ve sıra arası bahçe.", "T580S Stage V — domestic S8000 55 hp for field and inter-row orchard."),
    ["tr"],
    [
      model("T580S", L("T580S Faz 5 — 55 HP.", "T580S Stage V — 55 hp."), ["tr"], {
        trPath: "t580s-faz-5",
        specs: powerSpec("55 hp"),
      }),
    ],
    { tr: `${TR_BASE}/t580s-faz-5` },
  ),
  series(
    "TT60 Classic Faz 5",
    "tt60-classic",
    L("TT60 Classic Faz 5; S8000 55 HP, 258 Nm, tarla odaklı klasik seri.", "TT60 Classic Stage V — S8000 55 hp, 258 Nm, classic field range."),
    ["tr"],
    [
      model("TT60 Classic", L("TT60 Classic Faz 5 — 55 HP / 258 Nm.", "TT60 Classic Stage V — 55 hp / 258 Nm."), ["tr"], {
        trPath: "tt60-classic-faz-5",
        specs: powerSpec("55 hp", "258 Nm"),
      }),
    ],
    { tr: `${TR_BASE}/tt60-classic-faz-5` },
  ),
  series(
    "66s Faz 5",
    "66s",
    L(
      "66s Faz 5; 60-66s, 70-66s ve 75-66s — klasik hat, TTConnect standart.",
      "66s Stage V — 60-66s, 70-66s and 75-66s with classic lines and standard TTConnect.",
    ),
    ["tr"],
    [
      model("60-66s", L("60-66s Faz 5.", "60-66s Stage V."), ["tr"], { trPath: "66s-faz5" }),
      model("70-66s", L("70-66s Faz 5.", "70-66s Stage V."), ["tr"], { trPath: "66s-faz5" }),
      model("75-66s", L("75-66s Faz 5.", "75-66s Stage V."), ["tr"], { trPath: "66s-faz5" }),
    ],
    { tr: `${TR_BASE}/66s-faz5` },
  ),
  series(
    "BOOMER 25C-55",
    "boomer-25c-55",
    L("Boomer 25C–55; kompakt Boomer serisi.", "Boomer 25C–55 — compact Boomer range."),
    ["eu"],
    [
      model("Boomer 25C-55", L("Boomer 25C–55 kompakt traktör serisi.", "Boomer 25C–55 compact tractor range."), ["eu"], {
        euSeries: "boomer-25c-55",
      }),
    ],
    { eu: `${EU_BASE}/boomer-25c-55` },
  ),
];

/** Enriched catalogue with New Holland marketing copy and per-model specs. */
export const tractorSeries: readonly NhTractorSeries[] = enrichTractorSeriesList(tractorSeriesBase);

export const tractorSeriesCount = tractorSeries.length;
export const tractorModelCount = tractorSeries.reduce((sum, s) => sum + s.models.length, 0);

const TRACTOR_FAMILY_ORDER = ["T8", "T7", "T6", "T5", "T4", "T3", "TT / 66", "Boomer"] as const;

export function tractorFamilyOf(seriesItem: NhTractorSeries): string {
  const name = seriesItem.name.toUpperCase().replace(/™/g, "");
  if (name.startsWith("T8")) return "T8";
  if (name.startsWith("T7")) return "T7";
  if (name.startsWith("T6") || name.startsWith("TR6")) return "T6";
  if (name.startsWith("T580")) return "T3";
  if (name.startsWith("T5")) return "T5";
  if (name.startsWith("T4") || name.startsWith("TK4")) return "T4";
  if (name.startsWith("T3")) return "T3";
  if (name.startsWith("TT") || name.startsWith("66")) return "TT / 66";
  if (name.includes("BOOMER")) return "Boomer";
  return "T7";
}

/** Series grouped by family for mega menus and compact browse UIs. */
export function tractorFamilyGroups() {
  const buckets = new Map<string, NhTractorSeries[]>();
  for (const item of tractorSeries) {
    const family = tractorFamilyOf(item);
    const list = buckets.get(family);
    if (list) list.push(item);
    else buckets.set(family, [item]);
  }
  return TRACTOR_FAMILY_ORDER.filter((family) => buckets.has(family)).map((family) => ({
    family,
    series: buckets.get(family)!,
  }));
}

export function findTractorSeries(slug: string) {
  return tractorSeries.find((s) => s.slug === slug);
}

export function findTractorModel(seriesSlug: string, modelSlug: string) {
  const seriesItem = findTractorSeries(seriesSlug);
  if (!seriesItem) return undefined;
  const product = seriesItem.models.find((m) => m.slug === modelSlug);
  if (!product) return undefined;
  return { series: seriesItem, product };
}

export function allTractorSeriesParams() {
  return tractorSeries.map((s) => ({ seri: s.slug }));
}

export function allTractorModelParams() {
  return tractorSeries.flatMap((s) =>
    s.models.map((m) => ({
      seri: s.slug,
      model: m.slug,
    })),
  );
}
