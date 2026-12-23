export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string) {
  return `${basePath}${path}`;
}

export function canonicalPath(path: string) {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return withBase(withSlash);
}

/* ---------- Turkish / English addresses ----------
 * Components always write the Turkish path ("/urunler/mib"). Turkish pages live at the
 * root, English ones under /en with English segments ("/en/products/mib").
 */

const enSegments: Record<string, string> = {
  urunler: "products",
  traktorler: "tractors",
  "is-makineleri": "construction-equipment",
  distributorlukler: "distributorships",
  galeri: "gallery",
  kurumsal: "about",
  iletisim: "contact",
  yasal: "legal",
  ihracat: "export",
  "kullanim-kosullari": "terms-of-use",
  "gizlilik-politikasi": "privacy-policy",
  "kisisel-verilerin-korunmasi": "personal-data-protection",
  "cerez-politikasi": "cookie-policy",
};

const trSegments = Object.fromEntries(Object.entries(enSegments).map(([tr, en]) => [en, tr]));

export const toEnSegment = (segment: string) => enSegments[segment] ?? segment;
export const toTrSegment = (segment: string) => trSegments[segment] ?? segment;

/** Turkish site path (may carry ?query or #hash) → path in the given language. */
export function localizePath(lang: "tr" | "en", href: string) {
  if (lang === "tr" || !href.startsWith("/")) return href;
  const [, path, rest] = href.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  const localized = path.split("/").map(toEnSegment).join("/");
  return `/en${localized === "/" ? "" : localized}${rest}`;
}

/** Any site pathname → its Turkish path without trailing slash ("/" for either home page). */
export function turkishPath(pathname: string) {
  const path = pathname.replace(/\/+$/, "");
  if (path !== "/en" && !path.startsWith("/en/")) return path || "/";
  return path.slice(3).split("/").map(toTrSegment).join("/") || "/";
}
