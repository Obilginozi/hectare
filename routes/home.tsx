import { Home } from "@/components/Home";
import type { Lang } from "@/lib/i18n";
import { defaultDescription, defaultDescriptionEn, pageMetadata, siteKeywords } from "@/lib/seo";

export function homeMetadata(lang: Lang) {
  return pageMetadata({
    lang,
    description: lang === "en" ? defaultDescriptionEn : defaultDescription,
    path: "/",
    ...(lang === "tr"
      ? {
          keywords: [
            ...siteKeywords,
            "tarım makineleri satışı",
            "New Holland bayi",
            "LEMKEN Türkiye",
            "FIELDKING Türkiye",
            "hassas tarım",
          ],
        }
      : {}),
  });
}

export function HomeRoute() {
  return <Home />;
}
