import { company, continentCount, trade } from "@/lib/content";
import { countryName, type Lang } from "@/lib/i18n";

/**
 * Questions buyers ask, answered only with facts already published on this site.
 * Shown on the corporate page and marked up there as FAQPage; also used by /llms.txt.
 */
export function faq(lang: Lang): { q: string; a: string }[] {
  const countries = trade.map((item) => countryName(lang, item.country)).join(", ");
  return lang === "tr"
    ? [
        {
          q: "Hectare ne iş yapar?",
          a: "Hectare AŞ, İstanbul merkezli bir tarım makineleri, traktör, iş makineleri ve yedek parça tedarik ve dış ticaret firmasıdır. Müşterileri tarım holdingleri, agroparklar, distribütörler ve kiralama şirketleridir.",
        },
        {
          q: "Hectare hangi markaların distribütörüdür?",
          a: "Hectare AŞ, 2022'den bu yana LEMKEN ve FIELDKING markalarının Türkiye distribütörüdür. CNH'nin ise Cezayir distribütörüdür.",
        },
        {
          q: "Hangi New Holland ürünlerini tedarik ediyorsunuz?",
          a: "New Holland traktörleri, iş makinelerini (beko loder, lastikli yükleyici, mini yükleyici, ekskavatör) ve hassas tarım sistemlerini tedarik ediyoruz.",
        },
        {
          q: "Hangi ülkelerle çalışıyorsunuz?",
          a: `${continentCount} kıtada ${trade.length} ülkeyle ticaret yaptık: ${countries}.`,
        },
        {
          q: "Makine ihracatında hangi teslim şekilleri var?",
          a: "Sevkiyatı EXW, FOB ve CIF teslim şekilleriyle organize ediyor, gümrük ve ihracat belgelerini de yönetiyoruz.",
        },
        {
          q: "Yedek parça ve teknik destek veriyor musunuz?",
          a: "Evet. Orijinal yedek parça tedariki, teknik destek ve operatör eğitimi sunuyoruz.",
        },
        {
          q: "Nasıl teklif alabilirim?",
          a: `Makine, adet ve teslimat ülkesini ${company.phoneDisplay} numarasından (telefon veya WhatsApp) ya da ${company.email} adresinden iletmeniz yeterlidir.`,
        },
      ]
    : [
        {
          q: "What does Hectare do?",
          a: "Hectare AŞ is an Istanbul-based supplier and foreign trade company for agricultural machinery, tractors, construction equipment and spare parts. Its customers are agri-food holdings, agroparks, distributors and rental companies.",
        },
        {
          q: "Which brands does Hectare distribute?",
          a: "Hectare AŞ has been the Turkey distributor of LEMKEN and FIELDKING since 2022. It is also the Algeria distributor of CNH.",
        },
        {
          q: "Which New Holland products do you supply?",
          a: "We supply New Holland tractors, construction equipment (backhoe loaders, wheel loaders, skid steer loaders, excavators) and precision farming systems.",
        },
        {
          q: "Which countries do you work with?",
          a: `We have traded with ${trade.length} countries on ${continentCount} continents: ${countries}.`,
        },
        {
          q: "Which delivery terms do you offer for machinery export?",
          a: "We organise shipment under EXW, FOB and CIF terms and also handle customs and export documents.",
        },
        {
          q: "Do you provide spare parts and technical support?",
          a: "Yes. We supply genuine spare parts and provide technical support and operator training.",
        },
        {
          q: "How can I get a quotation?",
          a: `Send the machine, quantity and destination country to ${company.phoneDisplay} (phone or WhatsApp) or ${company.email}.`,
        },
      ];
}
