import type { Metadata } from "next";
import Link from "next/link";
import { PartnerDisclaimer } from "@/components/PartnerDisclaimer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join as Brand Partner",
  description:
    "Join Muaz Poh's Lifewave as an independent LifeWave Brand Partner. Get the recruiting playbook, weekly tasks, and SEO lead system.",
};

const pillars = [
  {
    title: "Weekly Tasks",
    body: "A sprint you can run every week — conversations, follow-ups, and one SEO post.",
    href: "/journal/weekly-tasks",
  },
  {
    title: "Monthly Commission Stories",
    body: "Transparent reports so you learn what moved the needle — with income disclaimers.",
    href: "/journal/commission-reports",
  },
  {
    title: "SEO Lead System",
    body: "Keyword → article → CTA. A content engine your downline can duplicate.",
    href: "/journal/marketing-plan",
  },
];

export default function JoinPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Opportunity
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-tight sm:text-6xl">
          Build a wellness business you can teach
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Join under {siteConfig.author.name} as an independent LifeWave Brand
          Partner. Learn the Muaz Poh playbook — recruiting habits, succession,
          and SEO — so your team can replicate success.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-foreground px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-background hover:bg-accent"
          >
            Join as Brand Partner
          </a>
          <Link
            href="/playbook"
            className="inline-flex border border-foreground/20 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] hover:border-accent hover:text-accent"
          >
            Read the Playbook
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-band">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl tracking-tight">
            What you get when you join this team
          </h2>
          <div className="mt-10 space-y-10">
            {pillars.map((item, i) => (
              <div
                key={item.title}
                className="grid gap-4 border-t border-line pt-8 md:grid-cols-[120px_1fr] md:gap-10"
              >
                <p className="font-display text-4xl text-accent/40">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-muted">{item.body}</p>
                  <Link
                    href={item.href}
                    className="mt-3 inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl tracking-tight">
          Start with my referral link
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Enrollment and shopping happen on the official LifeWave platform.
          Use the button below so you are placed under {siteConfig.author.name}
          .
        </p>
        <a
          href={siteConfig.joinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex bg-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:opacity-90"
        >
          Continue to LifeWave Enrollment
        </a>
        <div className="mt-10 max-w-3xl">
          <PartnerDisclaimer />
        </div>
      </section>
    </>
  );
}
