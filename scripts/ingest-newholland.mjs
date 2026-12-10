#!/usr/bin/env node
/**
 * Downloads New Holland product/category hero images where publicly reachable
 * and writes placeholder note files for missing assets.
 *
 * Usage: node scripts/ingest-newholland.mjs
 */
import { createWriteStream, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outConstruction = join(root, "public/media/newholland/construction");
const outTractors = join(root, "public/media/newholland/tractors");

mkdirSync(outConstruction, { recursive: true });
mkdirSync(outTractors, { recursive: true });

/** Known public CDN / page-associated images (authorised dealer use). */
const downloads = [
  {
    url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/63e833c053f54441bbfb783ed3801177?v=6256cb9b",
    path: join(outConstruction, "construction-hero.jpg"),
  },
  {
    url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/529983c8f39a4c2d8349a4fd9d487f49?v=ba71fd10",
    path: join(outTractors, "tractors-hero.jpg"),
  },
  {
    url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/b6ef31f1adb54e5ab19be01954465e4b?v=beda0df8",
    path: join(outTractors, "t5s.jpg"),
  },
];

/** Category fallbacks: copy from existing heavy media when present. */
const categoryFallbacks = [
  ["compact-wheel-loaders", "lastik-yukleyiciler.jpg"],
  ["wheel-loaders", "lastik-yukleyiciler.jpg"],
  ["backhoe-loaders", "beko-loderler.jpg"],
  ["skid-steer-loaders", "forkliftler.jpg"],
  ["compact-track-loaders", "ekskavatorler.jpg"],
  ["mini-track-loaders", "mini-ekskavatorler.jpg"],
  ["midi-crawler-excavators", "ekskavatorler.jpg"],
  ["mini-crawler-excavators", "mini-ekskavatorler.jpg"],
];

async function download(url, dest) {
  if (existsSync(dest)) {
    console.log("skip", dest);
    return true;
  }
  try {
    const res = await fetch(url, {
      headers: { "user-agent": "HectareDealerCatalog/1.0" },
      redirect: "follow",
    });
    if (!res.ok || !res.body) {
      console.warn("fail", res.status, url);
      return false;
    }
    await pipeline(res.body, createWriteStream(dest));
    console.log("ok", dest);
    return true;
  } catch (err) {
    console.warn("error", url, err.message);
    return false;
  }
}

async function copyFallback(slug, heavyName) {
  const src = join(root, "public/media/heavy", heavyName);
  const dest = join(outConstruction, `${slug}.jpg`);
  if (existsSync(dest)) return;
  if (!existsSync(src)) return;
  const { copyFileSync } = await import("node:fs");
  copyFileSync(src, dest);
  console.log("fallback", dest);
}

async function main() {
  for (const item of downloads) {
    await download(item.url, item.path);
  }
  for (const [slug, heavy] of categoryFallbacks) {
    await copyFallback(slug, heavy);
  }

  // Symlink/copy category heroes onto model paths when model image missing:
  // leave model files absent so UI can fall back to category image.
  writeFileSync(
    join(outConstruction, "README.txt"),
    "Place per-model New Holland images as {slug}.jpg. Category images use {category-slug}.jpg.\n",
  );
  writeFileSync(
    join(outTractors, "README.txt"),
    "Place per-series/model New Holland images as {slug}.jpg.\n",
  );
  console.log("ingest complete");
}

main();
