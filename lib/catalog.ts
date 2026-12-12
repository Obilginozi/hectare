export type CatalogProduct = {
  code: string;
  name: string;
};

export type CatalogCategory = {
  code: string;
  slug: string;
  name: string;
  group: string;
  products: readonly CatalogProduct[];
};

const item = (code: string, name: string): CatalogProduct => ({ code, name });

export const catalog: readonly CatalogCategory[] = [
  {
    code: "MIB",
    slug: "mib",
    name: "Hububat Ve Tohum Ekim Makineleri",
    group: "Ekim Ve Bakım",
    products: [
      item("HCT-MIB-001", "Kombine Hububat Mibzeri"),
      item("HCT-MIB-002", "Yüksek Kapasiteli Hububat Mibzeri"),
      item("HCT-MIB-003", "Mekanik Şanzımanlı Hububat Mibzeri"),
      item("HCT-MIB-004", "Baltalı Mekanik Hububat Mibzeri"),
      item("HCT-MIB-005", "Rotovatör Entegreli Kombine Hububat Mibzeri"),
      item("HCT-MIB-006", "Anıza Doğrudan Ekim Mibzeri"),
      item("HCT-MIB-007", "Özel Amaçlı Ekim Makinesi"),
      item("HCT-MIB-008", "Sabit Şaseli Diskli Havalı Ekim Makinesi"),
      item("HCT-MIB-009", "Yarı Teleskopik Diskli Havalı Ekim Makinesi"),
      item("HCT-MIB-010", "Tam Teleskopik Diskli Havalı Ekim Makinesi"),
      item("HCT-MIB-011", "Katlanır Teleskopik Diskli Havalı Ekim Makinesi"),
      item("HCT-MIB-012", "Geniş İş Genişlikli Katlanır Diskli Ekim Makinesi"),
      item("HCT-MIB-013", "Sabit Şaseli Baltalı Havalı Ekim Makinesi"),
      item("HCT-MIB-014", "Yarı Teleskopik Baltalı Havalı Ekim Makinesi"),
      item("HCT-MIB-015", "Tam Teleskopik Baltalı Havalı Ekim Makinesi"),
      item("HCT-MIB-016", "Katlanır Şaseli Baltalı Havalı Ekim Makinesi"),
      item("HCT-MIB-017", "Soğan Ekim Makinesi"),
    ],
  },
  {
    code: "CAP",
    slug: "cap",
    name: "Çapa Ve Sıra Arası İşleme",
    group: "Ekim Ve Bakım",
    products: [
      item("HCT-CAP-001", "Sabit Şaseli Yaylı Sıra Arası Çapa Makinesi"),
      item("HCT-CAP-002", "Katlanır Şaseli Yaylı Sıra Arası Çapa Makinesi"),
      item("HCT-CAP-003", "Frezeli Sıra Arası Çapa Makinesi"),
      item("HCT-CAP-004", "Katlanır Frezeli Sıra Arası Çapa Makinesi"),
      item("HCT-CAP-005", "Döner Kesek Kırma Makinesi"),
    ],
  },
  {
    code: "GUB",
    slug: "gub",
    name: "Gübre Dağıtma Makineleri",
    group: "Ekim Ve Bakım",
    products: [
      item("HCT-GUB-001", "Tek Diskli Santrifüj Gübre Dağıtma Makinesi"),
      item("HCT-GUB-002", "Katı Gübre Dağıtma Römorku"),
      item("HCT-GUB-003", "Tek Dingil Vakumlu Sıvı Gübre Tankeri"),
      item("HCT-GUB-004", "Tandem Dingil Vakumlu Sıvı Gübre Tankeri"),
    ],
  },
  {
    code: "AKT",
    slug: "akt",
    name: "Akıllı Tarım Sistemleri",
    group: "Ekim Ve Bakım",
    products: [
      item("HCT-AKT-001", "Profesyonel Akıllı Tarım Kontrol Sistemi"),
      item("HCT-AKT-002", "Hassas Tarım Yönetim Sistemi"),
      item("HCT-AKT-003", "İleri Seviye Tarımsal Kontrol Sistemi"),
    ],
  },
  {
    code: "TOP",
    slug: "top",
    name: "Diskli Toprak İşleme Ve Kültivatörler",
    group: "Toprak İşleme",
    products: [
      item("HCT-TOP-001", "Asılır Bağımsız Diskli Toprak İşleme Makinesi"),
      item("HCT-TOP-002", "Çekilir Bağımsız Diskli Toprak İşleme Makinesi"),
      item("HCT-TOP-003", "Katlanır Asılır Bağımsız Diskli Makine"),
      item("HCT-TOP-004", "Katlanır Çekilir Bağımsız Diskli Makine"),
      item("HCT-TOP-005", "Ağır Hizmet Tipi Çekilir Diskaro"),
      item("HCT-TOP-006", "Standart Tip Çekilir Diskaro"),
      item("HCT-TOP-007", "Hafif Tip Çekilir Diskaro"),
      item("HCT-TOP-008", "Hafif Tip Asılır Ofset Diskaro"),
      item("HCT-TOP-009", "Ağır Tip Asılır Ofset Diskaro"),
      item("HCT-TOP-010", "Tek Yönlü Diskli Toprak İşleme Makinesi"),
      item("HCT-TOP-011", "Standart Dipkazan"),
      item("HCT-TOP-012", "Derin Toprak Patlatma Makinesi"),
      item("HCT-TOP-013", "Hidropnömatik Dipkazan"),
      item("HCT-TOP-014", "Ağır Hizmet Tipi Derin Dipkazan"),
      item("HCT-TOP-015", "Sabit Şaseli Çizel"),
      item("HCT-TOP-016", "Yaylı Çizel"),
      item("HCT-TOP-017", "Sap Parçalama Makinesi"),
      item("HCT-TOP-018", "Anız İşleme Kültivatörü"),
      item("HCT-TOP-019", "Sabit Şaseli S Ayaklı Kültivatör"),
      item("HCT-TOP-020", "Katlanır Şaseli S Ayaklı Kültivatör"),
      item("HCT-TOP-021", "Şeritvari Toprak İşleme Makinesi"),
      item("HCT-TOP-022", "Asılır Döküm Toprak Merdanesi"),
      item("HCT-TOP-023", "Çekilir Döküm Toprak Merdanesi"),
      item("HCT-TOP-024", "Katlanır Çekilir Döküm Toprak Merdanesi"),
      item("HCT-TOP-025", "Asılır Çamur Tutmayan Döküm Merdane"),
      item("HCT-TOP-026", "Çekilir Çamur Tutmayan Döküm Merdane"),
      item("HCT-TOP-027", "Katlanır Çekilir Çamur Tutmayan Döküm Merdane"),
    ],
  },
  {
    code: "ROT",
    slug: "rot",
    name: "Rotovatörler",
    group: "Toprak İşleme",
    products: [
      item("HCT-ROT-001", "Tarla Tipi Sabit Şaseli Yatay Rotovatör"),
      item("HCT-ROT-002", "Tarla Tipi Katlanır Şaseli Yatay Rotovatör"),
      item("HCT-ROT-003", "Bahçe Tipi Sabit Şaseli Yatay Rotovatör"),
      item("HCT-ROT-004", "Bahçe Tipi Kaydırmalı Şaseli Yatay Rotovatör"),
      item("HCT-ROT-005", "Dik Rotovatör"),
      item("HCT-ROT-006", "Profesyonel Dik Rotovatör Serisi"),
      item("HCT-ROT-007", "Kompakt Hafif Dik Rotovatör Serisi"),
      item("HCT-ROT-008", "Hidrolik Katlanır Dik Rotovatör Serisi"),
      item("HCT-ROT-009", "Ağır Hizmet Dik Rotovatör Serisi"),
    ],
  },
  {
    code: "TES",
    slug: "tes",
    name: "Tesviye Makineleri",
    group: "Toprak İşleme",
    products: [item("HCT-TES-001", "Traktör Arkası Arazi Tesviye Bıçağı")],
  },
  {
    code: "BIC",
    slug: "bic",
    name: "Ot Ve Yem Bitkisi Biçme Makineleri",
    group: "Ot Hasadı",
    products: [
      item("HCT-BIC-001", "Çift Hareketli Parmak Bıçaklı Biçme Makinesi"),
      item("HCT-BIC-002", "Ön Bağlantılı Parmak Bıçaklı Biçme Makinesi"),
      item("HCT-BIC-003", "Tamburlu Çayır Biçme Makinesi"),
      item("HCT-BIC-004", "Diskli Çayır Biçme Makinesi"),
      item("HCT-BIC-005", "Ön Bağlantılı Diskli Biçme Makinesi"),
      item("HCT-BIC-006", "Şartlandırıcılı Diskli Biçme Makinesi"),
      item("HCT-BIC-007", "Sarkaçlı Şartlandırıcılı Diskli Biçme Makinesi"),
      item("HCT-BIC-008", "Çekilir Şartlandırıcılı Diskli Biçme Makinesi"),
      item("HCT-BIC-009", "Merkezi Pivot Bağlantılı Çekilir Biçme Makinesi"),
      item("HCT-BIC-010", "Arkadan Asılır Tamburlu Çayır Biçme Makinesi"),
      item("HCT-BIC-011", "Bahçe Tipi Tamburlu Çayır Biçme Makinesi"),
      item("HCT-BIC-012", "Şartlandırıcılı Tamburlu Çayır Biçme Makinesi"),
    ],
  },
  {
    code: "OTK",
    slug: "otk",
    name: "Ot Dağıtma Ve Çevirme Makineleri",
    group: "Ot Hasadı",
    products: [
      item("HCT-OTK-001", "Kompakt Ot Çevirme Makinesi"),
      item("HCT-OTK-002", "Ot Toplama / Dağıtma Makinesi"),
      item("HCT-OTK-003", "İki Kollu Döner Ot Çevirme Makinesi"),
      item("HCT-OTK-004", "Dört Kollu Döner Ot Çevirme Makinesi"),
      item("HCT-OTK-005", "Altı Kollu Döner Ot Çevirme Makinesi"),
      item("HCT-OTK-006", "Profesyonel Altı Kollu Ot Çevirme Makinesi"),
      item("HCT-OTK-007", "Geniş Çalışma Alanlı Ot Çevirme Makinesi"),
    ],
  },
  {
    code: "OTR",
    slug: "otr",
    name: "Döner Ot Tırmıkları",
    group: "Ot Hasadı",
    products: [
      item("HCT-OTR-001", "Kompakt Tek Rotorlu Ot Tırmığı"),
      item("HCT-OTR-002", "Profesyonel Tek Rotorlu Ot Tırmığı"),
      item("HCT-OTR-003", "Geniş Çalışma Alanlı Tek Rotorlu Ot Tırmığı"),
      item("HCT-OTR-004", "Kompakt Çift Rotorlu Ot Tırmığı"),
      item("HCT-OTR-005", "Profesyonel Çift Rotorlu Ot Tırmığı"),
      item("HCT-OTR-006", "Yüksek Kapasiteli Çift Rotorlu Ot Tırmığı"),
      item("HCT-OTR-007", "Profesyonel Çift Rotorlu Ot Toplama Makinesi"),
      item("HCT-OTR-008", "Şanzımanlı Tek Rotorlu Ot Toplama Tırmığı"),
    ],
  },
  {
    code: "YTR",
    slug: "ytr",
    name: "Yıldız Ve Taraklı Ot Tırmıkları",
    group: "Ot Hasadı",
    products: [
      item("HCT-YTR-001", "Taraklı Ot Toplama Makinesi"),
      item("HCT-YTR-002", "Sıralı Ot Toplama Makinesi – Kompakt"),
      item("HCT-YTR-003", "Sıralı Ot Toplama Makinesi – Profesyonel"),
      item("HCT-YTR-004", "Merkezi Mafsallı V Tipi Ot Tırmığı – Kompakt"),
      item("HCT-YTR-005", "Merkezi Mafsallı V Tipi Ot Tırmığı – Profesyonel"),
      item("HCT-YTR-006", "Merkezi Mafsallı V Tipi Ot Tırmığı – Ağır Hizmet"),
      item("HCT-YTR-007", "Geniş Çalışma Alanlı V Tipi Ot Tırmığı"),
      item("HCT-YTR-008", "Arka Mafsallı V Tipi Ot Tırmığı"),
      item("HCT-YTR-009", "Profesyonel Arka Mafsallı V Tipi Ot Tırmığı"),
      item("HCT-YTR-010", "Yüksek Kapasiteli Arka Mafsallı V Tipi Ot Tırmığı"),
      item("HCT-YTR-011", "Yıldız Tipi Ot Toplama Tırmığı"),
    ],
  },
  {
    code: "BAL",
    slug: "bal",
    name: "Balya Makineleri",
    group: "Ot Hasadı",
    products: [
      item("HCT-BAL-001", "Kompakt Kare Balya Makinesi"),
      item("HCT-BAL-002", "Profesyonel Kare Balya Makinesi"),
      item("HCT-BAL-003", "Yuvarlak Balya Makinesi"),
    ],
  },
  {
    code: "SAR",
    slug: "sar",
    name: "Balya Sarma Makineleri",
    group: "Ot Hasadı",
    products: [
      item("HCT-SAR-001", "Kompakt Asılır Balya Sarma Makinesi"),
      item("HCT-SAR-002", "Profesyonel Asılır Balya Sarma Makinesi"),
      item("HCT-SAR-003", "Çekilir Balya Sarma Makinesi"),
    ],
  },
  {
    code: "SIL",
    slug: "sil",
    name: "Silaj Makineleri",
    group: "Ot Hasadı",
    products: [
      item("HCT-SIL-001", "Profesyonel Yem Bitkisi Biçme Ve Parçalama Makinesi"),
      item("HCT-SIL-002", "Çift Sıralı Mısır Silaj Makinesi"),
      item("HCT-SIL-003", "Tek Sıralı Mısır Silaj Makinesi"),
      item("HCT-SIL-004", "Toplayıcılı Ot Silaj Makinesi"),
    ],
  },
  {
    code: "KAZ",
    slug: "kaz",
    name: "Traktör Arka Kazıcıları",
    group: "Traktör Ekipmanları",
    products: [
      item("HCT-KAZ-001", "Kompakt Traktör Arkası Kazıcı"),
      item("HCT-KAZ-002", "Profesyonel Traktör Arkası Kazıcı"),
    ],
  },
  {
    code: "YUK",
    slug: "yuk",
    name: "Traktör Ön Yükleyicileri",
    group: "Traktör Ekipmanları",
    products: [
      item("HCT-YUK-001", "Kompakt Traktör Ön Yükleyici"),
      item("HCT-YUK-002", "Profesyonel Traktör Ön Yükleyici"),
      item("HCT-YUK-003", "Ağır Hizmet Tipi Traktör Ön Yükleyici"),
    ],
  },
  {
    code: "ROM",
    slug: "rom",
    name: "Tarım Römorkları",
    group: "Römork Ve Tankerler",
    products: [
      item("HCT-ROM-001", "Tek Dingil Damperli Tarım Römorku"),
      item("HCT-ROM-002", "Çift Dingil Damperli Tarım Römorku"),
      item("HCT-ROM-003", "Tandem Dingil Damperli Tarım Römorku"),
      item("HCT-ROM-004", "Tek Dingil Havuz Kasa Damperli Römork"),
      item("HCT-ROM-005", "Tandem Dingil Havuz Kasa Damperli Römork"),
      item("HCT-ROM-006", "Saman Taşıma Römorku"),
      item("HCT-ROM-007", "Balya Taşıma Römorku"),
    ],
  },
  {
    code: "TNK",
    slug: "tnk",
    name: "Su Tankerleri",
    group: "Römork Ve Tankerler",
    products: [
      item("HCT-TNK-001", "Tek Dingil Su Tankeri"),
      item("HCT-TNK-002", "Tandem Dingil Su Tankeri"),
    ],
  },
  {
    code: "YEM",
    slug: "yem",
    name: "Yem Karma Ve Dağıtma Makineleri",
    group: "Hayvancılık",
    products: [
      item("HCT-YEM-001", "Dikey Yem Karma Ve Dağıtma Makinesi"),
      item("HCT-YEM-002", "Yatay Yem Karma Ve Dağıtma Makinesi"),
    ],
  },
];

export const catalogGroups = ["Ekim Ve Bakım", "Toprak İşleme", "Ot Hasadı", "Hayvancılık", "Römork Ve Tankerler", "Traktör Ekipmanları"] as const;

export function categoriesIn(group: string) {
  return catalog.filter((category) => category.group === group);
}

export function findCategory(slug: string) {
  return catalog.find((category) => category.slug === slug);
}

export const catalogCount = catalog.reduce((sum, category) => sum + category.products.length, 0);
