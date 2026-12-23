import type { Metadata } from "next";
import { company } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { canonicalPath, localizePath, withBase } from "@/lib/paths";

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.hectare.com.tr";

/** ≤ 60 chars: shown as the browser / search result title on the home page. */
export const defaultTitle = "Hectare AŞ | Tarım Makineleri, Traktör ve İş Makineleri";

/** ≤ 160 chars: default meta description. */
export const defaultDescription =
  "Dünyanın dört bir yanında başarıyla tamamlanan projeler. Tarım makineleri, traktör, iş makineleri ve akıllı tarımda 30 yılı aşkın tecrübe, 24 ülke.";

/** English pages (/en): what overseas buyers see in search results. */
export const defaultTitleEn = "Hectare AŞ | Agricultural & Construction Machinery Export";

export const defaultDescriptionEn =
  "Agricultural machinery, New Holland tractors, construction equipment and smart farming from Turkey. 30+ years of experience, projects in 24 countries.";

/**
 * Branded 1200×630 share images (public/media/og).
 * WhatsApp and Facebook cache by URL: give a changed image a new file name.
 */
export const ogImages = {
  default: "/media/og/og-home-2026-12.jpg",
  tractors: "/media/og/og-tractors.jpg",
  construction: "/media/og/og-construction-b115d.jpg",
  products: "/media/og/og-products.jpg",
  corporate: "/media/og/og-corporate.jpg",
  precision: "/media/og/og-precision.jpg",
} as const;

export const siteKeywords = [
  "Hectare AŞ",
  "Hectare Agri",
  "tarım makineleri",
  "iş makineleri",
  "New Holland traktör",
  "LEMKEN",
  "FIELDKING",
  "traktör ekipmanları",
  "tarım makineleri ihracat",
  "iş makineleri ihracat",
] as const;

export const siteKeywordsEn = [
  "Hectare AŞ",
  "Hectare Agri",
  "agricultural machinery supplier Turkey",
  "agricultural machinery export",
  "construction equipment export",
  "New Holland tractors",
  "LEMKEN",
  "FIELDKING",
] as const;

type PageMetaInput = {
  /** Language of this page; `path` is always the Turkish path. */
  lang?: Lang;
  title?: string;
  description: string;
  path: string;
  keywords?: readonly string[] | string[];
  /** Site path (without base path) or absolute URL. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

/** Join title parts, dropping optional suffix parts that would push it past ~55 chars. */
export function fitTitle(base: string, ...optional: string[]) {
  let title = base;
  for (const part of optional) {
    if (`${title} ${part}`.length <= 55) title = `${title} ${part}`;
  }
  return title;
}

/** Trim to a search-friendly length at a word boundary. */
export function clampDescription(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–—-]+$/, "")}…`;
}

export function absoluteUrl(path: string, lang: Lang = "tr") {
  path = localizePath(lang, path);
  const normalized = path.startsWith("http") ? path : canonicalPath(path);
  if (normalized.startsWith("http")) return normalized;
  return `${siteOrigin}${normalized.startsWith("/") ? normalized : `/${normalized}`}`;
}

/** hreflang pairs: overseas visitors without a match get the English page. */
export function languageAlternates(path: string) {
  return { tr: absoluteUrl(path), en: absoluteUrl(path, "en"), "x-default": absoluteUrl(path, "en") };
}

/** Absolute URL for a file under /public (no trailing slash). */
export function assetUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteOrigin}${withBase(path)}`;
}

export function pageMetadata({
  lang = "tr",
  title,
  description: pageDescription,
  path,
  keywords = lang === "en" ? siteKeywordsEn : siteKeywords,
  image = ogImages.default,
  imageAlt = lang === "en"
    ? "Hectare AŞ · agricultural and construction machinery supply"
    : "Hectare AŞ · tarım ve iş makineleri tedariki",
  type = "website",
  noIndex = false,
}: PageMetaInput): Metadata {
  const canonical = canonicalPath(localizePath(lang, path));
  const ogTitle = title ? `${title} | Hectare AŞ` : lang === "en" ? defaultTitleEn : defaultTitle;
  const desc = clampDescription(pageDescription);
  const imageUrl = assetUrl(image.replace(/^\/[^/]*\/media\//, "/media/"));
  const isBranded = image.includes("/media/og/");

  return {
    ...(title ? { title } : {}),
    description: desc,
    keywords: [...keywords],
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      type,
      locale: lang === "en" ? "en_US" : "tr_TR",
      alternateLocale: [lang === "en" ? "tr_TR" : "en_US"],
      siteName: company.name,
      title: ogTitle,
      description: desc,
      url: absoluteUrl(path, lang),
      images: [
        {
          url: imageUrl,
          ...(isBranded ? { width: 1200, height: 630 } : {}),
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: desc,
      images: [imageUrl],
    },
    robots: noIndex ? { index: false, follow: true } : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/* ---------- Structured data (JSON-LD) ---------- */

export const organizationId = `${siteOrigin}/#organization`;

export type Crumb = { name: string; path: string };

export function breadcrumbLd(items: Crumb[], lang: Lang = "tr") {
  const all = [{ name: lang === "en" ? "Home" : "Ana Sayfa", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path, lang),
    })),
  };
}

export function productLd({
  name,
  description: desc,
  path,
  image,
  brand,
  sku,
  category,
  model,
  lang = "tr",
}: {
  lang?: Lang;
  name: string;
  description: string;
  path: string;
  image?: string | string[];
  brand: string;
  sku?: string;
  category?: string;
  model?: string;
}) {
  const images = (Array.isArray(image) ? image : image ? [image] : []).map(assetUrl);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(path, lang)}#product`,
    name,
    description: clampDescription(desc, 300),
    url: absoluteUrl(path, lang),
    ...(images.length ? { image: images } : {}),
    brand: { "@type": "Brand", name: brand },
    ...(sku ? { sku } : {}),
    ...(model ? { model } : {}),
    ...(category ? { category } : {}),
    seller: { "@id": organizationId },
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[], lang: Lang = "tr") {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path, lang),
    })),
  };
}

