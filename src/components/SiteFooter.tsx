import Link from "next/link";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import { PartnerDisclaimer } from "./PartnerDisclaimer";

export function SiteFooter() {
  return (
    <footer
      className="mt-auto border-t border-[#1e3a5f]"
      style={{ backgroundColor: "#0f2744" }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 text-white sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-tight text-white">
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            {siteConfig.tagline}. A journal for recruiting, teaching, and
            duplicating a wellness Brand Partner business.
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/90">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="transition hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/feed.xml" className="transition hover:text-white">
                RSS
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Journal
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/90">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/journal/${c.slug}`}
                  className="transition hover:text-white"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:px-6 md:flex-row md:items-start md:justify-between">
          <PartnerDisclaimer className="max-w-2xl text-white/55" />
          <p className="shrink-0 text-xs text-white/55">
            © 2026 {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
