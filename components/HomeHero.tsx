"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PartnerLogo } from "@/components/BrandLogo";
import { useLocale } from "@/components/Locale";
import { trade } from "@/lib/content";
import { countryName } from "@/lib/i18n";
import { orderedReferences } from "@/lib/references";
import { withBase } from "@/lib/paths";

type Slide = {
  image: string;
  label: { tr: string; en: string };
  caption: { tr: string; en: string };
  position?: string;
  /** object-position on phones (under 760px), when it should differ from `position`. */
  mobilePosition?: string;
};

// Slide image sources (1920x1080):
// 1 hero-lemken-plough.jpg: user-supplied LEMKEN plough with packer photo (3200x1142).
// 2 hero-combine-flip.jpg: user-supplied New Holland CR combine photo, mirrored.
// 3 hero-tractor-t7-flip.jpg (mirrored): New Holland Agriculture (agriculture.newholland.com, en-us T7 page),
//   Content Hub asset d5a084b1baa54c0f819e7ad8cb59df15.
// 4 construction-b115d.jpg: official New Holland B115 D backhoe loader photo (the customer's best seller),
//   not mirrored: the machine already sits on the right half, clear of the headline.
// 5 hero-precision-cab.jpg: New Holland precision technology page (agriculture.newholland.com),
//   Content Hub asset 9fd5558ca012494eb6719daca6f29afc.
const slides: Slide[] = [
  {
    image: "/media/home/hero-lemken-plough.jpg",
    label: { tr: "Tarım ekipmanları", en: "Farm equipment" },
    caption: { tr: "Toprak işlemeden hasada", en: "Tillage to harvest" },
    position: "32% center",
    mobilePosition: "52% center",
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
    image: "/media/home/construction-b115d.jpg",
    label: { tr: "İş makineleri", en: "Construction equipment" },
    caption: { tr: "B115 D kazıcı yükleyici", en: "B115 D backhoe loader" },
    position: "70% 55%",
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
const references = orderedReferences;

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
            <Image src={withBase(s.image)} alt="" fill priority={i === 0} sizes="100vw" style={{ "--pos": s.position ?? "center", "--pos-m": s.mobilePosition ?? s.position ?? "center" } as CSSProperties} />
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
