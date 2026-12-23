"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { SocialLinks } from "@/components/SocialLinks";
import { useLocale } from "@/components/Locale";
import { company, footerLinks } from "@/lib/content";
import { legalLinks } from "@/lib/legal/pages";
import { navName } from "@/lib/i18n";
import { turkishPath, withBase } from "@/lib/paths";

const footerExtra: Record<string, { tr: string; en: string }> = {
  "/kurumsal#markalar": { tr: "Markalar", en: "Brands" },
  "/kurumsal#ticaret": { tr: "Ticaret ağı", en: "Trade network" },
  "/urunler/akt": { tr: "Akıllı Tarım", en: "Smart Farming" },
};

export function BottomBar() {
  const pathname = turkishPath(usePathname());
  const { lang, t } = useLocale();
  const current = (href: string) => {
    const path = href.split("#")[0];
    return pathname === path ||
      (path !== "/" && pathname.startsWith(`${path}/`))
      ? "page"
      : undefined;
  };
  const blurb =
    lang === "en"
      ? "More than thirty years in agricultural and construction machinery. More than ten years of international trade with Hectare Agri."
      : "Otuz yılı aşkın tarım ve iş makineleri tecrübesi. Hectare Agri ile on yılı aşkın uluslararası ticaret.";

  const labelFor = (href: string, fallback: string) =>
    footerExtra[href]?.[lang] ?? navName(lang, href, fallback);

  const address =
    lang === "en"
      ? `${company.addressLines[0]}, ${company.addressLines[1]}, ${company.locality} / Istanbul`
      : `${company.addressLines[0]}, ${company.addressLines[1]}, ${company.addressLines[2]}`;

  // Home first, then the rest shortest to longest; filled column by column
  // (left column short labels, right column long ones) so both read tidily.
  const pages = footerLinks
    .map((link) => ({ href: link.href, label: labelFor(link.href, link.label) }))
    .sort((a, b) =>
      a.href === "/" ? -1 : b.href === "/" ? 1 : a.label.length - b.label.length,
    );
  const pageRows = Math.ceil(pages.length / 2);

  const year = new Date().getFullYear();
  const tr = lang !== "en";

  return (
    <footer className="ft">
      <div className="wrap ft-grid">
        <div className="ft-brand">
          <Image
            src={withBase("/media/hectare-logo.png")}
            alt={company.name}
            width={220}
            height={42}
          />
          <p>{blurb}</p>
          <SocialLinks className="social-links--ft" />
        </div>

        <div className="ft-col">
          <p className="ft-label">{t.pagesLabel}</p>
          <nav
            aria-label={t.footerLabel}
            className="ft-pages"
            style={{ gridTemplateRows: `repeat(${pageRows}, auto)` }}
          >
            {pages.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="ft-col">
          <p className="ft-label">{t.contactLabel}</p>
          <dl className="ft-contact">
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t.address}</dt>
              <dd>
                <address>{address}</address>
              </dd>
            </div>
          </dl>
        </div>

        <div className="ft-col">
          <p className="ft-label">{t.legalLabel}</p>
          <nav aria-label={t.legalLabel} className="ft-legal">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
              >
                {navName(lang, link.href, link.label)}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="ft-bottom">
        <div className="wrap ft-bottom-row">
          <p>
            © {year} {company.name} ·{" "}
            <span lang="en">Hectare Agri</span>.{" "}
            {tr ? "Tüm hakları saklıdır." : "All rights reserved."}
          </p>
          <a
            href="#"
            className="ft-top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            {tr ? "Başa dön" : "Back to top"} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
