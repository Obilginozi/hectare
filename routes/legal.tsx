import { notFound } from "next/navigation";
import { LegalDoc } from "@/components/LegalDoc";
import type { Lang } from "@/lib/i18n";
import { getLegalPage } from "@/lib/legal/pages";
import { pageMetadata } from "@/lib/seo";

export function legalMetadata(lang: Lang, slug: string) {
  const page = getLegalPage(slug);
  if (!page) return {};
  return pageMetadata({
    lang,
    title: page.title[lang],
    description:
      page.intro?.[lang] ??
      `${page.title[lang]}: ${lang === "en" ? "Hectare AŞ legal information." : "Hectare AŞ yasal bilgilendirme."}`,
    path: `/yasal/${slug}`,
  });
}

export function LegalRoute({ slug }: { slug: string }) {
  const page = getLegalPage(slug);
  if (!page) notFound();
  return (
    <main id="icerik" tabIndex={-1}>
      <LegalDoc page={page} />
    </main>
  );
}
