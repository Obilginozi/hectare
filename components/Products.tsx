"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { CorpCta } from "@/components/CorpCta";
import { PageHeader } from "@/components/PageHeader";
import { ProductionBand } from "@/components/ProductionBand";
import { useLocale } from "@/components/Locale";
import { catalog, catalogCount, catalogGroups, categoriesIn, type CatalogCategory } from "@/lib/catalog";
import { categoryInfo } from "@/lib/category-info";
import { categoryName, groupName } from "@/lib/i18n";
import { productPhoto } from "@/lib/product-photos";
import { withBase } from "@/lib/paths";

function categoryThumb(category: CatalogCategory) {
  return category.products.map((item) => productPhoto(item.code)).find(Boolean);
}

export function groupId(group: string) {
  return `grup-${group
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export function Products() {
  const { lang } = useLocale();
  const tr = lang === "tr";

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "Ürünler" : "Products" }]}
        title={tr ? "Tarım Makineleri" : "Agricultural Machinery"}
        lede={
          tr
            ? "Ekimden hasada, toprak işlemeden traktör ekipmanlarına kadar Hectare ürün kataloğu. Her ürün için teknik veriler ve indirilebilir teknik föy sunuyoruz."
            : "The Hectare catalogue, from seeding and tillage to harvest and tractor equipment. Every product comes with technical data and a downloadable data sheet."
        }
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Kategori" : "Categories"}</dt>
              <dd>{catalog.length}</dd>
            </div>
            <div>
              <dt>{tr ? "Ürün" : "Products"}</dt>
              <dd>{catalogCount}</dd>
            </div>
          </dl>
        }
      />

      <section className="corp-section" id="katalog">
        <div className="wrap corp-layout">
          <aside className="corp-aside" aria-label={tr ? "Ürün grupları" : "Product groups"}>
            <p className="corp-aside-title">{tr ? "Ürün grupları" : "Product groups"}</p>
            <ul className="corp-aside-nav">
              {catalogGroups.map((group) => (
                <li key={group}>
                  <a href={`#${groupId(group)}`}>
                    {groupName(lang, group)}
                    <em>{categoriesIn(group).length}</em>
                  </a>
                </li>
              ))}
            </ul>
            <div className="corp-aside-card">
              <p>
                {tr
                  ? "Doğru ekipmanı seçmek için uzman ekibimizden destek alın."
                  : "Our specialists can help you choose the right equipment."}
              </p>
              <Link className="corp-link" href="/iletisim">
                {tr ? "İletişime geçin" : "Contact us"}
              </Link>
            </div>
          </aside>

          <div className="corp-main">
            {catalogGroups.map((group) => {
              const categories = categoriesIn(group);
              const total = categories.reduce((sum, category) => sum + category.products.length, 0);
              return (
                <section key={group} id={groupId(group)} className="corp-group">
                  <div className="corp-group-head">
                    <h2>{groupName(lang, group)}</h2>
                    <p>
                      {categories.length}{" "}
                      {tr ? "kategori" : categories.length === 1 ? "category" : "categories"} · {total}{" "}
                      {tr ? "ürün" : "products"}
                    </p>
                  </div>
                  <ul className="corp-grid">
                    {categories.map((category) => {
                      const photo = categoryThumb(category);
                      const info = categoryInfo[category.slug];
                      return (
                        <li key={category.slug}>
                          <Link className="corp-card" href={`/urunler/${category.slug}`}>
                            <span className="corp-card-media">
                              {photo ? (
                                <Image
                                  src={withBase(photo)}
                                  alt=""
                                  fill
                                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 300px"
                                />
                              ) : null}
                            </span>
                            <span className="corp-card-body">
                              <span className="corp-card-title">
                                {categoryName(lang, category.slug, category.name)}
                              </span>
                              {info ? <span className="corp-card-text">{info[lang]}</span> : null}
                              <span className="corp-card-foot">
                                <span>
                                  {category.products.length}{" "}
                                  {tr ? "ürün" : category.products.length === 1 ? "product" : "products"}
                                </span>
                                <span className="corp-arrow" aria-hidden="true">
                                  →
                                </span>
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <ProductionBand muted />
      <CorpCta />
    </>
  );
}
