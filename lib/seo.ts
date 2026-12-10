import type { Metadata } from "next";
import { company, description } from "@/lib/content";
import { canonicalPath, withBase } from "@/lib/paths";

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.hectare.com.tr";

export const defaultTitle = "Hectare AŞ | Tarım Makineleri ve İş Makineleri";

export const defaultDescription = description;

export const ogImagePath = withBase("/media/unver-hero-poster.jpg");

export const siteKeywords = [
  "Hectare AŞ",
  "tarım makineleri",
  "iş makineleri",
  "New Holland",
  "New Holland traktör",
  "LEMKEN",
  "FIELDKING",
  "traktör ekipmanları",
  "compact wheel loaders",
  "backhoe loaders",
  "tarım makineleri Türkiye",
  "iş makineleri ihracat",
  "Beşiktaş",
] as const;

type PageMetaInput = {
  title?: string;
  description: string;
  path: string;
  keywords?: readonly string[] | string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("http") ? path : canonicalPath(path);
  if (normalized.startsWith("http")) return normalized;
  return `${siteOrigin}${normalized.startsWith("/") ? normalized : `/${normalized}`}`;
}

export function pageMetadata({
  title,
  description: pageDescription,
  path,
  keywords = siteKeywords,
  image = ogImagePath,
  imageAlt = "Hectare AŞ tarım ve iş makineleri",
  type = "website",
  noIndex = false,
}: PageMetaInput): Metadata {
  const canonical = canonicalPath(path);
  const ogTitle = title ? `${title} | Hectare AŞ` : defaultTitle;

  return {
    ...(title ? { title } : {}),
    description: pageDescription,
    keywords: [...keywords],
    alternates: { canonical },
    openGraph: {
      type,
      locale: "tr_TR",
      siteName: company.name,
      title: ogTitle,
      description: pageDescription,
      url: absoluteUrl(path),
      images: [
        {
          url: image,
          width: 1920,
          height: 1080,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: pageDescription,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}
