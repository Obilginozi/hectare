import Link from "@/components/Link";
import type { ReactNode } from "react";

export type Crumb = { href?: string; label: string };

/**
 * Light, corporate page header used on every interior page:
 * breadcrumb, title, short lede and optional meta / actions.
 */
export function PageHeader({
  crumbs,
  eyebrow,
  eyebrowLang,
  title,
  lede,
  meta,
  actions,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  /** Set to "en" when the eyebrow is English (avoids Turkish İ in uppercase). */
  eyebrowLang?: string;
  title: string;
  lede?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="corp-header">
      <div className="wrap">
        {crumbs?.length ? (
          <nav className="corp-crumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((crumb, i) => (
                <li key={`${crumb.label}-${i}`}>
                  {crumb.href && i < crumbs.length - 1 ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="corp-header-row">
          <div className="corp-header-copy">
            {eyebrow ? <p className="corp-eyebrow" lang={eyebrowLang}>{eyebrow}</p> : null}
            <h1>{title}</h1>
            {lede ? <p className="corp-lede">{lede}</p> : null}
          </div>
          {meta || actions ? (
            <div className="corp-header-side">
              {meta ? <div className="corp-header-meta">{meta}</div> : null}
              {actions ? <div className="corp-header-actions">{actions}</div> : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
