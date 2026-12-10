import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, IBM_Plex_Sans, Oswald } from "next/font/google";
import { BottomBar } from "@/components/BottomBar";
import { LocaleProvider, SkipLink } from "@/components/Locale";
import { Navigation } from "@/components/Navigation";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { company, description } from "@/lib/content";
import {
  defaultTitle,
  ogImagePath,
  siteKeywords,
  siteOrigin,
} from "@/lib/seo";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display-face",
});

const hero = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-hero-face",
});

const body = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body-face",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: defaultTitle,
    template: "%s | Hectare AŞ",
  },
  description,
  applicationName: company.name,
  authors: [{ name: company.name, url: siteOrigin }],
  creator: company.name,
  publisher: company.name,
  category: "business",
  keywords: [...siteKeywords],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: company.name,
    title: defaultTitle,
    description,
    url: siteOrigin,
    images: [
      {
        url: ogImagePath,
        width: 1920,
        height: 1080,
        alt: "Hectare AŞ tarım makineleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#141618",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteOrigin}/#organization`,
      name: company.name,
      legalName: "Hectare AŞ",
      url: siteOrigin,
      logo: `${siteOrigin}/media/hectare-logo.png`,
      description,
      email: company.email,
      telephone: company.phoneTel,
      sameAs: [company.instagram, company.facebook],
      address: {
        "@type": "PostalAddress",
        streetAddress: company.street,
        addressLocality: company.locality,
        addressRegion: company.region,
        addressCountry: "TR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: company.phoneTel,
        contactType: "sales",
        email: company.email,
        areaServed: "TR",
        availableLanguage: ["Turkish", "English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: siteOrigin,
      name: company.name,
      description,
      inLanguage: "tr-TR",
      publisher: { "@id": `${siteOrigin}/#organization` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteOrigin}/#localbusiness`,
      name: company.name,
      image: `${siteOrigin}${ogImagePath}`,
      url: siteOrigin,
      telephone: company.phoneTel,
      email: company.email,
      description,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.street,
        addressLocality: company.locality,
        addressRegion: company.region,
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.0418,
        longitude: 28.9995,
      },
      priceRange: "$$",
      parentOrganization: { "@id": `${siteOrigin}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="tr" className={`${display.variable} ${hero.variable} ${body.variable}`}>
      <body>
        <LocaleProvider>
          <SkipLink />
          <Navigation />
          {children}
          <BottomBar />
          <WhatsAppFloat />
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
