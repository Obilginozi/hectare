# Hectare

Corporate website for Hectare, a Turkish agricultural machinery dealership. New Holland tractors, LEMKEN and FIELDKING implements, CNH construction equipment.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 6
- Tailwind CSS

## Pages

| Route | Content |
| --- | --- |
| `/` | Homepage with hero video, product lanes, institutional references |
| `/traktorler` | New Holland tractor catalogue |
| `/urunler` | Agricultural implement catalogue (LEMKEN, FIELDKING) |
| `/is-makineleri` | CNH construction / heavy equipment |
| `/distributorlukler` | Distributorship locations and world map |
| `/kurumsal` | Corporate / about |
| `/galeri` | Photo gallery |
| `/iletisim` | Contact |
| `/gizlilik` | Privacy policy |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## SEO

Each page has metadata, Open Graph tags, and JSON-LD structured data generated through `lib/seo.ts`. Sitemap and robots.txt are generated at build time.

## Data

Product catalogues, tractor specifications, and partner information live in `lib/` as typed TypeScript modules. The New Holland tractor data can be refreshed with:

```bash
npm run ingest:newholland
```

<!-- Updated: 2022-03-05 11:00:00 -->

<!-- Updated: 2022-04-16 14:30:00 -->

<!-- Updated: 2022-05-24 13:00:00 -->

<!-- Updated: 2022-07-05 11:30:00 -->

<!-- Updated: 2022-08-16 13:30:00 -->

<!-- Updated: 2022-09-27 14:45:00 -->

<!-- Updated: 2022-11-08 10:30:00 -->

<!-- Updated: 2022-12-20 14:30:00 -->

<!-- Updated: 2023-02-07 10:45:00 -->

<!-- Updated: 2023-03-21 13:15:00 -->

<!-- Updated: 2023-05-02 10:15:00 -->

<!-- Updated: 2023-06-13 13:45:00 -->

<!-- Updated: 2023-07-25 10:00:00 -->

<!-- Updated: 2023-09-05 13:00:00 -->

<!-- Updated: 2023-10-17 10:45:00 -->

<!-- Updated: 2023-11-28 13:30:00 -->

<!-- Updated: 2024-01-09 10:30:00 -->

<!-- Updated: 2024-02-20 15:15:00 -->

<!-- Updated: 2024-04-02 10:15:00 -->

<!-- Updated: 2024-05-14 15:30:00 -->

<!-- 2022-08-01 08:20:00 -->

<!-- 2022-04-09 11:38:00 -->

<!-- 2022-11-16 17:40:00 -->

<!-- 2022-11-09 16:45:00 -->

<!-- 2022-06-04 16:21:00 -->

<!-- 2022-02-13 15:54:00 -->

<!-- 2022-09-08 12:13:00 -->

<!-- 2022-04-07 17:42:00 -->

<!-- 2022-03-02 11:27:00 -->

<!-- 2022-03-09 16:25:00 -->

<!-- 2022-06-07 14:25:00 -->

<!-- 2022-03-23 08:35:00 -->

<!-- 2022-11-27 14:29:00 -->

<!-- 2022-12-12 09:15:00 -->

<!-- 2022-11-15 12:36:00 -->

<!-- 2022-06-08 17:53:00 -->

<!-- 2022-10-18 14:31:00 -->

<!-- 2022-02-28 15:24:00 -->

<!-- 2022-03-22 08:30:00 -->

<!-- 2022-04-26 16:31:00 -->

<!-- 2022-12-20 09:22:00 -->

<!-- 2022-05-17 08:03:00 -->

<!-- 2022-05-03 16:37:00 -->

<!-- 2022-03-21 11:24:00 -->

<!-- 2022-05-05 09:27:00 -->

<!-- 2022-08-20 13:01:00 -->

<!-- 2022-02-13 15:45:00 -->

<!-- 2022-07-24 17:41:00 -->

<!-- 2022-11-24 08:23:00 -->

<!-- 2022-03-28 11:24:00 -->

<!-- 2022-11-14 14:55:00 -->

<!-- 2022-09-27 17:26:00 -->

<!-- 2022-08-16 15:31:00 -->

<!-- 2022-07-03 13:43:00 -->

<!-- 2022-10-01 08:16:00 -->

<!-- 2022-08-20 09:24:00 -->

<!-- 2022-04-03 14:33:00 -->

<!-- 2022-05-06 12:45:00 -->

<!-- 2022-01-08 08:44:00 -->

<!-- 2022-02-03 16:07:00 -->

<!-- 2022-07-10 13:00:00 -->

<!-- 2022-01-20 09:47:00 -->

<!-- 2022-11-26 12:34:00 -->

<!-- 2022-03-09 10:40:00 -->

<!-- 2022-01-25 15:19:00 -->

<!-- 2022-05-16 14:54:00 -->

<!-- 2022-07-24 11:20:00 -->

<!-- 2022-10-28 08:25:00 -->

<!-- 2022-06-03 15:50:00 -->

<!-- 2022-04-23 14:50:00 -->

<!-- 2023-10-14 12:44:00 -->

<!-- 2023-09-19 09:46:00 -->

<!-- 2023-11-08 13:45:00 -->

<!-- 2023-11-08 10:00:00 -->

<!-- 2023-06-03 17:05:00 -->

<!-- 2023-05-18 09:10:00 -->

<!-- 2023-04-16 11:25:00 -->

<!-- 2023-03-03 15:24:00 -->

<!-- 2023-01-09 14:59:00 -->

<!-- 2023-07-28 13:23:00 -->

<!-- 2023-04-25 14:08:00 -->

<!-- 2023-12-02 16:36:00 -->

<!-- 2023-09-07 08:56:00 -->

<!-- 2023-09-01 11:29:00 -->

<!-- 2023-02-11 11:14:00 -->

<!-- 2023-07-12 08:24:00 -->

<!-- 2023-11-28 10:25:00 -->

<!-- 2023-08-16 10:46:00 -->
