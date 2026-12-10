import type { MetadataRoute } from "next";
import { findAgriProduct, productSlug } from "@/lib/agri-products";
import { catalog } from "@/lib/catalog";
import { heavyEquipmentSlugs } from "@/lib/heavy-equipment";
import {
  allConstructionModelParams,
  allTractorModelParams,
  allTractorSeriesParams,
} from "@/lib/newholland";
import { getLegalSlugs } from "@/lib/legal/pages";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/urunler"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/traktorler"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/is-makineleri"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/kurumsal"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/iletisim"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = catalog.map((category) => ({
    url: absoluteUrl(`/urunler/${category.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const agriProductRoutes: MetadataRoute.Sitemap = catalog.flatMap((category) =>
    category.products
      .filter((product) => findAgriProduct(product.code))
      .map((product) => ({
        url: absoluteUrl(`/urunler/${category.slug}/${productSlug(product.code)}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  );

  const heavyRoutes: MetadataRoute.Sitemap = heavyEquipmentSlugs.map((slug) => ({
    url: absoluteUrl(`/is-makineleri/${slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: slug === "ihracat" ? 0.85 : 0.8,
  }));

  const heavyModelRoutes: MetadataRoute.Sitemap = allConstructionModelParams().map(
    ({ slug, model }) => ({
      url: absoluteUrl(`/is-makineleri/${slug}/${model}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const tractorSeriesRoutes: MetadataRoute.Sitemap = allTractorSeriesParams().map(({ seri }) => ({
    url: absoluteUrl(`/traktorler/${seri}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const tractorModelRoutes: MetadataRoute.Sitemap = allTractorModelParams().map(
    ({ seri, model }) => ({
      url: absoluteUrl(`/traktorler/${seri}/${model}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const legalRoutes: MetadataRoute.Sitemap = getLegalSlugs().map((slug) => ({
    url: absoluteUrl(`/yasal/${slug}`),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...agriProductRoutes,
    ...heavyRoutes,
    ...heavyModelRoutes,
    ...tractorSeriesRoutes,
    ...tractorModelRoutes,
    ...legalRoutes,
  ];
}
