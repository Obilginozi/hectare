export function datasheetPath(code: string, lang: "tr" | "en") {
  return `/media/datasheets/${code}-${lang.toUpperCase()}.pdf`;
}
