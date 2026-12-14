/**
 * Gallery (/galeri). Photos are Hectare's own site media (New Holland press/product imagery
 * already used across the site, and the facility photos); no third-party brand marks in frame.
 * License-free stock (Unsplash / Pexels) can be added here later; note the source per photo.
 */
export type Bi = { tr: string; en: string };

export type GalleryPhoto = { src: string; alt: Bi; position?: string };

export type GalleryCategory = {
  id: string;
  title: Bi;
  text: Bi;
  points?: Bi[];
  photos: GalleryPhoto[];
};

const l = (tr: string, en: string): Bi => ({ tr, en });

export const gallery: GalleryCategory[] = [
  {
    id: "teslimat",
    title: l("Teslimat ve proje galerisi", "Deliveries and projects"),
    text: l(
      "Dört kıtada tarım holdingleri, agroparklar ve distribütörler için tamamladığımız teslimatlardan kareler: tek makineden komple filoya.",
      "Moments from deliveries we have completed for agri-food holdings, agroparks and distributors on four continents: from a single machine to a complete fleet.",
    ),
    photos: [
      { src: "/media/video1-poster.jpg", alt: l("Hasatta yan yana çalışan biçerdöver filosu", "A fleet of combines harvesting side by side") },
      { src: "/media/unver-hero-poster.jpg", alt: l("Buğday hasadında biçerdöver", "Combine harvesting wheat") },
      { src: "/media/home/hero-tractor-t7.jpg", alt: l("Tarlada traktör ve toprak işleme ekipmanı", "Tractor with tillage equipment in the field") },
      { src: "/media/lanes/traktor-nh-poster.jpg", alt: l("Anız tarlasında çalışan traktör", "Tractor working a stubble field") },
    ],
  },
  {
    id: "tedarik",
    title: l("Makine tedarik ve ihracat hizmetleri", "Machinery sourcing and export services"),
    text: l(
      "Yalnızca ürün satışı değil: toplu makine tedariki, uluslararası satın alma, ihracat organizasyonu ve filo yenileme projelerini uçtan uca yürütüyoruz.",
      "Not just product sales: we run bulk machinery sourcing, international procurement, export organisation and fleet renewal projects end to end.",
    ),
    points: [
      l("Toplu makine tedariki", "Bulk machinery sourcing"),
      l("Uluslararası satın alma", "International procurement"),
      l("İhracat organizasyonu", "Export organisation"),
      l("Filo yenileme", "Fleet renewal"),
    ],
    photos: [
      { src: "/media/facility/campus-aerial.jpg", alt: l("Sevkiyata hazır traktör ve makine filosu", "Tractors and machines lined up for dispatch") },
      { src: "/media/heavy/ihracat.jpg", alt: l("Bağ arazisinde mini ekskavatörler", "Compact excavators on a vineyard site") },
    ],
  },
  {
    id: "yedek-parca",
    title: l("Yedek parça ve teknik destek", "Spare parts and technical support"),
    text: l(
      "Orijinal yedek parça tedariki, teknik danışmanlık ve servis desteğiyle makinelerinizin sahada çalışmaya devam etmesini sağlıyoruz.",
      "Genuine spare parts, technical advice and service support that keep your machines working in the field.",
    ),
    photos: [
      { src: "/media/facility/assembly-line.jpg", alt: l("Makine montaj ve parça hattında teknisyen", "Technician on a machine assembly and parts line") },
      { src: "/media/home/hero-precision-cab.jpg", alt: l("Traktör kabininde hassas tarım ekranları", "Precision farming displays in a tractor cab") },
    ],
  },
  {
    id: "kurumsal-proje",
    title: l("Kurumsal proje çözümleri", "Corporate project solutions"),
    text: l(
      "Kamu kurumları, tarım holdingleri ve büyük işletmeler için ihtiyaç analizinden teslimata kadar projeye özel makine çözümleri.",
      "Project-specific machinery solutions for public institutions, agri-food holdings and large operators, from needs analysis to delivery.",
    ),
    photos: [
      { src: "/media/video2-poster.jpg", alt: l("Geniş tarla arazisinde hasat", "Harvest across a large estate") },
      { src: "/media/home/hero-construction-w170d.jpg", alt: l("Silaj alanında lastikli yükleyici", "Wheel loader at a silage clamp") },
      { src: "/media/video4-poster.jpg", alt: l("Havadan görünüm: hasatta biçerdöver", "Aerial view of a combine at harvest") },
    ],
  },
  {
    id: "lojistik",
    title: l("İhracat ve lojistik", "Export and logistics"),
    text: l(
      "EXW, FOB ve CIF teslim şekilleriyle sevkiyat organizasyonu, gümrük ve ihracat süreçlerini sizin yerinize yönetiyoruz.",
      "We organise shipment under EXW, FOB and CIF terms and handle customs and export procedures for you.",
    ),
    points: [
      l("EXW · FOB · CIF teslim şekilleri", "EXW · FOB · CIF delivery terms"),
      l("Sevkiyat organizasyonu", "Shipment organisation"),
      l("Gümrük ve ihracat süreçleri", "Customs and export procedures"),
    ],
    photos: [
      { src: "/media/heavy/hero-poster.jpg", alt: l("Yükleyici ile römork yükleme", "Loading a trailer with a wheel loader") },
      { src: "/media/home/hero-construction-e65d.jpg", alt: l("Sahada ekskavatör", "Excavator on site") },
      { src: "/media/video6-poster.jpg", alt: l("Stok sahasında dozer", "Dozer at a stockpile") },
    ],
  },
];
