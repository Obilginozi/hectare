"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/components/Locale";
import { localizePath } from "@/lib/paths";

/** next/link that takes the Turkish path and points at the page in the current language. */
export default function Link({ href, ...props }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const { lang } = useLocale();
  return <NextLink href={localizePath(lang, href)} {...props} />;
}
