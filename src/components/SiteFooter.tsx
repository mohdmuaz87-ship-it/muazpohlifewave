import Link from "next/link";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import { PartnerDisclaimer } from "./PartnerDisclaimer";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-band">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-tight">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {siteConfig.tagline}. A journal for recruiting, teaching, and
            duplicating a wellness Brand Partner business.
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/my-journey" className="hover:text-accent">
                My Journey
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent">
                About
              </Link>
            </li>
            <li>
              <Link href="/feed.xml" className="hover:text-accent">
                RSS
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Journal
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/journal/${c.slug}`} className="hover:text-accent">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:px-6 md:flex-row md:items-start md:justify-between">
          <PartnerDisclaimer className="max-w-2xl" />
          <p className="shrink-0 text-xs text-muted">
            © 2026 {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
