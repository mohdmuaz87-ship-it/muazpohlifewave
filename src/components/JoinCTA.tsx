import Link from "next/link";
import { siteConfig } from "@/lib/site";

type Props = {
  variant?: "band" | "inline";
};

export function JoinCTA({ variant = "band" }: Props) {
  const inner = (
    <>
      <div className="max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Opportunity
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
          Build a wellness business you can teach
        </h2>
        <p className="mt-3 text-muted">
          Join under {siteConfig.author.name} as a LifeWave Brand Partner. Get
          the playbook — weekly tasks, SEO lead system, and succession habits —
          so your team can replicate results.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={siteConfig.joinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-foreground px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-background transition hover:bg-accent"
        >
          Join as Brand Partner
        </a>
        <Link
          href="/playbook"
          className="inline-flex items-center border border-foreground/20 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] transition hover:border-accent hover:text-accent"
        >
          Read the Playbook
        </Link>
      </div>
    </>
  );

  if (variant === "inline") {
    return (
      <aside className="my-10 space-y-5 border border-line bg-accent-soft/40 p-6 sm:p-8">
        {inner}
      </aside>
    );
  }

  return (
    <section className="bg-band">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
        {inner}
      </div>
    </section>
  );
}
