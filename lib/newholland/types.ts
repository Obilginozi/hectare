export type Localized = { tr: string; en: string };

export type Market = "eu" | "tr";

export type SpecRow = {
  label: Localized;
  value: string | Localized;
};

export type SpecSection = {
  title: Localized;
  rows: SpecRow[];
};

export type FeatureBlock = {
  title: Localized;
  body: Localized;
};

export type NhProduct = {
  slug: string;
  brand: "New Holland";
  name: string;
  title: Localized;
  summary: Localized;
  markets: Market[];
  highlights?: Localized[];
  images: string[];
  specs: SpecSection[];
  features?: FeatureBlock[];
  sourceUrls: { eu?: string; tr?: string };
};

export type NhConstructionCategory = {
  slug: string;
  name: Localized;
  card: Localized;
  tagline: Localized;
  intro: { tr: string[]; en: string[] };
  applications: Localized[];
  image: string;
  products: NhProduct[];
};

export type NhTractorSeries = {
  slug: string;
  name: string;
  title: Localized;
  summary: Localized;
  tagline?: Localized;
  markets: Market[];
  image?: string;
  features?: FeatureBlock[];
  models: NhProduct[];
  sourceUrls: { eu?: string; tr?: string };
};

export function slugifyModel(name: string): string {
  return name
    .replace(/[™®]/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function marketLabel(lang: "tr" | "en", markets: Market[]): string {
  const hasEu = markets.includes("eu");
  const hasTr = markets.includes("tr");
  if (hasEu && hasTr) return lang === "en" ? "Europe & Türkiye" : "Avrupa & Türkiye";
  if (hasTr) return lang === "en" ? "Türkiye" : "Türkiye";
  return lang === "en" ? "Europe" : "Avrupa";
}
