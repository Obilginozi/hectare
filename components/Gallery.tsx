"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useState } from "react";
import { CorpCta } from "@/components/CorpCta";
import { GalleryLightbox, type LightboxItem } from "@/components/GalleryLightbox";
import { PageHeader } from "@/components/PageHeader";
import { useLocale } from "@/components/Locale";
import { gallery, type GalleryCategory } from "@/lib/gallery";
import { withBase } from "@/lib/paths";

// Five tiles read better as 3 + 2 than as 4 + 1.
const gridCols = (n: number) => (n % 3 === 0 || n === 5 ? 3 : Math.min(n, 4));

/** Tiles of a section in display order: the clip, if any, comes first. */
const tiles = (c: GalleryCategory): LightboxItem[] => (c.video ? [c.video, ...c.photos] : c.photos);

export function Gallery() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const [open, setOpen] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const enlarge = tr ? "Büyüt" : "Enlarge";
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "Galeri" : "Gallery" }]}
        eyebrow="Hectare Agri"
        eyebrowLang="en"
        title={tr ? "Galeri" : "Gallery"}
        lede={
          tr
            ? "Teslimatlarımız, tedarik ve ihracat hizmetlerimiz, yedek parça desteğimiz ve kurumsal projelerimizden kareler."
            : "Our deliveries, sourcing and export services, spare parts support and corporate projects in pictures."
        }
      />
      <nav className="gal-nav" aria-label={tr ? "Galeri bölümleri" : "Gallery sections"}>
        <div className="wrap">
          <ul>
            {gallery.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {c.title[lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {gallery.map((c, i) => (
        <section key={c.id} id={c.id} className={`section gal-section${i % 2 ? " section-muted" : ""}`}>
          <div className="wrap">
            <div className="gal-head">
              <p className="gal-num">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h2>{c.title[lang]}</h2>
                <p>{c.text[lang]}</p>
                {c.points ? (
                  <ul className="gal-points">
                    {c.points.map((p) => (
                      <li key={p.en}>{p[lang]}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
            <ul className={`gal-grid gal-grid--${gridCols(c.photos.length + (c.video ? 1 : 0))}`}>
              {c.video ? (
                <li key={c.video.src}>
                  <button
                    type="button"
                    className="gal-open"
                    aria-label={`${enlarge}: ${c.video.alt[lang]}`}
                    onClick={() => setOpen({ items: tiles(c), index: 0 })}
                  >
                    <video
                      src={withBase(c.video.src)}
                      poster={withBase(c.video.poster)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  </button>
                </li>
              ) : null}
              {c.photos.map((p, n) => (
                <li key={p.src}>
                  <button
                    type="button"
                    className="gal-open"
                    aria-label={`${enlarge}: ${p.alt[lang]}`}
                    onClick={() => setOpen({ items: tiles(c), index: n + (c.video ? 1 : 0) })}
                  >
                    <Image src={withBase(p.src)} alt={p.alt[lang]} fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectPosition: p.position ?? "center" }} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      {open ? (
        <GalleryLightbox
          items={open.items}
          index={open.index}
          onIndex={(index) => setOpen({ items: open.items, index })}
          onClose={() => setOpen(null)}
        />
      ) : null}
      <CorpCta
        title={{ tr: "Projeniz için teklif alın", en: "Get a quote for your project" }}
        text={{
          tr: "Tek makineden komple filo çözümlerine kadar tedarik, ihracat ve lojistik ihtiyaçlarınız için bize ulaşın.",
          en: "From a single machine to complete fleet solutions, contact us about your sourcing, export and logistics needs.",
        }}
      />
    </>
  );
}

/** Home teaser: one tile per category, each linking to its section on /galeri. */
export function GalleryTeaser() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  return (
    <section className="section home-gallery" aria-labelledby="home-gallery-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="home-gallery-title">{tr ? "Galeri" : "Gallery"}</h2>
          <p>
            {tr
              ? "Teslimatlarımız, projeler, tedarik ve ihracat hizmetleri, yedek parça desteği, kurumsal projeler ve lojistik."
              : "Our deliveries, projects, sourcing and export services, spare parts support, corporate projects and logistics."}
          </p>
        </div>
        <ul className="gal-teaser">
          {gallery.map((c, i) => (
            <li key={c.id}>
              <Link href={`/galeri#${c.id}`}>
                <span className="gal-teaser-media">
                  <Image src={withBase(c.photos[0].src)} alt="" fill sizes="(max-width: 800px) 50vw, 20vw" />
                </span>
                <span className="gal-teaser-num">{String(i + 1).padStart(2, "0")}</span>
                <strong>{c.title[lang]}</strong>
              </Link>
            </li>
          ))}
        </ul>
        <div className="action-row">
          <Link className="btn btn-dark" href="/galeri">
            {tr ? "Galeriyi görüntüle" : "View the gallery"}
          </Link>
        </div>
      </div>
    </section>
  );
}
