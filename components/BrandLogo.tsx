import Image from "next/image";
import type { Logo } from "@/lib/partners";
import { withBase } from "@/lib/paths";

/**
 * Company logo at a fixed height. On dark backgrounds it uses the company's own light
 * version when there is one, keeps badge-style logos as they are, and otherwise shows
 * the logo in white.
 */
export function BrandLogo({ logo, alt, onDark = false, className }: { logo: Logo; alt: string; onDark?: boolean; className?: string }) {
  const src = onDark && logo.dark ? logo.dark : logo.src;
  const mono = onDark && !logo.dark && !logo.keep;
  return (
    <Image
      className={["brand-logo", mono ? "brand-logo--mono" : "", className ?? ""].filter(Boolean).join(" ")}
      src={withBase(src)}
      alt={alt}
      width={logo.width}
      height={logo.height}
      unoptimized
      data-shape={logo.width / logo.height < 1.6 ? "square" : undefined}
    />
  );
}
