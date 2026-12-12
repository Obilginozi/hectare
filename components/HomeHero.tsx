"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/Locale";
import { trade } from "@/lib/content";
import { withBase } from "@/lib/paths";

type Slide = {
  image: string;
  label: { tr: string; en: string };
  caption: { tr: string; en: string };
  position?: string;
};

const slides: Slide[] = [
  {
    image: "/media/home/harvest-hero.jpg",
    label: { tr: "Tarım ekipmanları", en: "Farm equipment" },
    caption: { tr: "Toprak işlemeden hasada", en: "From tillage to harvest" },
    position: "64% center",
  },
  {
    image: "/media/video1-poster.jpg",
    label: { tr: "Uluslararası ticaret", en: "International trade" },
    caption: { tr: "Dört kıtada tedarik ve ihracat", en: "Supply and export on four continents" },
  },
  {
    image: "/media/newholland/tractors/tractors-hero.jpg",
    label: { tr: "New Holland traktörler", en: "New Holland tractors" },
    caption: { tr: "Bahçe traktörlerinden 440 hp'ye", en: "From orchard tractors to 440 hp" },
  },
  {
    image: "/media/newholland/construction/construction-hero.jpg",
    label: { tr: "İş makineleri", en: "Construction equipment" },
    caption: { tr: "Yükleyiciler ve ekskavatörler", en: "Loaders and excavators" },
  },
  {
    image: "/media/precision/hero.jpg",
    label: { tr: "Akıllı tarım", en: "Smart farming" },
    caption: { tr: "Otomatik dümenleme ve veri", en: "Auto-guidance and farm data" },
  },
];

const DURATION = 6500;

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
          <p className="home-hero-eyebrow" lang="en">
            Hectare AŞ <span aria-hidden="true">·</span> Hectare Foreign Trade
          </p>
          <h1>
            {tr ? (
              <>
                Dünyanın dört bir yanında
                <br />
                başarıyla tamamlanan projeler.
              </>
            ) : (
              <>
                Projects all over the world,
                <br />
                every one delivered.
              </>
            )}
          </h1>
          <p className="home-hero-lede">
            {tr
              ? `Dört kıtada, ${trade.length} ülkede tarım holdingleri, agroparklar ve kiralama şirketleriyle yürüttüğümüz projelerin tamamını başarıyla teslim ettik. Otuz yılı aşkın tecrübeyle tarım makineleri, traktör ve iş makinesi tedarik ediyoruz.`
              : `Across four continents and ${trade.length} countries, we have delivered every project we took on for agri-food holdings, agroparks and rental companies, backed by over thirty years supplying farm machinery, tractors and construction equipment.`}
          </p>
          <a className="home-hero-proof" href="#projeler">
            <span>{tr ? `${trade.length} ülke` : `${trade.length} countries`}</span>
            <span>{tr ? "4 kıta" : "4 continents"}</span>
            <span>{tr ? "Başarıyla teslim" : "Delivered in full"}</span>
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
    </section>
  );
}
