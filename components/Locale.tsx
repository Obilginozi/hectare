"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { messages, type Lang } from "@/lib/i18n";
import { localizePath, turkishPath } from "@/lib/paths";

type LocaleValue = {
  lang: Lang;
  t: (typeof messages)[Lang];
};

const LocaleContext = createContext<LocaleValue | null>(null);

/** The language comes from the address: Turkish at the root, English under /en. */
export function LocaleProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LocaleContext.Provider value={{ lang, t: messages[lang] }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used within LocaleProvider");
  return value;
}

/** Address of the current page in the other language. */
export function useOtherLanguageHref() {
  const { lang } = useLocale();
  return localizePath(lang === "tr" ? "en" : "tr", turkishPath(usePathname()));
}

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a className="skip-link" href="#icerik">
      {t.skip}
    </a>
  );
}
