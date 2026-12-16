/**
 * Gallery (/galeri). Photos are Hectare's own: real delivery, container and warehouse shots
 * (public/media/gallery, from the company's WhatsApp archive; EXIF stripped, plates and shop
 * signs cropped out) plus New Holland and facility imagery already used across the site.
 * Brands of partners listed on the site (New Holland, LEMKEN, IMAC…) may appear; no other
 * third-party marks and no manufacturing-partner names in frame or captions.
 * License-free stock (Unsplash / Pexels) can be added here later; note the source per photo.
 */
export type Bi = { tr: string; en: string };

export type GalleryPhoto = { src: string; alt: Bi; position?: string };

/** A muted, looping clip shown as the first tile of a section. */
export type GalleryVideo = { src: string; poster: string; alt: Bi };

export type GalleryCategory = {
  id: string;
  title: Bi;
  text: Bi;
  points?: Bi[];
  video?: GalleryVideo;
  photos: GalleryPhoto[];
};

const l = (tr: string, en: string): Bi => ({ tr, en });

export const gallery: GalleryCategory[] = [
  {
    // Customer-supplied delivery photos and drone clip (public/media/gallery/teslimat/).
    id: "teslimatlarimiz",
    title: l("Teslimatlarımız", "Our Deliveries"),
    text: l(
      "Müşterilerimize teslim ettiğimiz makinelerden kareler.",
      "Snapshots of the machines we have delivered to our customers.",
    ),
    video: {
      src: "/media/gallery/teslimat/teslimat-video.mp4",
      poster: "/media/gallery/teslimat/teslimat-video-poster.jpg",
      alt: l("Teslimata hazır New Holland kazıcı yükleyiciler, havadan", "New Holland backhoe loaders ready for delivery, from the air"),
    },
    photos: [
      { src: "/media/gallery/teslimat/teslimat-01.jpg", alt: l("Bayi sahasında teslimata hazır New Holland kazıcı yükleyiciler", "New Holland backhoe loaders ready for delivery at the dealer") },
      { src: "/media/gallery/teslimat/teslimat-02.jpg", alt: l("Toplu teslimat öncesi kazıcı yükleyici filosu", "A backhoe loader fleet ahead of a bulk delivery") },
      { src: "/media/gallery/teslimat/teslimat-03.jpg", alt: l("Lowbed üzerinde New Holland T8 traktör", "New Holland T8 tractor on a lowbed"), position: "center 62%" },
      { src: "/media/gallery/teslimat/teslimat-04.jpg", alt: l("Yurt dışı sevkiyatına çıkan New Holland T8 traktör", "New Holland T8 tractor leaving on an export shipment") },
      { src: "/media/gallery/teslimat/teslimat-05.jpg", alt: l("Taşıyıcı tırda iki New Holland traktör", "Two New Holland tractors on a transporter truck") },
      { src: "/media/gallery/teslimat/teslimat-06.jpg", alt: l("Taşıyıcıya yüklenen New Holland traktör", "A New Holland tractor being loaded onto a transporter") },
      { src: "/media/gallery/teslimat/teslimat-07.jpg", alt: l("Lowbed üzerinde New Holland TC5.80 biçerdöver", "New Holland TC5.80 combine on a lowbed") },
      { src: "/media/gallery/teslimat/teslimat-08.jpg", alt: l("Yolda: müşteriye giden biçerdöver", "On the road: a combine on its way to the customer"), position: "center 42%" },
      { src: "/media/gallery/teslimat/teslimat-09.jpg", alt: l("Teslim günü New Holland FR silaj makinesi", "New Holland FR forage harvester on delivery day") },
      { src: "/media/gallery/teslimat/teslimat-10.jpg", alt: l("New Holland FR600 Forage Cruiser teslimatı", "New Holland FR600 Forage Cruiser delivery"), position: "center 45%" },
      { src: "/media/gallery/teslimat/teslimat-11.jpg", alt: l("Teslime hazır New Holland T8 traktör", "New Holland T8 tractor ready for handover"), position: "center 55%" },
      { src: "/media/gallery/teslimat/teslimat-12.jpg", alt: l("New Holland T8 traktör, teslim öncesi", "New Holland T8 tractor before handover"), position: "center 60%" },
      { src: "/media/gallery/teslimat/teslimat-13.jpg", alt: l("Teslimata hazır damperli kamyonlar", "Dump trucks ready for delivery") },
      { src: "/media/gallery/teslimat/teslimat-14.jpg", alt: l("Toplu teslimat: beton mikserleri", "Bulk delivery: concrete mixer trucks"), position: "center 55%" },
    ],
  },
  {
    id: "teslimat",
    title: l("Teslimat ve proje galerisi", "Deliveries and projects"),
    text: l(
      "Dört kıtada tarım holdingleri, agroparklar ve distribütörler için tamamladığımız teslimatlardan kareler: tek makineden komple filoya.",
      "Moments from deliveries we have completed for agri-food holdings, agroparks and distributors on four continents: from a single machine to a complete fleet.",
    ),
    photos: [
      { src: "/media/gallery/teslimat-t7-lowbed.jpg", alt: l("Lowbed üzerinde sevke hazır New Holland T7 traktörler", "New Holland T7 tractors on a lowbed, ready to ship") },
      { src: "/media/gallery/teslimat-td-filo.jpg", alt: l("Teslimata hazır New Holland traktör filosu", "A fleet of New Holland tractors ready for delivery") },
      { src: "/media/gallery/teslimat-t7-cift.jpg", alt: l("Sabitlenmiş iki traktör, yola çıkmadan önce", "Two tractors strapped down before departure") },
      { src: "/media/gallery/teslimat-t6-sevk.jpg", alt: l("Traktör sevkiyatı yükleme alanında", "Tractor shipment at the loading bay"), position: "center 70%" },
      { src: "/media/gallery/teslimat-gece-yukleme.jpg", alt: l("Gece yüklemesi: lowbed üzerinde iki traktör", "Night loading: two tractors on a lowbed") },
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
      { src: "/media/gallery/tedarik-hectare-ekim.jpg", alt: l("Hectare markalı hububat ekim makinesi", "Hectare branded grain seed drill") },
      { src: "/media/gallery/tedarik-hectare-rotatiller.jpg", alt: l("Hectare markalı rotatiller, sevkiyat öncesi", "Hectare branded rotary tiller before dispatch") },
      { src: "/media/gallery/tedarik-hectare-ilaclama.jpg", alt: l("Hectare markalı ilaçlama makinesi", "Hectare branded sprayer"), position: "center 40%" },
      { src: "/media/gallery/tedarik-hectare-rotovator.jpg", alt: l("Hectare markalı toprak frezesi", "Hectare branded rotary cultivator") },
      { src: "/media/gallery/tedarik-hectare-hassas-ekim.jpg", alt: l("Hectare markalı hassas ekim makineleri, sevkiyata hazır", "Hectare branded precision planters, ready for dispatch") },
      { src: "/media/gallery/tedarik-hectare-hassas-ekim-2.jpg", alt: l("Hectare hassas ekim makinesi sırası", "A row of Hectare precision planters") },
      { src: "/media/gallery/tedarik-hectare-rotatiller-2.jpg", alt: l("Depoda Hectare markalı rotatiller", "Hectare branded rotary tiller in the warehouse") },
      { src: "/media/gallery/tedarik-lemken-solitair.jpg", alt: l("LEMKEN Solitair DT pnömatik ekim makinesi", "LEMKEN Solitair DT pneumatic seed drill") },
      { src: "/media/gallery/tedarik-imac-hasat.jpg", alt: l("IMAC patates hasat makinesi, yüklemede", "IMAC potato harvester being loaded") },
      { src: "/media/gallery/tedarik-imac-lowbed.jpg", alt: l("Lowbed üzerinde IMAC patates makinesi", "IMAC potato machine on a lowbed") },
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
      { src: "/media/gallery/kurumsal-filo-depo.jpg", alt: l("Proje teslimatı için depoda bekleyen traktör filosu", "A tractor fleet in the warehouse awaiting project delivery") },
      { src: "/media/gallery/kurumsal-td-filo-depo.jpg", alt: l("Toplu teslimat öncesi depoda traktörler", "Tractors in the warehouse ahead of a bulk delivery") },
      { src: "/media/gallery/kurumsal-uretim-hol.jpg", alt: l("Üretim holünde ekipman hattı", "Equipment line in the production hall") },
      { src: "/media/gallery/kurumsal-uretim-sase.jpg", alt: l("Üretimde şase ve çelik parça stoku", "Chassis and steel parts stock in production") },
      { src: "/media/video2-poster.jpg", alt: l("Geniş tarla arazisinde hasat", "Harvest across a large estate") },
      { src: "/media/home/hero-construction-w170d.jpg", alt: l("Silaj alanında lastikli yükleyici", "Wheel loader at a silage clamp") },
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
      { src: "/media/gallery/lojistik-beko-loder.jpg", alt: l("Tır üzerinde sevk edilen New Holland beko loder", "A New Holland backhoe loader shipped by truck"), position: "center 60%" },
      { src: "/media/gallery/lojistik-balya-makinesi.jpg", alt: l("Lowbed ile sevk edilen büyük balya makinesi", "A large square baler shipped on a lowbed") },
      { src: "/media/gallery/lojistik-tir-traktor.jpg", alt: l("Kapalı tıra yüklenmiş traktör", "A tractor loaded into a curtain-side truck") },
      { src: "/media/gallery/lojistik-konteyner-romork.jpg", alt: l("Konteynere istiflenmiş Hectare römorklar", "Hectare trailers stacked in a container") },
      { src: "/media/gallery/lojistik-konteyner-romork-2.jpg", alt: l("Konteyner yüklemesi: sabitlenmiş römorklar", "Container loading: secured trailers") },
      { src: "/media/gallery/lojistik-konteyner-ilaclama.jpg", alt: l("Konteynere yüklenen ilaçlama makinesi", "A sprayer loaded into a container"), position: "center 60%" },
      { src: "/media/gallery/lojistik-konteyner-diskaro.jpg", alt: l("Konteyner içinde diskaro", "A disc harrow inside a container"), position: "center 65%" },
      { src: "/media/gallery/lojistik-konteyner-rotatiller.jpg", alt: l("Konteyner içinde sabitlenmiş rotatiller", "A rotary tiller secured inside a container"), position: "center 55%" },
      { src: "/media/gallery/lojistik-konteyner-ekipman.jpg", alt: l("Konteynere yüklenmiş toprak işleme ekipmanı", "Tillage equipment loaded into a container"), position: "center 55%" },
      { src: "/media/heavy/hero-poster.jpg", alt: l("Yükleyici ile römork yükleme", "Loading a trailer with a wheel loader") },
      { src: "/media/home/hero-construction-e65d.jpg", alt: l("Sahada ekskavatör", "Excavator on site") },
      { src: "/media/video6-poster.jpg", alt: l("Stok sahasında dozer", "Dozer at a stockpile") },
    ],
  },
];
