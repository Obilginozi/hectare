"use client";

import Image from "next/image";
import { useLocale } from "@/components/Locale";
import { correctionSignals, precisionAreas, type L } from "@/lib/precision-tech";
import { withBase } from "@/lib/paths";

const pick = (v: string | L, lang: "tr" | "en") => (typeof v === "string" ? v : v[lang]);

export function PrecisionTechnology() {
  const { lang } = useLocale();
  const tr = lang === "tr";

  return (
    <>
      <section className="corp-section prec-intro">
        <div className="wrap prec-intro-grid">
          <div className="prec-intro-copy">
            <p className="corp-eyebrow">New Holland Intelligence™</p>
            <h2>{tr ? "Hassas tarımın tüm ekosistemi, tek tedarikçiden" : "The full precision farming ecosystem, from one supplier"}</h2>
            <p>
              {tr
                ? "Hectare, New Holland'ın hassas tarım portföyünün tamamını tedarik eder: kabin ekranları, GNSS alıcıları ve düzeltme sinyalleri, otomatik dümenleme, ISOBUS ekipman kontrolü, hasat otomasyonu ve FieldOps™ bağlantılı çiftlik yönetimi."
                : "Hectare supplies New Holland's complete precision portfolio: in-cab displays, GNSS receivers and correction signals, auto-steering, ISOBUS implement control, harvest automation and FieldOps™ connected farm management."}
            </p>
            <p>
              {tr
                ? "İster yeni bir traktörde fabrika çıkışlı, ister mevcut filonuza sonradan montaj olsun; ihtiyacınıza uygun paketi birlikte belirler, kurulum ve eğitimle teslim ederiz."
                : "Factory-fit on a new tractor or retrofit to your existing fleet: we specify the right package with you and deliver it with installation and training."}
            </p>
            <ul className="prec-kpis">
              <li>
                <strong>&lt; 1,5 cm</strong>
                <span>{tr ? "RTK+ geçişten geçişe doğruluk" : "RTK+ pass-to-pass accuracy"}</span>
              </li>
              <li>
                <strong>6</strong>
                <span>{tr ? "makineye kadar filo koordinasyonu" : "machines coordinated in one field"}</span>
              </li>
              <li>
                <strong>ISOBUS</strong>
                <span>{tr ? "çok markalı ekipman kontrolü" : "multi-brand implement control"}</span>
              </li>
            </ul>
          </div>
          <div className="prec-intro-media">
            <Image src={withBase("/media/precision/hero.jpg")} alt="" fill sizes="(max-width: 980px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <nav className="corp-tabs prec-tabs" aria-label={tr ? "Çözümler" : "Solutions"}>
        <ul className="wrap">
          {precisionAreas.map((area) => (
            <li key={area.id}>
              <a href={`#${area.id}`}>{area.title[lang]}</a>
            </li>
          ))}
        </ul>
      </nav>

      {precisionAreas.map((area, index) => (
        <section
          key={area.id}
          id={area.id}
          className={index % 2 ? "corp-section corp-section--muted prec-area" : "corp-section prec-area"}
        >
          <div className="wrap">
            <div className={index % 2 ? "prec-area-head is-flip" : "prec-area-head"}>
              <div className="prec-area-media">
                <Image src={withBase(area.image)} alt="" fill sizes="(max-width: 980px) 100vw, 50vw" />
              </div>
              <div>
                <p className="corp-eyebrow">{String(index + 1).padStart(2, "0")}</p>
                <h2>{area.title[lang]}</h2>
                <p className="prec-area-lede">{area.lede[lang]}</p>
              </div>
            </div>

            <ul className="prec-items">
              {area.items.map((item) => (
                <li key={pick(item.name, "en")} className="prec-item">
                  <h3>{pick(item.name, lang)}</h3>
                  <p>{item.text[lang]}</p>
                  <ul className="corp-list corp-list--check">
                    {item.points.map((point) => (
                      <li key={point.en}>{point[lang]}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            {area.id === "alicilar" ? (
              <div className="prec-signals">
                <h3>{tr ? "Düzeltme sinyalleri ve doğruluk" : "Correction signals and accuracy"}</h3>
                <table className="agri-spec-table">
                  <thead>
                    <tr>
                      <th>{tr ? "Sinyal" : "Signal"}</th>
                      <th>{tr ? "Geçişten geçişe doğruluk" : "Pass-to-pass accuracy"}</th>
                      <th>{tr ? "Tipik kullanım" : "Typical use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {correctionSignals.map((s) => (
                      <tr key={s.name}>
                        <td>{s.name}</td>
                        <td>{s.accuracy}</td>
                        <td>{s.use[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        </section>
      ))}
    </>
  );
}
