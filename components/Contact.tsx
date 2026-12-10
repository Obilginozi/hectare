"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { useLocale } from "@/components/Locale";
import { company } from "@/lib/content";

const interests = [
  { tr: "Tarım ekipmanları", en: "Farm equipment" },
  { tr: "New Holland traktörler", en: "New Holland tractors" },
  { tr: "İş makineleri", en: "Construction equipment" },
  { tr: "Akıllı tarım", en: "Smart farming" },
  { tr: "İhracat / ithalat", en: "Export / import" },
  { tr: "Diğer", en: "Other" },
] as const;

export function Contact() {
  const { lang, t } = useLocale();
  const tr = lang === "tr";
  const [opened, setOpened] = useState(false);
  const address = [
    company.addressLines[0],
    company.addressLines[1],
    tr ? company.addressLines[2] : `${company.locality} / Istanbul`,
  ];

  const channels = [
    {
      label: t.phone,
      value: company.phoneDisplay,
      href: `tel:${company.phoneTel}`,
      action: tr ? "Hemen arayın" : "Call us",
      external: false,
    },
    {
      label: t.email,
      value: company.email,
      href: `mailto:${company.email}`,
      action: tr ? "E-posta gönderin" : "Send an email",
      external: false,
    },
    {
      label: "WhatsApp",
      value: company.phoneDisplay,
      href: company.whatsapp,
      action: tr ? "WhatsApp’tan yazın" : "Message on WhatsApp",
      external: true,
    },
  ];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const interest = get("interest");
    const subject = tr
      ? `Teklif talebi${interest ? ` – ${interest}` : ""}`
      : `Quote request${interest ? ` – ${interest}` : ""}`;
    const rows: [string, string][] = [
      [tr ? "Ad Soyad" : "Name", get("name")],
      [tr ? "Firma" : "Company", get("company")],
      [tr ? "Ülke" : "Country", get("country")],
      [t.email, get("email")],
      [t.phone, get("phone")],
      [tr ? "İlgi alanı" : "Interest", interest],
    ];
    const body = `${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")}\n\n${get("message")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: tr ? "Ana Sayfa" : "Home" }, { label: tr ? "İletişim" : "Contact" }]}
        eyebrow="Hectare AŞ · Hectare Foreign Trade"
        eyebrowLang="en"
        title={tr ? "İletişim" : "Contact"}
        lede={
          tr
            ? "Ürün, teklif ve ihracat talepleriniz için ekibimize telefon, e-posta veya WhatsApp üzerinden doğrudan ulaşabilirsiniz."
            : "Reach our team directly by phone, email or WhatsApp for product, quotation and export enquiries."
        }
      />

      <section className="section ct-channels-section">
        <div className="wrap">
          <ul className="ct-channels">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  className="ct-channel"
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="ct-channel-label">{c.label}</span>
                  <span className="ct-channel-value">{c.value}</span>
                  <span className="ct-channel-action">{c.action} →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-muted" id="teklif">
        <div className="wrap ct-layout">
          <div className="ct-form-card">
            <h2>{tr ? "Teklif talebi" : "Request a quote"}</h2>
            <p className="ct-form-lede">
              {tr
                ? "İhtiyacınızı kısaca yazın; ilgili ekibimiz size dönüş yapsın."
                : "Tell us briefly what you need and the relevant team will get back to you."}
            </p>
            <form className="ct-form" onSubmit={onSubmit}>
              <label>
                <span>{tr ? "Ad Soyad" : "Full name"} *</span>
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                <span>{tr ? "Firma" : "Company"}</span>
                <input name="company" autoComplete="organization" />
              </label>
              <label>
                <span>{t.email} *</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                <span>{t.phone}</span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                <span>{tr ? "Ülke" : "Country"}</span>
                <input name="country" autoComplete="country-name" />
              </label>
              <label>
                <span>{tr ? "İlgilendiğiniz alan" : "Area of interest"}</span>
                <select name="interest" defaultValue="">
                  <option value="">{tr ? "Seçiniz" : "Select"}</option>
                  {interests.map((i) => (
                    <option key={i.tr} value={i[lang]}>
                      {i[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ct-form-wide">
                <span>{tr ? "Mesajınız" : "Your message"} *</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder={
                    tr ? "Ürün, model, adet ve teslimat yeri gibi bilgiler" : "Product, model, quantity, delivery location…"
                  }
                />
              </label>
              <div className="ct-form-wide ct-form-foot">
                <button type="submit" className="btn btn-primary">
                  {tr ? "Talebi Gönder" : "Send Request"}
                </button>
                <p>
                  {tr
                    ? "Gönder butonu, bilgilerinizle hazırlanmış bir e-postayı e-posta uygulamanızda açar. "
                    : "The button opens a pre-filled email in your mail app. "}
                  <Link href="/yasal/kisisel-verilerin-korunmasi">
                    {tr ? "Kişisel Verilerin Korunması" : "Protection of Personal Data"}
                  </Link>
                </p>
              </div>
              {opened ? (
                <p className="ct-form-wide ct-form-note" role="status">
                  {tr
                    ? `E-posta uygulamanız açılmadıysa talebinizi doğrudan ${company.email} adresine gönderebilirsiniz.`
                    : `If your mail app did not open, please write to ${company.email}.`}
                </p>
              ) : null}
            </form>
          </div>

          <aside className="ct-office">
            <p className="ct-office-eyebrow">{tr ? "Genel merkez" : "Head office"}</p>
            <p className="ct-office-name">
              {company.name}
              <span>Hectare Foreign Trade</span>
            </p>
            <address>
              {address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <div className="ct-map">
              <iframe
                title={tr ? "Hectare AŞ Google Haritalar konumu" : "Hectare AŞ on Google Maps"}
                src={company.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a className="btn btn-outline ct-map-link" href={company.mapsLink} target="_blank" rel="noopener noreferrer">
              {tr ? "Yol tarifi al" : "Get directions"}
            </a>
            <div className="ct-social">
              <span>{t.socialLabel}</span>
              <SocialLinks className="social-links--contact" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
