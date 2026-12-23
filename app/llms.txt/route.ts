import { catalog, catalogCount } from "@/lib/catalog";
import { company } from "@/lib/content";
import { faq } from "@/lib/faq";
import { heavyEquipmentCategories } from "@/lib/heavy-equipment";
import { categoryName } from "@/lib/i18n";
import { constructionProductCount, tractorModelCount, tractorSeriesCount } from "@/lib/newholland";
import { absoluteUrl, defaultDescriptionEn } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text company summary for assistants that read llms.txt (llmstxt.org). */
export function GET() {
  const page = (name: string, path: string) =>
    `- [${name}](${absoluteUrl(path, "en")}) (Turkish: ${absoluteUrl(path)})`;

  const text = `# Hectare AŞ (Hectare Agri)

> ${defaultDescriptionEn}

Legal name: Hectare Otomotiv San. Tic. A.Ş.

## Company facts
${faq("en").map(({ q, a }) => `### ${q}\n${a}`).join("\n\n")}

## Contact
- Phone and WhatsApp: ${company.phoneDisplay}
- Email: ${company.email}
- Address: ${company.street}, ${company.locality}, Istanbul, Türkiye

## Main pages
${page("Agricultural machinery catalogue", "/urunler")}
${page("New Holland tractors", "/traktorler")}
${page("New Holland construction equipment", "/is-makineleri")}
${page("Distributorships: LEMKEN, FIELDKING, CNH", "/distributorlukler")}
${page("Machinery export process", "/is-makineleri/ihracat")}
${page("About", "/kurumsal")}
${page("Contact and quotation", "/iletisim")}

## Agricultural machinery (${catalogCount} products)
${catalog.map((c) => page(categoryName("en", c.slug, c.name), `/urunler/${c.slug}`)).join("\n")}

## Tractors
${tractorSeriesCount} New Holland series, ${tractorModelCount} models, each with specifications.

## Construction equipment (${constructionProductCount} models)
${heavyEquipmentCategories.map((c) => page(c.name.en, `/is-makineleri/${c.slug}`)).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
