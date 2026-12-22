import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, IBM_Plex_Sans, Oswald } from "next/font/google";
import { BottomBar } from "@/components/BottomBar";
import { LocaleProvider, SkipLink } from "@/components/Locale";
import { Navigation } from "@/components/Navigation";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { IntroOverlay } from "@/components/IntroOverlay";
import { company, trade } from "@/lib/content";
import { countryName } from "@/lib/i18n";
import {
  assetUrl,
  defaultDescription as description,
  defaultTitle,
  ogImages,
  organizationId,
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
  // Search Console ownership: removing this tag drops the verification.
  verification: { google: "QlBAWqdcCFkzOKcbdJyQgozJPV0tmPWokTkm_2xApsc" },
  keywords: [...siteKeywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    siteName: company.name,
    title: defaultTitle,
    description,
    url: siteOrigin,
    images: [
      {
        url: assetUrl(ogImages.default),
        width: 1200,
        height: 630,
        alt: "Hectare AŞ · tarım ve iş makineleri tedariki",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: [assetUrl(ogImages.default)],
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
  other: {
    "geo.region": "TR-34",
    "geo.placename": "Beşiktaş, İstanbul",
  },
};

export const viewport: Viewport = {
  themeColor: "#141618",
  width: "device-width",
  initialScale: 1,
};

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: company.street,
  addressLocality: company.locality,
  addressRegion: company.region,
  postalCode: "34357",
  addressCountry: "TR",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
      legalName: "Hectare AŞ",
      alternateName: ["Hectare", "Hectare Agri"],
      url: siteOrigin,
      logo: {
        "@type": "ImageObject",
        url: assetUrl("/media/hectare-logo.png"),
        width: 300,
        height: 58,
      },
      image: assetUrl(ogImages.default),
      description,
      email: company.email,
      telephone: company.phoneTel,
      sameAs: [company.instagram, company.facebook],
      address: postalAddress,
      areaServed: trade.map((item) => ({ "@type": "Country", name: countryName("en", item.country) })),
      knowsAbout: [
        "Agricultural machinery",
        "New Holland tractors",
        "Construction equipment",
        "Precision farming",
        "Agricultural equipment export",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: company.phoneTel,
          contactType: "sales",
          email: company.email,
          availableLanguage: ["Turkish", "English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: siteOrigin,
      name: company.name,
      alternateName: "Hectare",
      description,
      inLanguage: ["tr-TR", "en"],
      publisher: { "@id": organizationId },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteOrigin}/#localbusiness`,
      name: company.name,
      image: assetUrl(ogImages.corporate),
      logo: assetUrl("/media/hectare-logo.png"),
      url: siteOrigin,
      telephone: company.phoneTel,
      email: company.email,
      description,
      address: postalAddress,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.0432,
        longitude: 29.0006,
      },
      hasMap: company.mapsLink,
      parentOrganization: { "@id": organizationId },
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
          <IntroOverlay />
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
