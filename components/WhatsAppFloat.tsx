"use client";

import Image from "next/image";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";
import { withBase } from "@/lib/paths";

/** Floating "get a quote on WhatsApp" button (number from lib/content company.whatsapp). */
export function WhatsAppFloat() {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const text = tr
    ? "Merhaba Hectare, teklif almak istiyorum. Makine / ürün: "
    : "Hello Hectare, I would like a quotation. Machine / product: ";
  const href = `${company.whatsapp}?text=${encodeURIComponent(text)}`;
  const label = tr ? "WhatsApp ile teklif al" : "Get a quote on WhatsApp";

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} (${company.phoneDisplay})`}
    >
      <Image src={withBase("/media/WhatsApp.png")} alt="" width={64} height={64} priority />
      <span className="whatsapp-float-label" aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
