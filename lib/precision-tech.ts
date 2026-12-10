/**
 * New Holland Intelligence (precision technology) portfolio, as sold by Hectare.
 * Source: agriculture.newholland.com/en-gb/europe/products/precision-technology (Dec 2026).
 */
export type L = { tr: string; en: string };

export type PrecisionItem = {
  name: string | L;
  text: L;
  points: L[];
};

export type PrecisionArea = {
  id: string;
  title: L;
  lede: L;
  image: string;
  items: PrecisionItem[];
};

const l = (tr: string, en: string): L => ({ tr, en });

export const correctionSignals: { name: string; accuracy: string; use: L }[] = [
  { name: "RTK+", accuracy: "< 1,5 cm", use: l("Ekim, sıra arası çapa, şerit işleme", "Planting, inter-row hoeing, strip-till") },
  { name: "PLM3", accuracy: "< 2,5 cm", use: l("Ekim, ilaçlama, hassas uygulamalar", "Planting, spraying, precision applications") },
  { name: "PLM2", accuracy: "5 cm", use: l("Gübreleme, ilaçlama, hasat", "Fertilising, spraying, harvesting") },
  { name: "PLM1", accuracy: "15 cm", use: l("Toprak işleme, geniş alan uygulamaları", "Tillage, broadacre work") },
  { name: "WAAS / EGNOS", accuracy: "20 cm", use: l("Temel yönlendirme ve haritalama", "Basic guidance and mapping") },
];

export const precisionAreas: PrecisionArea[] = [
  {
    id: "ekranlar",
    title: l("IntelliView™ ekranlar", "IntelliView™ displays"),
    lede: l(
      "Kabin içindeki tüm hassas tarım ve makine kontrolünün merkezi. Yönlendirme, haritalama, ISOBUS ekipman kontrolü ve veri kaydı tek dokunmatik ekrandan yönetilir.",
      "The in-cab hub for all precision and machine control. Guidance, mapping, ISOBUS implement control and data logging from one touchscreen.",
    ),
    image: "/media/precision/intelliview.jpg",
    items: [
      {
        name: "IntelliView™ 12",
        text: l(
          "12 inç dokunmatik, kişiselleştirilebilir bağlantılı ekran. T7 LWB, T7 HD, T8 ve T9 traktörlerde, Guardian ilaçlama makinelerinde ve CR / CX biçerdöverlerde ana ekrandır.",
          "12-inch connected, customisable touchscreen. Primary display on T7 LWB, T7 HD, T8 and T9 tractors, Guardian sprayers and CR / CX combines.",
        ),
        points: [
          l("Çoklu özelleştirilebilir ekran ve araç çubuğu", "Multiple customised screens and toolbars"),
          l("FieldOps™ üzerinden uzaktan ekran görüntüleme", "Remote display view via FieldOps™"),
          l("Çift ekran kurulumu desteği", "Dual-display support"),
        ],
      },
      {
        name: "IntelliView™ IV Plus",
        text: l(
          "Alışılmış IntelliView IV arayüzünün daha büyük, daha parlak 12 inç sürümü. T5, T6 ve kısa dingil mesafeli T7'de fabrika çıkışlı; ISOBUS uyumlu her makineye sonradan takılabilir.",
          "A larger, brighter 12-inch version of the familiar IntelliView IV interface. Factory-fit on T5, T6 and SWB T7; retrofit to any ISOBUS machine.",
        ),
        points: [
          l("12 inç akıcı dokunmatik ekran", "12-inch smooth touchscreen"),
          l("Fabrika ve sonradan takılan alıcılarla uyumlu", "Works with factory and aftermarket receivers"),
          l("Çift ekran desteği", "Dual-display support"),
        ],
      },
      {
        name: "IntelliView™ IV",
        text: l(
          "Hemen her tarım aracına takılabilen hafif ve çok yönlü 10,4 inç temel ekran.",
          "Lightweight, versatile 10.4-inch base display that fits almost any agricultural vehicle.",
        ),
        points: [
          l("Altı özelleştirilebilir çalışma ekranı", "Six customisable run screens"),
          l("Veri ve harita kaydı", "Data and map recording"),
          l("ISOBUS makinelerle uyumlu", "Compatible with ISOBUS machines"),
        ],
      },
    ],
  },
  {
    id: "isobus",
    title: l("ISOBUS uyumluluğu", "ISOBUS compatibility"),
    lede: l(
      "Farklı markalardaki ISOBUS uyumlu ekipmanları tek bir New Holland ekranından tak-çalıştır mantığıyla yönetin.",
      "Run ISOBUS-compliant implements from different brands from one New Holland display, plug and play.",
    ),
    image: "/media/precision/isobus.jpg",
    items: [
      {
        name: "Universal Terminal (UT)",
        text: l(
          "Tüm ISOBUS uyumlu ekipmanlar tek ekrandan kontrol edilir; görevler ve makineler arasında kolay geçiş.",
          "Control every ISOBUS implement from one display, with easy switching between tasks and machines.",
        ),
        points: [l("Çok markalı ekipman filosu", "Multi-brand implement fleets"), l("Tek ekran, tek arayüz", "One screen, one interface")],
      },
      {
        name: "Task Controller",
        text: l(
          "GPS konumuna göre ayarları otomatik yapar: ekimde seksiyon aç/kapa, ilaçlamada doz değişimi ve uygulama kaydı.",
          "Automates settings by GPS position: planter section on/off, sprayer rate changes and as-applied logging.",
        ),
        points: [
          l("Bindirmeyi azaltır, girdiden tasarruf sağlar", "Reduces overlap and saves inputs"),
          l("Değişken oranlı uygulama", "Variable-rate application"),
        ],
      },
      {
        name: "Tractor Implement Management (TIM)",
        text: l(
          "Traktör ile ekipman arasında çift yönlü iletişim: ekipman traktör hızını ve hidrolik valfleri, traktör de ekipman ayarlarını yönetebilir.",
          "Two-way communication: the implement can adjust tractor speed and remote valves, and the tractor can adjust implement settings.",
        ),
        points: [l("Otomatik hız ve valf kontrolü", "Automatic speed and valve control")],
      },
    ],
  },
  {
    id: "alicilar",
    title: l("Alıcılar ve düzeltme sinyalleri", "Receivers and correction signals"),
    lede: l(
      "Her iş için gereken hassasiyete göre seçilen GNSS alıcıları ve düzeltme sinyalleri; 20 cm'den 1,5 cm'nin altına kadar geçişten geçişe doğruluk.",
      "GNSS receivers and correction signals chosen for the accuracy each job needs, from 20 cm down to under 1.5 cm pass-to-pass.",
    ),
    image: "/media/precision/receivers.jpg",
    items: [
      {
        name: "Cygnus",
        text: l(
          "Konum, hız ve yön verisi sağlayan üst seviye alıcı; sinyal değişimlerinde bile hattınızda kalmanızı sağlar. T7 LWB, T8, T9, Guardian ve CR serilerinde.",
          "Top-tier receiver supplying position, velocity and heading, keeping you on line even as signals change. On T7 LWB, T8, T9, Guardian and CR.",
        ),
        points: [
          l("Arazi eğim kompanzasyonu", "Terrain compensation"),
          l("RTK Fill ve Auto Line Hold", "RTK Fill and Auto Line Hold"),
        ],
      },
      {
        name: "Cygnus MAP",
        text: l(
          "Verim izleme ve hasat verisi kaydı için ekonomik alıcı; temel veya orta seviye hassasiyet.",
          "Cost-effective receiver for yield monitoring and harvest data recording; base or medium accuracy.",
        ),
        points: [l("Geçişler arası tutarlılık", "Pass-to-pass consistency"), l("Hasat kaydında düşük konum kayması", "Low position drift while recording")],
      },
      {
        name: "New Holland 500S",
        text: l(
          "Kolay kurulumlu, hızlı yakınsayan taşınabilir alıcı. Sabit veya mıknatıslı montaj.",
          "Portable receiver with simple set-up and fast convergence. Fixed or magnetic mounting.",
        ),
        points: [l("Hızlı yakınsama", "Fast convergence"), l("Çoğu ISOBUS makineyle uyumlu", "Compatible with most ISOBUS machines")],
      },
      {
        name: "New Holland RS1",
        text: l(
          "Otomatik dümenleme ve GPS'i tek gövdede birleştiren alıcı; hazır profillerle makineler arasında taşınabilir.",
          "All-in-one autosteer and GPS unit; moves between machines with preset profiles.",
        ),
        points: [l("Engebeli arazi kompanzasyonu", "Rough-terrain compensation"), l("Çoğu ISOBUS makineyle uyumlu", "Compatible with most ISOBUS machines")],
      },
    ],
  },
  {
    id: "dumenleme",
    title: l("Yönlendirme ve otomatik dümenleme", "Guidance and steering"),
    lede: l(
      "Tek tuşla eller serbest sürüş, ekipman hizalama, otomatik dönüş ve çoklu makine koordinasyonu ile boşluk ve bindirmeleri en aza indirin.",
      "Hands-free steering at one touch, implement alignment, automatic turns and multi-machine coordination to minimise skips and overlaps.",
    ),
    image: "/media/precision/intellisteer.jpg",
    items: [
      {
        name: "IntelliSteer™",
        text: l(
          "Tek tuşla direksiyonu devralan otomatik dümenleme sistemi. T5, T6, T7, T8 ve T9 serilerinde fabrika çıkışlı; çoğu hassas tarıma hazır makineye sonradan takılabilir.",
          "Auto-steering that takes over with one button. Factory-fit on T5, T6, T7, T8 and T9; retrofit to most precision-ready machines.",
        ),
        points: [
          l("Zorlu arazide bile minimum boşluk ve bindirme", "Minimal skips and overlaps, even on challenging terrain"),
          l("IntelliView ekranlarla entegre", "Integrated with IntelliView displays"),
        ],
      },
      {
        name: "Implement Guidance",
        text: l(
          "Yönlendirilebilir çeki veya arka dümenleme ile ekipmanı rota üzerinde tutar; ekim, şerit işleme ve ara gübrelemede kaymayı ve bitki hasarını azaltır.",
          "Keeps the implement on the path using a steerable hitch or rear steer; cuts drift and crop damage in planting, strip-till and side-dressing.",
        ),
        points: [l("Aktif ekipman yönlendirme", "Active implement guidance")],
      },
      {
        name: "IntelliField™",
        text: l(
          "Sınırları, rehber hatlarını ve kapsama verisini makineler arasında paylaşır; tüm filo senkron çalışır.",
          "Shares boundaries, guidance lines and coverage data across machines so the whole fleet stays in sync.",
        ),
        points: [l("6 makineye kadar", "Up to six machines"), l("Tipik gecikme 2 saniyenin altında", "Typical latency under 2 seconds")],
      },
      {
        name: "IntelliView™ 12 Guidance Kit",
        text: l(
          "New Holland ve farklı marka filolar için yeni nesil otomatik yönlendirme kiti; hidrolik ve elektrikli dümenleme seçenekleri.",
          "Next-generation auto-guidance kit for New Holland and mixed fleets; hydraulic and electric steering options.",
        ),
        points: [l("Bulut servisleri", "Cloud services"), l("Hassas ekipman kontrolü", "Precise implement control")],
      },
      {
        name: "IntelliTurn™",
        text: l(
          "Sıra sonu dönüşlerini otomatikleştirir; programlanabilir tarla başı dizileriyle tutarlı ve hızlı dönüşler.",
          "Automates end-of-row turns with programmable headland sequences for consistent, fast turns.",
        ),
        points: [l("Daha az boşta bekleme", "Less idle time"), l("Temiz tarla kenarları", "Clean field edges")],
      },
    ],
  },
  {
    id: "bicerdover",
    title: l("Biçerdöver otomasyonu ve sensörler", "Combine automation and sensing"),
    lede: l(
      "Değişen tarla koşullarına kendiliğinden uyum sağlayan, daha fazla dekar ve daha az dane kaybı için tasarlanmış hasat teknolojileri.",
      "Harvest technology that adapts to changing field conditions for more acres and less grain loss.",
    ),
    image: "/media/precision/combine.jpg",
    items: [
      {
        name: "IntelliSense™",
        text: l(
          "Koşulları her 20 saniyede yeniden değerlendirip en uygun ayarı seçen biçerdöver otomasyonu.",
          "Combine automation that reassesses conditions every 20 seconds and selects the best settings.",
        ),
        points: [l("Üreticiye göre %25'e kadar daha fazla verim, %33 daha az dane kaybı", "Manufacturer cites up to 25% more throughput, 33% less grain loss")],
      },
      {
        name: "IntelliCruise™",
        text: l(
          "Makineyi aşırı yüklemeden harmanlamayı optimum kapasitede tutan otomatik besleme hız kontrolü.",
          "Automatic feed-rate control that keeps threshing at optimum capacity without overloading.",
        ),
        points: [l("Sabit ürün akışı", "Constant crop flow")],
      },
      {
        name: "NutriSense™ NIR",
        text: l(
          "Yakın kızılötesi sensör ile nem, protein, yağ, nişasta ve lif değerlerini gerçek zamanlı ölçer.",
          "Near-infrared sensor measuring moisture, protein, fat, starch and fibre in real time.",
        ),
        points: [l("Veriler kabin ekranında", "Data on the in-cab display")],
      },
      {
        name: l("Verim ve nem izleme", "Yield and moisture monitoring"),
        text: l(
          "Hasat sırasında gerçek zamanlı verim ve nem verisi; kabinde veya FieldOps üzerinden izlenir.",
          "Real-time yield and moisture data during harvest, in the cab or via FieldOps.",
        ),
        points: [l("Verim haritaları", "Yield maps")],
      },
      {
        name: "Row Guidance",
        text: l(
          "Mısır tablasında sensörlerle sıraları algılar, biçerdöveri sıraya dik giriş için otomatik hizalar.",
          "Sensors on the maize header detect rows and align the combine for perpendicular entry.",
        ),
        points: [l("Gece hasadı ve atlamalı sıra desteği", "Night harvesting and skip-row support")],
      },
    ],
  },
  {
    id: "silaj",
    title: l("Silaj makinesi otomasyonu", "Forage harvester automation"),
    lede: l(
      "Römork doldurmadan taş korumasına, besin analizinden kıyım boyu kontrolüne kadar daha kaliteli silaj için akıllı sistemler.",
      "Smart systems for better silage, from trailer filling and stone protection to nutrient analysis and chop-length control.",
    ),
    image: "/media/precision/forager.jpg",
    items: [
      {
        name: "IntelliFill™",
        text: l(
          "3D kamera ile römorku algılar ve dökmeden kenarlarına kadar otomatik doldurur; sağ veya sol taraf.",
          "3D camera detects the trailer and fills it to the edges without spilling, on either side.",
        ),
        points: [l("IntelliFill™ III: 210° oluk dönüşü", "IntelliFill™ III: 210° spout rotation")],
      },
      {
        name: "RockAlert™",
        text: l(
          "Besleme merdanesindeki ani hareketten taşı algılar; beslemeyi 300 milisaniyede durdurup taşı dışarı atar.",
          "Detects stones from sudden feed-roll movement; stops feed within 300 ms and ejects the stone.",
        ),
        points: [l("Ayarlanabilir hassasiyet", "Adjustable sensitivity")],
      },
      {
        name: "ActiveLoc™",
        text: l(
          "Kıyım boyunu ürün nemine göre otomatik ayarlar; daha iyi sıkışma ve fermantasyon.",
          "Adjusts chop length automatically by crop moisture for better packing and fermentation.",
        ),
        points: [l("Daha besleyici silaj", "More nutritious silage")],
      },
      {
        name: "CropSpeed",
        text: l(
          "Ürün akışını ilerleme hızına göre izler, tıkanmaları üreticiye göre %40'a kadar azaltır.",
          "Monitors crop flow against forward speed; manufacturer cites up to 40% fewer blockages.",
        ),
        points: [l("NutriSense™ NIR ile besin analizi de mevcut", "NutriSense™ NIR nutrient analysis also available")],
      },
    ],
  },
  {
    id: "balya",
    title: l("Balya makinesi otomasyonu", "Baler automation"),
    lede: l(
      "Düzgün kenarlı, eşit yoğunlukta ve ağırlıkta balyalar için besleme kontrolü, otomatik balya döngüsü ve gerçek zamanlı tartım.",
      "Feed control, automatic bale cycles and real-time weighing for square-edged bales of even density and weight.",
    ),
    image: "/media/precision/baler.jpg",
    items: [
      {
        name: "IntelliBale",
        text: l(
          "Hedef balya boyutuna ulaşıldığında traktörü durdurur, balyayı sarar, atar ve kapağı kapatır.",
          "At target size it stops the tractor, wraps and ejects the bale and closes the tailgate.",
        ),
        points: [l("T5, T6, T7 ISOBUS Class 3 traktörlerle", "With T5, T6, T7 ISOBUS Class 3 tractors")],
      },
      {
        name: l("IntelliSense (büyük kare balya)", "IntelliSense (large square baler)"),
        text: l(
          "Büyük kare balya makinelerinde dümenleme ve ilerleme hızını otomatik yönetir; operatör her an kontrolü alabilir.",
          "Automates steering and ground speed on large square balers; the operator can take over at any time.",
        ),
        points: [l("Operatör destekli otomasyon", "Operator-assisted automation")],
      },
      {
        name: "IntelliCruise / SmartFill II",
        text: l(
          "Sabit besleme oranıyla eşit balya; SmartFill II balya odasını soldan sağa doldurup operatörü uyarır.",
          "Constant feed rate for uniform bales; SmartFill II fills the chamber left to right and prompts the operator.",
        ),
        points: [l("Üreticiye göre %9 daha fazla verim, %4 daha az yakıt", "Manufacturer cites 9% more throughput, 4% less fuel")],
      },
      {
        name: l("ActiveWeigh ve nem ölçümü", "ActiveWeigh and moisture sensing"),
        text: l(
          "Balya ağırlığı, ortalama, toplam ve ton/saat değerleri kabinde; balya nemi gerçek zamanlı izlenir.",
          "Bale weight, average, total and tonnes per hour in the cab, with real-time bale moisture.",
        ),
        points: [l("Yuvarlak balyada %7–60 nem aralığı", "7–60% moisture range on round balers")],
      },
    ],
  },
  {
    id: "uzum",
    title: l("Üzüm hasat makinesi teknolojileri", "Grape harvester technology"),
    lede: l(
      "Bağda gece gündüz hassas sıra takibi, eğimde tutarlı temizlik ve daha temiz ürün.",
      "Precise row tracking day and night, consistent cleaning on slopes and cleaner fruit.",
    ),
    image: "/media/precision/grape.jpg",
    items: [
      {
        name: "SmartSteer™",
        text: l(
          "Kızılötesi ve 3D kamera ile makineyi bağ sırasının ortasında tutar; ±3,9 cm hassasiyet, ~10 km/s hıza kadar.",
          "Infrared and 3D camera keep the harvester centred on the row; ±3.9 cm accuracy up to ~10 km/h.",
        ),
        points: [l("Gece ve gündüz çalışma", "Day and night operation")],
      },
      {
        name: "Opti-Grape™",
        text: l(
          "Sap, yaprak ve yabancı maddelerin çoğunu ayıran akıllı temizleme sistemi.",
          "Smart cleaning that removes most stems, leaves and other matter.",
        ),
        points: [l("Ön işlem temizliğini azaltır", "Reduces pre-processing cleaning")],
      },
      {
        name: "IntelliSpeed™ / RTS / CustomSteer™",
        text: l(
          "Eğime göre konveyör hızı ayarı, hasat edilen ve atlanan sıraların ekranda takibi ve tarla başında %40'a kadar zaman tasarrufu.",
          "Slope-based conveyor speed, on-screen tracking of harvested and missed rows, and up to 40% headland time saving.",
        ),
        points: [l("Braud üzüm hasat makineleri için", "For Braud grape harvesters")],
      },
    ],
  },
  {
    id: "baglanti",
    title: l("Bağlantı ve FieldOps™", "Connectivity and FieldOps™"),
    lede: l(
      "Çiftliğinizi, filonuzu ve tarlalarınızı gerçek zamanlı izleyin; uzaktan destek ve proaktif servisle makinelerinizi çalışır tutun.",
      "Monitor farm, fleet and fields in real time, and keep machines running with remote support and proactive service.",
    ),
    image: "/media/precision/fieldops.jpg",
    items: [
      {
        name: "New Holland FieldOps™",
        text: l(
          "Makine telematiği ve geçmiş tarla verisini tek portalda toplayan çiftlik yönetim platformu; web ve mobil.",
          "Farm management platform combining machine telematics and historical field data in one portal; web and mobile.",
        ),
        points: [l("Kabine uzaktan erişim", "Remote in-cab access"), l("Gerçek zamanlı filo takibi", "Real-time fleet tracking")],
      },
      {
        name: "IntelliCentre™",
        text: l(
          "Makineleri bayi servis ağına bağlar: gerçek zamanlı izleme, uzaktan arıza tespiti ve proaktif bakım.",
          "Connects machines to the dealer: real-time monitoring, remote diagnostics and proactive maintenance.",
        ),
        points: [l("Daha yüksek çalışma süresi", "Maximum uptime")],
      },
      {
        name: "Connectivity Included",
        text: l(
          "Uygun makinelerde abonelik ücreti olmadan sürekli bağlantı, gerçek zamanlı veri ve uzaktan destek.",
          "Ongoing connectivity, real-time data and remote support on qualifying machines with no subscription fee.",
        ),
        points: [l("T7 LWB / HD, T8, T9, CR, FR, Guardian", "T7 LWB / HD, T8, T9, CR, FR, Guardian")],
      },
      {
        name: l("Modemler ve API", "Modems and API"),
        text: l(
          "PCM / PCMf ve CM1X modemlerle makineleri FieldOps'a bağlayın; API ile çiftlik yönetim yazılımlarına veri aktarın.",
          "Connect machines to FieldOps with PCM / PCMf and CM1X modems; share data with farm management software via API.",
        ),
        points: [l("Farklı marka araçlar için temel telematik", "Basic telematics for other brands")],
      },
    ],
  },
];
