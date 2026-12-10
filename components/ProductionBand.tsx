"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/Locale";
import { withBase } from "@/lib/paths";

const points = [
  {
    tr: ["Kalite kontrollü üretim", "Hectare markalı ekipmanlar, standartları belirlenmiş üretim hatlarında hazırlanır."],
    en: ["Quality-controlled production", "Hectare-branded equipment is built on production lines with defined standards."],
  },
  {
    tr: ["Sevkiyat öncesi kontrol", "Her makine teslimattan önce montaj, boya ve fonksiyon kontrollerinden geçer."],
    en: ["Pre-shipment inspection", "Every machine passes assembly, paint and function checks before delivery."],
  },
  {
    tr: ["Yedek parça ve destek", "Teslimattan sonra da yedek parça ve teknik destekle yanınızdayız."],
    en: ["Spare parts and support", "After delivery we stay with you through spare parts and technical support."],
  },
] as const;

/** Production / facility band with factory imagery (Home, Products). */
export function ProductionBand({ muted = false }: { muted?: boolean }) {
  const { lang } = useLocale();
  const tr = lang === "tr";

  return (
    <section className={`pb-band${muted ? " is-muted" : ""}`}>
      <div className="wrap pb-grid">
        <div className="pb-media">
          <div className="pb-media-main">
            <Image
              src={withBase("/media/facility/assembly-line.jpg")}
              alt={tr ? "Montaj hattında ekipman hazırlığı" : "Equipment being prepared on the assembly line"}
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div className="pb-media-inset">
            <Image
              src={withBase("/media/facility/campus-aerial.jpg")}
              alt={tr ? "Traktör ve hasat makinesi stok alanı" : "Tractor and harvester yard"}
              fill
              sizes="(max-width: 900px) 50vw, 20vw"
            />
          </div>
        </div>
        <div className="pb-copy">
          <p className="corp-eyebrow">{tr ? "Üretim ve kalite" : "Production and quality"}</p>
          <h2>{tr ? "Üretim hattından sahaya, kontrollü süreç" : "From the production line to the field, under control"}</h2>
          <p className="pb-lede">
            {tr
              ? "Ekipmanlarımızın her biri planlı bir üretim, montaj ve kontrol sürecinden geçerek sahaya çıkar."
              : "Each piece of equipment goes through a planned production, assembly and inspection process before it reaches the field."}
          </p>
          <ul className="pb-points">
            {points.map((p) => (
              <li key={p.tr[0]}>
                <strong>{p[lang][0]}</strong>
                <span>{p[lang][1]}</span>
              </li>
            ))}
          </ul>
          <Link className="btn btn-dark" href="/kurumsal">
            {tr ? "Hectare'yi Tanıyın" : "About Hectare"}
          </Link>
        </div>
      </div>
    </section>
  );
}
