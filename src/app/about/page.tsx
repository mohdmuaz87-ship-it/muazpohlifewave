import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${siteConfig.author.name}, independent LifeWave Brand Partner behind ${siteConfig.name} — a teachable recruiting and SEO playbook.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
        About
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
        {siteConfig.author.name}
      </h1>
      <p className="mt-2 text-muted">
        {siteConfig.author.role} · {siteConfig.author.location}
      </p>

      <div className="prose-ascent mt-10">
        <p>
          I built <strong>{siteConfig.name}</strong> as a personal Brand Partner
          journal — not a corporate clone of LifeWave. The goal is simple:
          recruit with integrity, teach a weekly system, and help agents under
          me generate leads with SEO they can own.
        </p>
        <p>
          Every week I publish tasks, stories, and playbook updates so my
          downline can see exactly how the business is run. Product sales and
          enrollments always go through official LifeWave referral links.
        </p>
        <p>
          If you want a team that duplicates process instead of personality,{" "}
          <Link href="/join">join here</Link> or start with the{" "}
          <Link href="/playbook">playbook</Link>.
        </p>
      </div>
    </div>
  );
}
