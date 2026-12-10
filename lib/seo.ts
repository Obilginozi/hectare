import type { Metadata } from "next";
import { company, trade } from "@/lib/content";
import { canonicalPath, withBase } from "@/lib/paths";

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.hectare.com.tr";

/** ≤ 60 chars: shown as the browser / search result title on the home page. */
export const defaultTitle = "Hectare AŞ | Tarım Makineleri, Traktör ve İş Makineleri";

/** ≤ 160 chars: default meta description. */
export const defaultDescription =
  "Hectare AŞ: tarım makineleri, New Holland traktörler, iş makineleri ve hassas tarımda 30 yılı aşkın tecrübe. 24 ülkede tedarik ve ihracat.";

/** Branded 1200×630 share images (public/media/og). */
export const ogImages = {
  default: "/media/og/og-default.jpg",
  tractors: "/media/og/og-tractors.jpg",
  construction: "/media/og/og-construction.jpg",
  products: "/media/og/og-products.jpg",
  corporate: "/media/og/og-corporate.jpg",
  precision: "/media/og/og-precision.jpg",
} as const;

export const ogImagePath = withBase(ogImages.default);

export const siteKeywords = [
  "Hectare AŞ",
  "Hectare Foreign Trade",
  "tarım makineleri",
  "iş makineleri",
  "New Holland traktör",
  "LEMKEN",
  "FIELDKING",
  "traktör ekipmanları",
  "tarım makineleri ihracat",
  "iş makineleri ihracat",
] as const;

type PageMetaInput = {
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

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("http") ? path : canonicalPath(path);
  if (normalized.startsWith("http")) return normalized;
  return `${siteOrigin}${normalized.startsWith("/") ? normalized : `/${normalized}`}`;
}

/** Absolute URL for a file under /public (no trailing slash). */
export function assetUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteOrigin}${withBase(path)}`;
}

export function pageMetadata({
  title,
  description: pageDescription,
  path,
  keywords = siteKeywords,
  image = ogImages.default,
  imageAlt = "Hectare AŞ · tarım ve iş makineleri tedariki",
  type = "website",
  noIndex = false,
}: PageMetaInput): Metadata {
  const canonical = canonicalPath(path);
  const ogTitle = title ? `${title} | Hectare AŞ` : defaultTitle;
  const desc = clampDescription(pageDescription);
  const imageUrl = assetUrl(image.replace(/^\/[^/]*\/media\//, "/media/"));
  const isBranded = image.includes("/media/og/");

  return {
    ...(title ? { title } : {}),
    description: desc,
    keywords: [...keywords],
    alternates: { canonical },
    openGraph: {
      type,
      locale: "tr_TR",
      alternateLocale: ["en_US"],
      siteName: company.name,
      title: ogTitle,
      description: desc,
      url: absoluteUrl(path),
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
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

/* ---------- Structured data (JSON-LD) ---------- */

export const organizationId = `${siteOrigin}/#organization`;

export type Crumb = { name: string; path: string };

export function breadcrumbLd(items: Crumb[]) {
  const all = [{ name: "Ana Sayfa", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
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
}: {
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
    "@id": `${absoluteUrl(path)}#product`,
    name,
    description: clampDescription(desc, 300),
    url: absoluteUrl(path),
    ...(images.length ? { image: images } : {}),
    brand: { "@type": "Brand", name: brand },
    ...(sku ? { sku } : {}),
    ...(model ? { model } : {}),
    ...(category ? { category } : {}),
    seller: { "@id": organizationId },
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/** Countries in the trade network (for Organization.areaServed). */
export const tradeCountryCount = trade.length;
