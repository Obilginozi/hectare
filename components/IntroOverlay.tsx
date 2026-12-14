"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/Locale";
import { continentCount, introFigures, trade } from "@/lib/content";
import { withBase } from "@/lib/paths";

const KEY = "hectare-intro-seen";

/**
 * First-visit intro card. Rendered only on the client after hydration (the page content
 * underneath stays in the static HTML for search engines). Dismissal is stored in localStorage.
 */
export function IntroOverlay() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const t = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* private mode: just close */
    }
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, 260);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  const stats = [
    { n: String(continentCount), t: tr ? "Kıta" : "Continents" },
    { n: String(trade.length), t: tr ? "Ülke" : "Countries" },
    { n: introFigures.years, t: tr ? "Yıllık tecrübe" : "Years of experience" },
    { n: introFigures.products, t: tr ? "Ürün ve model" : "Products & models" },
  ];

  return (
    <div
      className={`intro-backdrop${leaving ? " is-leaving" : ""}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="intro-card" role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <button ref={closeRef} type="button" className="intro-close" onClick={close} aria-label={tr ? "Kapat" : "Close"}>
          ×
        </button>
        <Image className="intro-logo" src={withBase("/media/hectare-logo.png")} alt="Hectare Agri" width={150} height={29} />
        <p className="intro-eyebrow" lang="en">
          Global Machinery Sourcing &amp; Export
        </p>
        <h2 id="intro-title">
          {tr
            ? "Tarım ve iş makinelerinde güvenilir iş ortağınız"
            : "Your Reliable Partner in Agricultural & Construction Machinery"}
        </h2>
        <p className="intro-lede">
          {tr
            ? "Tek bir makineden komple filo çözümlerine kadar Hectare; küresel üreticileri, distribütörleri ve profesyonel alıcıları güvenilir tedarik ve uluslararası ticaretle buluşturur."
            : "From individual machines to complete fleet solutions, Hectare connects global manufacturers, distributors and professional buyers through reliable sourcing and international trade."}
        </p>
        <dl className="intro-stats">
          {stats.map((s) => (
            <div key={s.t}>
              <dt>{s.t}</dt>
              <dd>{s.n}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="btn btn-primary intro-go" onClick={close}>
          {tr ? "Siteyi keşfedin" : "Explore the site"}
        </button>
        <p className="intro-foot">{tr ? "Tarım · İş Makineleri · Küresel Ticaret" : "Agriculture · Construction · Global Trade"}</p>
      </div>
    </div>
  );
}
