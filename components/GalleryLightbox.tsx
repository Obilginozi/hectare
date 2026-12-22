"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { useLocale } from "@/components/Locale";
import type { Bi } from "@/lib/gallery";
import { withBase } from "@/lib/paths";

export type LightboxItem = { src: string; alt: Bi; poster?: string };

const SWIPE_PX = 50;

/** Enlarged view of one gallery section. Mounted while open; the native dialog handles focus and Escape. */
export function GalleryLightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const { lang } = useLocale();
  const tr = lang === "tr";
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const step = (by: number) => onIndex((index + by + items.length) % items.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };

  // Anything that is not the photo, the clip or a button counts as the backdrop.
  const onClick = (e: MouseEvent) => {
    if (!(e.target as Element).closest("button, img, video")) ref.current?.close();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) >= SWIPE_PX) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="gal-lightbox"
      aria-label={tr ? "Büyütülmüş fotoğraf" : "Enlarged photo"}
      onClose={onClose}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {item.poster ? (
        <video
          key={item.src}
          src={withBase(item.src)}
          poster={withBase(item.poster)}
          autoPlay
          muted
          loop
          playsInline
          aria-label={item.alt[lang]}
        />
      ) : (
        <Image key={item.src} src={withBase(item.src)} alt={item.alt[lang]} width={1600} height={1200} loading="eager" />
      )}
      <button type="button" className="gal-lightbox-close" aria-label={tr ? "Kapat" : "Close"} onClick={() => ref.current?.close()}>
        <span aria-hidden="true">×</span>
      </button>
      <button type="button" className="gal-lightbox-prev" aria-label={tr ? "Önceki" : "Previous"} onClick={() => step(-1)}>
        <span aria-hidden="true">‹</span>
      </button>
      <button type="button" className="gal-lightbox-next" aria-label={tr ? "Sonraki" : "Next"} onClick={() => step(1)}>
        <span aria-hidden="true">›</span>
      </button>
    </dialog>
  );
}
