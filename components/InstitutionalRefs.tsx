"use client";

import { BrandLogo } from "@/components/BrandLogo";
import { useLocale } from "@/components/Locale";
import { countryName } from "@/lib/i18n";
import { institutionalRefs } from "@/lib/partners";

export function InstitutionalRefs() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  return (
    <div className="inst-refs">
      <div className="inst-refs-head">
        <p className="corp-eyebrow">{tr ? "Kurumsal Referanslar" : "Institutional References"}</p>
        <h3>{tr ? "Kamu kurumlarıyla yürütülen projeler" : "Projects with public institutions"}</h3>
      </div>
      <ul className="inst-refs-list">
        {institutionalRefs.map((r) => (
          <li key={r.country}>
            <span className="inst-refs-logo">
              <BrandLogo logo={r.logo} alt="" className="inst-refs-img" />
            </span>
            <span className="inst-refs-copy">
              <strong>{r.name[lang]}</strong>
              <span lang={r.official.startsWith("Ministère") ? "fr" : "en"}>{r.official}</span>
              <span className="inst-refs-country">{countryName(lang, r.country)}</span>
              {"website" in r && r.website ? (
                <a href={r.website} target="_blank" rel="noreferrer">
                  {r.website.replace(/^https?:\/\/(www\.)?/, "")} ↗
                </a>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
