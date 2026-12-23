"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { CorpCta } from "@/components/CorpCta";
import { PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/components/Locale";
import {
  findHeavyEquipmentCategory,
  heavyEquipmentCategories,
  heavyEquipmentExport,
} from "@/lib/heavy-equipment";
import { withBase } from "@/lib/paths";

export function HeavyEquipmentCategory({ slug }: { slug: string }) {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const item = findHeavyEquipmentCategory(slug);

  if (!item) return null;

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: tr ? "Ana Sayfa" : "Home" },
          { href: "/is-makineleri", label: tr ? "İş Makineleri" : "Construction Equipment" },
          { label: item.name[lang] },
        ]}
        eyebrow="New Holland"
        title={item.name[lang]}
        lede={item.tagline[lang]}
        meta={
          <dl className="corp-stats">
            <div>
              <dt>{tr ? "Model" : "Models"}</dt>
              <dd>{item.products.length}</dd>
            </div>
          </dl>
        }
      />

      <section className="corp-section">
        <div className="wrap corp-layout">
          <aside className="corp-aside" aria-label={tr ? "Kategoriler" : "Categories"}>
            <div className="corp-aside-block">
              <p className="corp-aside-title">{tr ? "İş makineleri" : "Construction equipment"}</p>
              <ul className="corp-aside-nav">
                {heavyEquipmentCategories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/is-makineleri/${category.slug}`}
                      aria-current={category.slug === item.slug ? "page" : undefined}
                    >
                      {category.name[lang]}
                      <em>{category.products.length}</em>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={`/is-makineleri/${heavyEquipmentExport.slug}`}>
                    {tr ? "İhracat ve sevkiyat" : "Export and shipping"}
                  </Link>
                </li>
              </ul>
            </div>
          </aside>

          <div className="corp-main">
            <div className="corp-overview">
              <div className="corp-overview-media">
                <Image src={withBase(item.image)} alt="" fill sizes="(max-width: 900px) 100vw, 520px" />
              </div>
              <div className="corp-prose">
                {item.intro[lang].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <h2 className="corp-mini-title">{tr ? "Kullanım alanları" : "Applications"}</h2>
                <ul className="corp-list corp-list--check">
                  {item.applications.map((app) => (
                    <li key={app.en}>{app[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="corp-group-head">
                <h2>{tr ? "Modeller" : "Models"}</h2>
                <p>
                  {item.products.length} {tr ? "model" : "models"}
                </p>
              </div>
              <ul className="corp-grid">
                {item.products.map((product) => (
                  <li key={product.slug}>
                    <Link href={`/is-makineleri/${item.slug}/${product.slug}`} className="corp-card">
                      <span className="corp-card-media">
                        <Image
                          src={withBase(product.images[0] ?? item.image)}
                          alt=""
                          fill
                          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 300px"
                        />
                      </span>
                      <span className="corp-card-body">
                        <span className="corp-card-title">{product.name}</span>
                        <span className="corp-card-text">{product.summary[lang]}</span>
                        <span className="corp-card-foot">
                          <span>New Holland</span>
                          <span className="corp-arrow" aria-hidden="true">
                            →
                          </span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CorpCta />
    </>
  );
}
