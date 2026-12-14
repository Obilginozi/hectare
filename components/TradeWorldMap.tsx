"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/Locale";
import { trade } from "@/lib/content";
import { countryName } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";
import { partnerOf, type PartnerInfo } from "@/lib/partners";
import { worldLandPath } from "@/lib/world-map-path";

/** Approximate capital/center coordinates for trade countries. */
const coords: Record<string, { lng: number; lat: number }> = {
  Azerbaycan: { lng: 49.87, lat: 40.41 },
  Bulgaristan: { lng: 23.32, lat: 42.7 },
  Slovenya: { lng: 14.51, lat: 46.05 },
  Polonya: { lng: 21.01, lat: 52.23 },
  Rusya: { lng: 37.62, lat: 55.76 },
  Yunanistan: { lng: 23.73, lat: 37.98 },
  İtalya: { lng: 12.5, lat: 41.9 },
  Romanya: { lng: 26.1, lat: 44.43 },
  Filistin: { lng: 35.23, lat: 31.9 },
  Irak: { lng: 44.37, lat: 33.31 },
  Gürcistan: { lng: 44.83, lat: 41.72 },
  Almanya: { lng: 13.41, lat: 52.52 },
  Hindistan: { lng: 77.21, lat: 28.61 },
  Danimarka: { lng: 12.57, lat: 55.68 },
  "Sierra Leone": { lng: -13.23, lat: 8.48 },
  Moritanya: { lng: -15.98, lat: 18.07 },
  Çad: { lng: 15.04, lat: 12.13 },
  Belarus: { lng: 27.56, lat: 53.9 },
  Arnavutluk: { lng: 19.82, lat: 41.33 },
  Kosova: { lng: 21.17, lat: 42.66 },
  Fas: { lng: -6.85, lat: 34.02 },
  Mısır: { lng: 31.24, lat: 30.04 },
  Kazakistan: { lng: 71.47, lat: 51.17 },
  Japonya: { lng: 139.69, lat: 35.69 },
};

const hub = { lng: 28.9784, lat: 41.0082 };

/** Cropped frame: Europe–Africa–Asia only (no Americas / poles). */
const LNG_MIN = -22;
const LNG_MAX = 148;
const LAT_MIN = 2;
const LAT_MAX = 66;
const W = 1000;
const H = 376;
/** Trim empty northern ocean / top hairline from the map art. */
const CROP_TOP = 28;
const VIEW_H = H - CROP_TOP;

function project(lng: number, lat: number) {
  return {
    x: ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * W,
    y: ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * H,
  };
}

function toPercent(point: { x: number; y: number }) {
  return {
    left: `${(point.x / W) * 100}%`,
    top: `${((point.y - CROP_TOP) / VIEW_H) * 100}%`,
  };
}

function arcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - Math.min(55, dist * 0.22);
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

type MapPoint = {
  key: string;
  name: string;
  partners: (PartnerInfo & { name: string })[];
  index: number;
  x: number;
  y: number;
  left: string;
  top: string;
  path: string;
};

function cardPlacement(point: MapPoint) {
  const x = Number.parseFloat(point.left);
  const y = Number.parseFloat(point.top);
  const side = x > 58 ? "is-left" : "is-right";
  const v = y < 30 ? "is-top" : y > 70 ? "is-bottom" : "is-middle";
  return `${side} ${v}`;
}

export function TradeWorldMap() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const hubPoint = useMemo(() => project(hub.lng, hub.lat), []);

  const points = useMemo(() => {
    return trade
      .map((item, index) => {
        const c = coords[item.country];
        if (!c) return null;
        const point = project(c.lng, c.lat);
        return {
          key: item.country,
          name: countryName(lang, item.country),
          partners: item.works.map((w) => {
            const info = partnerOf(w);
            return { ...info, name: info.display ?? w };
          }),
          index,
          ...point,
          ...toPercent(point),
          path: arcPath(hubPoint, point),
        } satisfies MapPoint;
      })
      .filter(Boolean) as MapPoint[];
  }, [lang, hubPoint]);

  const partnerCountries = points.filter((p) => p.partners.length > 0).length;

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const open = useCallback(
    (key: string) => {
      cancelClose();
      setOpenKey(key);
    },
    [cancelClose],
  );

  const scheduleClose = useCallback(() => {
    if (pinned) return;
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), 180);
  }, [pinned, cancelClose]);

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenKey(null);
        setPinned(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenKey(null);
        setPinned(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openKey]);

  useEffect(() => cancelClose, [cancelClose]);

  const active = openKey
    ? (points.find((p) => p.key === openKey) ?? null)
    : null;
  const title = tr ? "Ticaret Coğrafyası" : "Trade Geography";

  return (
    <figure
      className="trade-map"
      aria-labelledby="trade-map-title"
      ref={rootRef}
    >
      <figcaption id="trade-map-title" className="sr-only">
        {title}
      </figcaption>

      <div className="trade-map-stage">
        <div className="trade-map-canvas">
          <svg
            className="trade-map-svg"
            viewBox={`0 ${CROP_TOP} ${W} ${VIEW_H}`}
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="trade-map-grid"
                width="25"
                height="25"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 25 0 L 0 0 0 25"
                  fill="none"
                  className="trade-map-grid-line"
                />
              </pattern>
            </defs>
            <rect
              x="0"
              y={CROP_TOP}
              width={W}
              height={VIEW_H}
              fill="url(#trade-map-grid)"
            />
            <path d={worldLandPath} className="trade-map-land" />
            <g className="trade-map-arcs">
              {points.map((point) => (
                <path
                  key={`arc-${point.key}`}
                  d={point.path}
                  className={[
                    "trade-map-arc",
                    point.partners.length ? "is-active" : "",
                    openKey && openKey !== point.key ? "is-dim" : "",
                    openKey === point.key ? "is-hot" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />
              ))}
            </g>
            <g className="trade-map-hub">
              <circle
                cx={hubPoint.x}
                cy={hubPoint.y}
                r="13"
                className="trade-map-hub-pulse"
              />
              <circle
                cx={hubPoint.x}
                cy={hubPoint.y}
                r="7"
                className="trade-map-hub-ring"
              />
              <circle
                cx={hubPoint.x}
                cy={hubPoint.y}
                r="3.5"
                className="trade-map-hub-dot"
              />
            </g>
          </svg>

          <ul className="trade-map-pin-list">
            {points.map((point) => {
              const isOpen = openKey === point.key;
              return (
                <li
                  key={point.key}
                  style={{
                    left: point.left,
                    top: point.top,
                    zIndex: isOpen ? 3 : 1,
                  }}
                >
                  <button
                    type="button"
                    className={[
                      "trade-map-dot",
                      point.partners.length ? "is-partner" : "",
                      isOpen ? "is-open" : "",
                      openKey && !isOpen ? "is-dim" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-label={point.name}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? "trade-map-card" : undefined}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") open(point.key);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") scheduleClose();
                    }}
                    onFocus={() => open(point.key)}
                    onClick={() => {
                      if (isOpen && pinned) {
                        setPinned(false);
                        setOpenKey(null);
                      } else {
                        setPinned(true);
                        open(point.key);
                      }
                    }}
                  >
                    <span aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            className="trade-map-hub-badge"
            style={toPercent(hubPoint)}
            aria-hidden="true"
          >
            {tr ? "İstanbul" : "Istanbul"}
          </div>
        </div>

        {active ? (
          <div
            id="trade-map-card"
            className={`trade-map-card ${cardPlacement(active)}`}
            style={{ left: active.left, top: active.top }}
            role="dialog"
            aria-label={active.name}
            onPointerEnter={cancelClose}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") scheduleClose();
            }}
          >
            <button
              type="button"
              className="trade-map-card-close"
              aria-label={tr ? "Kapat" : "Close"}
              onClick={() => {
                setPinned(false);
                setOpenKey(null);
              }}
            >
              ×
            </button>
            <p className="trade-map-card-kicker">
              {active.partners.length
                ? tr
                  ? `${active.partners.length} iş ortağı`
                  : `${active.partners.length} partner${active.partners.length > 1 ? "s" : ""}`
                : tr
                  ? "Ticaret bağlantısı"
                  : "Trade link"}
            </p>
            <h3>{active.name}</h3>
            {active.partners.length ? (
              <ul className="trade-map-card-partners">
                {active.partners.map((p) => (
                  <li key={p.name}>
                    {p.logo ? <BrandLogo logo={p.logo} alt="" className="card-partner-logo" /> : null}
                    <strong>{p.name}</strong>
                    <span className="trade-map-card-sector">{p.sector[lang]}</span>
                    <p>
                      {p.text
                        ? p.text[lang]
                        : tr
                          ? `${active.name} pazarında Hectare Foreign Trade ticaret ağında yer alan kurumsal iş ortağı.`
                          : `Corporate partner in Hectare Foreign Trade's network in ${active.name}.`}
                    </p>
                    {p.website ? (
                      <a href={p.website} target="_blank" rel="noreferrer">
                        {p.website.replace(/^https?:\/\//, "")} ↗
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="trade-map-card-text">
                {tr
                  ? "Hectare Foreign Trade ihracat ve tedarik ağında yer alan pazar."
                  : "A market within Hectare Foreign Trade's export and supply network."}
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className="trade-map-legend">
        <span className="trade-map-legend-item">
          <i className="is-hub" aria-hidden="true" />
          {tr ? "İstanbul merkez" : "Istanbul head office"}
        </span>
        <span className="trade-map-legend-item">
          <i className="is-partner" aria-hidden="true" />
          {tr
            ? `İş ortağı bulunan ülke (${partnerCountries})`
            : `Country with partners (${partnerCountries})`}
        </span>
        <span className="trade-map-legend-item">
          <i aria-hidden="true" />
          {tr
            ? `Ticaret bağlantısı (${points.length - partnerCountries})`
            : `Trade link (${points.length - partnerCountries})`}
        </span>
        <span className="trade-map-legend-hint">
          {tr
            ? "Ayrıntı için ülkelerin üzerine gelin veya dokunun."
            : "Hover or tap a country for details."}
        </span>
      </div>
    </figure>
  );
}
