import type { MetadataRoute } from "next";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog } from "@/lib/catalog";
import { heavyEquipmentSlugs } from "@/lib/heavy-equipment";
import {
  allConstructionModelParams,
  allTractorModelParams,
  allTractorSeriesParams,
  findTractorSeries,
} from "@/lib/newholland";
import { getLegalSlugs } from "@/lib/legal/pages";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: "/", lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: "/urunler", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: "/traktorler", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: "/is-makineleri", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: "/distributorlukler", lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: "/galeri", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "/kurumsal", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "/iletisim", lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = catalog.map((category) => ({
    url: `/urunler/${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const agriProductRoutes: MetadataRoute.Sitemap = catalog.flatMap((category) =>
    category.products
      .filter((product) => findAgriProduct(product.code))
      .map((product) => ({
        url: `/urunler/${category.slug}/${productSlug(product.code)}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  );

  const heavyRoutes: MetadataRoute.Sitemap = heavyEquipmentSlugs.map((slug) => ({
    url: `/is-makineleri/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: slug === "ihracat" ? 0.85 : 0.8,
  }));

  const heavyModelRoutes: MetadataRoute.Sitemap = allConstructionModelParams().map(
    ({ slug, model }) => ({
      url: `/is-makineleri/${slug}/${model}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const tractorSeriesRoutes: MetadataRoute.Sitemap = allTractorSeriesParams().map(({ seri }) => ({
    url: `/traktorler/${seri}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const tractorModelRoutes: MetadataRoute.Sitemap = allTractorModelParams()
    .filter(({ seri }) => (findTractorSeries(seri)?.models.length ?? 0) > 1)
    .map(({ seri, model }) => ({
      url: `/traktorler/${seri}/${model}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const legalRoutes: MetadataRoute.Sitemap = getLegalSlugs().map((slug) => ({
    url: `/yasal/${slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  // Every page exists in Turkish and, under /en, in English.
  return [
    ...staticRoutes,
    ...productRoutes,
    ...agriProductRoutes,
    ...heavyRoutes,
    ...heavyModelRoutes,
    ...tractorSeriesRoutes,
    ...tractorModelRoutes,
    ...legalRoutes,
  ].flatMap((route) =>
    (["tr", "en"] as const).map((lang) => ({
      ...route,
      url: absoluteUrl(route.url, lang),
      alternates: { languages: languageAlternates(route.url) },
    })),
  );
}
