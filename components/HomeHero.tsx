"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PartnerLogo } from "@/components/BrandLogo";
import { useLocale } from "@/components/Locale";
import { trade } from "@/lib/content";
import { countryName } from "@/lib/i18n";
import { partnerOf } from "@/lib/partners";
import { withBase } from "@/lib/paths";

type Slide = {
  image: string;
  label: { tr: string; en: string };
  caption: { tr: string; en: string };
  position?: string;
};

// Slide image sources (1920x1080):
// 2 hero-combine-flip.jpg: user-supplied New Holland CR combine photo, mirrored.
// 3 hero-tractor-t7-flip.jpg (mirrored): New Holland Agriculture (agriculture.newholland.com, en-us T7 page),
//   Content Hub asset d5a084b1baa54c0f819e7ad8cb59df15.
// 4 hero-construction-w170d.jpg: New Holland W170D Forage Power wheel loader (agriculture.newholland.com
//   /en-gb/europe/products/construction/wheel-loaders-w170d-forage-power), Content Hub asset
//   ba3194bc45874dab94ac18d9d3da0447.
// 5 hero-precision-cab.jpg: New Holland precision technology page (agriculture.newholland.com),
//   Content Hub asset 9fd5558ca012494eb6719daca6f29afc.
const slides: Slide[] = [
  {
    image: "/media/home/harvest-hero.jpg",
    label: { tr: "Tarım ekipmanları", en: "Farm equipment" },
    caption: { tr: "Toprak işlemeden hasada", en: "Tillage to harvest" },
    position: "64% center",
  },
  {
    image: "/media/home/hero-combine-flip.jpg",
    label: { tr: "Dünya çapında projeler", en: "Projects worldwide" },
    caption: { tr: "Dört kıtada teslim", en: "Delivered on 4 continents" },
  },
  {
    image: "/media/home/hero-tractor-t7-flip.jpg",
    label: { tr: "New Holland traktörler", en: "New Holland tractors" },
    caption: { tr: "Bahçeden tarlaya", en: "Orchard to field" },
    position: "center 40%",
  },
  {
    image: "/media/home/hero-construction-w170d.jpg",
    label: { tr: "İş makineleri", en: "Construction equipment" },
    caption: { tr: "Yükleyici ve ekskavatör", en: "Loaders and excavators" },
    position: "center 45%",
  },
  {
    image: "/media/home/hero-precision-cab.jpg",
    label: { tr: "Akıllı tarım", en: "Smart farming" },
    caption: { tr: "Dümenleme ve veri", en: "Guidance and data" },
    position: "center 45%",
  },
];

const DURATION = 6500;
const partnerCount = trade.reduce((sum, item) => sum + item.works.length, 0);
const references = trade.flatMap((item) =>
  item.works.map((name) => ({ key: `${item.country}-${name}`, name: partnerOf(name).display ?? name, info: partnerOf(name), country: item.country })),
);

export function HomeHero() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((i: number) => {
    setActive((i + slides.length) % slides.length);
    setCycle((c) => c + 1);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setTimeout(() => go(active + 1), DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, paused, cycle, go]);

  return (
    <section
      className={`home-hero${paused ? " is-paused" : ""}`}
      aria-roledescription="carousel"
      aria-label={tr ? "Hectare faaliyet alanları" : "Hectare business lines"}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => {
        setPaused(false);
        setCycle((c) => c + 1);
      }}
    >
      <div className="home-hero-media" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={s.image} className={`home-hero-slide${i === active ? " is-active" : ""}`}>
            <Image src={withBase(s.image)} alt="" fill priority={i === 0} sizes="100vw" style={s.position ? { objectPosition: s.position } : undefined} />
          </div>
        ))}
      </div>

      <div className="wrap home-hero-inner">
        <div className="home-hero-copy">
          <h1>
            {tr ? (
              <>
                Dünyanın
                <br />
                dört bir yanında
                <br />
                başarıyla
                <br />
                tamamlanan projeler.
              </>
            ) : (
              <>
                Projects
                <br />
                all over the world,
                <br />
                every one
                <br />
                delivered.
              </>
            )}
          </h1>
          <a className="home-hero-proof" href="#projeler">
            <span>{tr ? "4 kıta" : "4 continents"}</span>
            <span>{tr ? `${trade.length} ülke` : `${trade.length} countries`}</span>
            <span>{tr ? `${partnerCount}+ iş ortağı` : `${partnerCount}+ partners`}</span>
            <strong>{tr ? "Projelerimizi görün" : "See our projects"}</strong>
          </a>
        </div>
      </div>

      <div className="home-hero-tabs">
        <ol className="wrap" role="tablist">
          {slides.map((s, i) => (
            <li key={s.image}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? "is-active" : undefined}
                onClick={() => go(i)}
              >
                <span className="home-hero-tab-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="home-hero-tab-text">
                  <strong>{s.label[lang]}</strong>
                  <span>{s.caption[lang]}</span>
                </span>
                <span className="home-hero-tab-bar" aria-hidden="true">
                  <span key={i === active ? `a${cycle}` : "idle"} />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="home-hero-refs" aria-label={tr ? "Referanslarımız" : "Our references"}>
        <div className="wrap home-hero-refs-row">
          <a className="home-hero-refs-label" href="#projeler">
            {tr ? "Referanslar" : "References"}
          </a>
          <div className="home-hero-refs-track">
            <ul>
              {[...references, ...references].map((r, i) => (
                <li key={`${r.key}-${i}`} aria-hidden={i >= references.length ? true : undefined}>
                  {r.info.logo ? <PartnerLogo info={r.info} alt={r.name} onDark className="home-hero-refs-logo" /> : <strong>{r.name}</strong>}
                  <span>{countryName(lang, r.country)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
