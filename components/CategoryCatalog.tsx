"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { CorpCta } from "@/components/CorpCta";
import { PageHeader } from "@/components/PageHeader";
import { PrecisionTechnology } from "@/components/PrecisionTechnology";
import { useLocale } from "@/components/Locale";
import { catalogGroups, categoriesIn, type CatalogCategory } from "@/lib/catalog";
import { categoryInfo } from "@/lib/category-info";
import { datasheetPath } from "@/lib/datasheets";
import { categoryName, groupName } from "@/lib/i18n";
import { productPhoto } from "@/lib/product-photos";
import { withBase } from "@/lib/paths";

export type CategoryItem = {
  code: string;
  name: { tr: string; en: string };
  summary?: { tr: string; en: string };
  variants: number;
  hasSheet: boolean;
};

export function CategoryCatalog({ category, items }: { category: CatalogCategory; items: CategoryItem[] }) {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const isSmart = category.slug === "akt";
  const title = categoryName(lang, category.slug, category.name);
  const info = categoryInfo[category.slug];

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: tr ? "Ana Sayfa" : "Home" },
          { href: "/urunler", label: tr ? "Ürünler" : "Products" },
          { label: title },
        ]}
        eyebrow={groupName(lang, category.group)}
        title={title}
        lede={info?.[lang]}
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Ürün" : "Products"}</dt>
              <dd>{items.length}</dd>
            </div>
          </dl>
        }
      />

      {isSmart ? <PrecisionTechnology /> : null}

      <section className="corp-section" id="modeller">
        <div className="wrap corp-layout">
          <aside className="corp-aside" aria-label={tr ? "Kategoriler" : "Categories"}>
            {catalogGroups.map((group) => (
              <div key={group} className="corp-aside-block">
                <p className="corp-aside-title">{groupName(lang, group)}</p>
                <ul className="corp-aside-nav">
                  {categoriesIn(group).map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/urunler/${item.slug}`}
                        aria-current={item.slug === category.slug ? "page" : undefined}
                      >
                        {categoryName(lang, item.slug, item.name)}
                        <em>{item.products.length}</em>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <div className="corp-main">
            <div className="corp-group-head">
              <h2>{isSmart ? (tr ? "Otomatik dümenleme sistemleri" : "Auto-steering systems") : tr ? "Ürünler" : "Products"}</h2>
              <p>
                {items.length} {tr ? "ürün" : items.length === 1 ? "product" : "products"}
              </p>
            </div>
            <ul className="corp-grid">
              {items.map((product, index) => {
                const photo = productPhoto(product.code);
                const href = `/urunler/${category.slug}/${product.code.toLowerCase()}`;
                return (
                  <li key={product.code}>
                    <article className="corp-card">
                      <Link className="corp-card-media" href={href} tabIndex={-1} aria-hidden="true">
                        {photo ? (
                          <Image
                            src={withBase(photo)}
                            alt=""
                            fill
                            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 300px"
                            priority={index < 3}
                          />
                        ) : null}
                      </Link>
                      <div className="corp-card-body">
                        <span className="corp-card-code">{product.code}</span>
                        <h3 className="corp-card-title">
                          <Link href={href}>{product.name[lang]}</Link>
                        </h3>
                        {product.summary ? <p className="corp-card-text">{product.summary[lang]}</p> : null}
                        <div className="corp-card-foot">
                          <span>
                            {product.variants > 1
                              ? tr
                                ? `${product.variants} versiyon`
                                : `${product.variants} versions`
                              : tr
                                ? "Tek versiyon"
                                : "Single version"}
                          </span>
                          {product.hasSheet ? (
                            <a
                              className="corp-card-pdf"
                              href={withBase(datasheetPath(product.code, lang))}
                              download
                            >
                              PDF
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CorpCta />
    </>
  );
}
