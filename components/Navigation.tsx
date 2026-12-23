"use client";

import Image from "next/image";
import NextLink from "next/link";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useOtherLanguageHref } from "@/components/Locale";
import { catalogCount, catalogGroups, categoriesIn } from "@/lib/catalog";
import { company, navLinks } from "@/lib/content";
import { categoryName, groupName, navName, tractorName } from "@/lib/i18n";
import {
  tractorFamilyGroups,
  tractorModelCount,
  tractorSeriesCount,
} from "@/lib/newholland";
import { heavyEquipmentCategories } from "@/lib/heavy-equipment";
import { turkishPath, withBase } from "@/lib/paths";

type MegaKind = "urunler" | "traktorler" | "is-makineleri" | null;

export function Navigation() {
  const pathname = turkishPath(usePathname());
  const { lang, t } = useLocale();
  const otherHref = useOtherLanguageHref();
  const otherLang = lang === "tr" ? "en" : "tr";
  const [open, setOpen] = useState(false);
  const [megaKind, setMegaKind] = useState<MegaKind>(null);
  const [activeGroup, setActiveGroup] = useState<string>(catalogGroups[0]);
  const [activeFamily, setActiveFamily] = useState<string | null>(null);
  const [activeMachine, setActiveMachine] = useState<string>(heavyEquipmentCategories[0]?.slug ?? "");
  const machinesMegaId = useId();
  const machineModelCount = heavyEquipmentCategories.reduce((n, c) => n + c.products.length, 0);
  const [mobileCatalog, setMobileCatalog] = useState(false);
  const [mobileTractors, setMobileTractors] = useState(false);
  const [mobileMachines, setMobileMachines] = useState(false);
  const productsMegaId = useId();
  const tractorsMegaId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tractorFamilies = tractorFamilyGroups();

  const current = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined;

  const openMega = (kind: Exclude<MegaKind, null>) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (megaKind !== kind) {
      setActiveGroup(catalogGroups[0]);
      setActiveFamily(tractorFamilies[0]?.family ?? null);
      setActiveMachine(heavyEquipmentCategories[0]?.slug ?? "");
    }
    setMegaKind(kind);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaKind(null), 120);
  };

  useEffect(() => {
    setMegaKind(null);
    setOpen(false);
    setMobileCatalog(false);
    setMobileTractors(false);
    setMobileMachines(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="nav-row">
          <Link className="brand-lockup" href="/" onClick={() => setOpen(false)}>
            <Image src={withBase("/media/hectare-logo.png")} alt="" width={180} height={36} priority />
            <strong className="sr-only">{company.name}</strong>
          </Link>

          <nav className="nav-links" aria-label={t.navLabel}>
            {navLinks.map((link) => {
              if (link.href === "/urunler") {
                const megaOpen = megaKind === "urunler";
                return (
                  <div
                    key={link.href}
                    className={`nav-mega${megaOpen ? " is-open" : ""}`}
                    onMouseEnter={() => openMega("urunler")}
                    onMouseLeave={scheduleCloseMega}
                  >
                    <Link
                      href={link.href}
                      aria-current={current(link.href)}
                      aria-expanded={megaOpen}
                      aria-controls={productsMegaId}
                      onFocus={() => openMega("urunler")}
                    >
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <div
                      id={productsMegaId}
                      className="mega-panel"
                      hidden={!megaOpen}
                      role="region"
                      aria-label={navName(lang, "/urunler", "Ürünler")}
                      onMouseEnter={() => openMega("urunler")}
                      onMouseLeave={scheduleCloseMega}
                    >
                      <div className="mega-inner">
                        <ul className="mega-rail">
                          {catalogGroups.map((group) => (
                            <li key={group}>
                              <button
                                type="button"
                                className={group === activeGroup ? "is-active" : undefined}
                                onMouseEnter={() => setActiveGroup(group)}
                                onFocus={() => setActiveGroup(group)}
                                onClick={() => setActiveGroup(group)}
                              >
                                {groupName(lang, group)}
                                <em>{categoriesIn(group).length}</em>
                              </button>
                            </li>
                          ))}
                        </ul>
                        <ul className="mega-list">
                          {categoriesIn(activeGroup).map((category) => (
                            <li key={category.slug}>
                              <Link
                                href={`/urunler/${category.slug}`}
                                onClick={() => setMegaKind(null)}
                              >
                                {categoryName(lang, category.slug, category.name)}
                                <em>{category.products.length}</em>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mega-foot">
                        <Link href="/urunler" onClick={() => setMegaKind(null)}>
                          {lang === "en" ? "Full Catalogue" : "Tüm Katalog"}
                        </Link>
                        <span>
                          {catalogCount} {lang === "en" ? "products" : "ürün"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (link.href === "/traktorler") {
                const megaOpen = megaKind === "traktorler";
                return (
                  <div
                    key={link.href}
                    className={`nav-mega${megaOpen ? " is-open" : ""}`}
                    onMouseEnter={() => openMega("traktorler")}
                    onMouseLeave={scheduleCloseMega}
                  >
                    <Link
                      href={link.href}
                      aria-current={current(link.href)}
                      aria-expanded={megaOpen}
                      aria-controls={tractorsMegaId}
                      onFocus={() => openMega("traktorler")}
                    >
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <div
                      id={tractorsMegaId}
                      className="mega-panel"
                      hidden={!megaOpen}
                      role="region"
                      aria-label={navName(lang, "/traktorler", "Traktörler")}
                      onMouseEnter={() => openMega("traktorler")}
                      onMouseLeave={scheduleCloseMega}
                    >
                      <div className="mega-inner">
                        <ul className="mega-rail">
                          {tractorFamilies.map(({ family, series }) => (
                            <li key={family}>
                              <button
                                type="button"
                                className={family === activeFamily ? "is-active" : undefined}
                                onMouseEnter={() => setActiveFamily(family)}
                                onFocus={() => setActiveFamily(family)}
                                onClick={() => setActiveFamily(family)}
                              >
                                {family}
                                <em>{series.length}</em>
                              </button>
                            </li>
                          ))}
                        </ul>
                        <ul className="mega-list">
                          {(tractorFamilies.find((f) => f.family === activeFamily) ?? tractorFamilies[0])?.series.map(
                            (item) => (
                              <li key={item.slug}>
                                <Link href={`/traktorler/${item.slug}`} onClick={() => setMegaKind(null)}>
                                  {tractorName(lang, item.name)}
                                  <em>
                                    {item.models.length} {lang === "en" ? "models" : "model"}
                                  </em>
                                </Link>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                      <div className="mega-foot">
                        <Link href="/traktorler" onClick={() => setMegaKind(null)}>
                          {lang === "en" ? "All Tractor Series" : "Tüm Traktör Serileri"}
                        </Link>
                        <span>
                          {tractorSeriesCount} {lang === "en" ? "series" : "seri"} · {tractorModelCount}{" "}
                          {lang === "en" ? "models" : "model"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (link.href === "/is-makineleri") {
                const megaOpen = megaKind === "is-makineleri";
                const activeCategory =
                  heavyEquipmentCategories.find((c) => c.slug === activeMachine) ?? heavyEquipmentCategories[0];
                return (
                  <div
                    key={link.href}
                    className={`nav-mega${megaOpen ? " is-open" : ""}`}
                    onMouseEnter={() => openMega("is-makineleri")}
                    onMouseLeave={scheduleCloseMega}
                  >
                    <Link
                      href={link.href}
                      aria-current={current(link.href)}
                      aria-expanded={megaOpen}
                      aria-controls={machinesMegaId}
                      onFocus={() => openMega("is-makineleri")}
                    >
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <div
                      id={machinesMegaId}
                      className="mega-panel"
                      hidden={!megaOpen}
                      role="region"
                      aria-label={navName(lang, "/is-makineleri", "İş Makineleri")}
                      onMouseEnter={() => openMega("is-makineleri")}
                      onMouseLeave={scheduleCloseMega}
                    >
                      <div className="mega-inner">
                        <ul className="mega-rail">
                          {heavyEquipmentCategories.map((category) => (
                            <li key={category.slug}>
                              <button
                                type="button"
                                className={category.slug === activeCategory?.slug ? "is-active" : undefined}
                                onMouseEnter={() => setActiveMachine(category.slug)}
                                onFocus={() => setActiveMachine(category.slug)}
                                onClick={() => setActiveMachine(category.slug)}
                              >
                                {category.name[lang]}
                                <em>{category.products.length}</em>
                              </button>
                            </li>
                          ))}
                        </ul>
                        <ul className="mega-list">
                          {activeCategory ? (
                            <li>
                              <Link href={`/is-makineleri/${activeCategory.slug}`} onClick={() => setMegaKind(null)}>
                                <strong>
                                  {lang === "en" ? "All " : "Tüm "}
                                  {activeCategory.name[lang]}
                                </strong>
                              </Link>
                            </li>
                          ) : null}
                          {activeCategory?.products.map((model) => (
                            <li key={model.slug}>
                              <Link
                                href={`/is-makineleri/${activeCategory.slug}/${model.slug}`}
                                onClick={() => setMegaKind(null)}
                              >
                                {model.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mega-foot">
                        <Link href="/is-makineleri" onClick={() => setMegaKind(null)}>
                          {lang === "en" ? "All Construction Equipment" : "Tüm İş Makineleri"}
                        </Link>
                        <span>
                          {heavyEquipmentCategories.length} {lang === "en" ? "categories" : "kategori"} ·{" "}
                          {machineModelCount} {lang === "en" ? "models" : "model"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link key={link.href} href={link.href} aria-current={current(link.href)}>
                  {navName(lang, link.href, link.label)}
                </Link>
              );
            })}
            <NextLink
              className="lang-switch"
              href={otherHref}
              hrefLang={otherLang}
              prefetch={false}
              aria-label={lang === "tr" ? "Switch to English" : "Türkçeye geç"}
            >
              {lang === "tr" ? "EN" : "TR"}
            </NextLink>
          </nav>

          <button
            type="button"
            className={`menu-toggle${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={open ? "mobile-drawer is-open" : "mobile-drawer"}
        aria-hidden={!open}
      >
        <nav className="mobile-drawer-nav" aria-label={t.navLabel}>
          {navLinks.map((link) => {
            if (link.href === "/urunler") {
              return (
                <div key={link.href} className={`mobile-catalog${mobileCatalog ? " is-open" : ""}`}>
                  <div className="mobile-catalog-head">
                    <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <button
                      type="button"
                      className="mobile-catalog-toggle"
                      aria-expanded={mobileCatalog}
                      aria-label={lang === "en" ? "Product categories" : "Ürün kategorileri"}
                      onClick={() => setMobileCatalog((value) => !value)}
                    >
                      <span>{mobileCatalog ? "−" : "+"}</span>
                    </button>
                  </div>
                  {mobileCatalog ? (
                    <div className="mobile-catalog-body">
                      {catalogGroups.map((group) => (
                        <section key={group}>
                          <h3>{groupName(lang, group)}</h3>
                          {categoriesIn(group).map((category) => (
                            <Link
                              key={category.slug}
                              href={`/urunler/${category.slug}`}
                              onClick={() => setOpen(false)}
                            >
                              <span>{categoryName(lang, category.slug, category.name)}</span>
                              <em>{category.code}</em>
                            </Link>
                          ))}
                        </section>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            if (link.href === "/traktorler") {
              return (
                <div key={link.href} className={`mobile-catalog${mobileTractors ? " is-open" : ""}`}>
                  <div className="mobile-catalog-head">
                    <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <button
                      type="button"
                      className="mobile-catalog-toggle"
                      aria-expanded={mobileTractors}
                      aria-label={lang === "en" ? "Tractor series" : "Traktör serileri"}
                      onClick={() => setMobileTractors((value) => !value)}
                    >
                      <span>{mobileTractors ? "−" : "+"}</span>
                    </button>
                  </div>
                  {mobileTractors ? (
                    <div className="mobile-catalog-body">
                      {tractorFamilies.map(({ family, series }) => (
                        <section key={family}>
                          <h3>{family}</h3>
                          {series.map((item) => (
                            <div key={item.slug} className="mobile-series">
                              <Link href={`/traktorler/${item.slug}`} onClick={() => setOpen(false)}>
                                <span>{tractorName(lang, item.name)}</span>
                                <em>{item.models.length}</em>
                              </Link>
                              {item.models.length > 1 ? (
                                <ul className="mobile-codes">
                                  {item.models.map((model) => (
                                    <li key={model.slug}>
                                      <Link
                                        href={`/traktorler/${item.slug}/${model.slug}`}
                                        onClick={() => setOpen(false)}
                                      >
                                        {model.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          ))}
                        </section>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            if (link.href === "/is-makineleri") {
              return (
                <div key={link.href} className={`mobile-catalog${mobileMachines ? " is-open" : ""}`}>
                  <div className="mobile-catalog-head">
                    <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
                      {navName(lang, link.href, link.label)}
                    </Link>
                    <button
                      type="button"
                      className="mobile-catalog-toggle"
                      aria-expanded={mobileMachines}
                      aria-label={lang === "en" ? "Construction equipment groups" : "İş makinesi grupları"}
                      onClick={() => setMobileMachines((value) => !value)}
                    >
                      <span>{mobileMachines ? "−" : "+"}</span>
                    </button>
                  </div>
                  {mobileMachines ? (
                    <div className="mobile-catalog-body">
                      <section>
                        <h3>{lang === "en" ? "Product groups" : "Ürün grupları"}</h3>
                        {heavyEquipmentCategories.map((category) => (
                          <div key={category.slug} className="mobile-series">
                            <Link href={`/is-makineleri/${category.slug}`} onClick={() => setOpen(false)}>
                              <span>{category.name[lang]}</span>
                              <em>{category.products.length}</em>
                            </Link>
                            {category.products.length > 0 ? (
                              <ul className="mobile-codes">
                                {category.products.map((model) => (
                                  <li key={model.slug}>
                                    <Link
                                      href={`/is-makineleri/${category.slug}/${model.slug}`}
                                      onClick={() => setOpen(false)}
                                    >
                                      {model.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        ))}
                      </section>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                className="mobile-drawer-link"
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setOpen(false)}
              >
                {navName(lang, link.href, link.label)}
              </Link>
            );
          })}
        </nav>
        <div className="mobile-drawer-foot">
          <NextLink
            className="mobile-lang"
            href={otherHref}
            hrefLang={otherLang}
            prefetch={false}
            aria-label={lang === "tr" ? "Switch to English" : "Türkçeye geç"}
          >
            {lang === "tr" ? (
              <>
                <span className="mobile-lang-flag" aria-hidden="true">
                  🇬🇧
                </span>
                English
              </>
            ) : (
              <>
                <span className="mobile-lang-flag" aria-hidden="true">
                  🇹🇷
                </span>
                Türkçe
              </>
            )}
          </NextLink>
        </div>
      </div>
    </>
  );
}
