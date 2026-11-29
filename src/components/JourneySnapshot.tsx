import Link from "next/link";
import {
  formatMyr,
  getLatestMonth,
  journeyTotals,
} from "@/lib/journey";
import { IncomeDisclaimer } from "./IncomeDisclaimer";

export function JourneySnapshot() {
  const latest = getLatestMonth();
  if (!latest) return null;

  const stats = [
    {
      label: "Month income",
      value: formatMyr(latest.incomeMyr),
      hint: latest.monthLabel,
    },
    {
      label: "Joined under me",
      value: String(latest.newJoins),
      hint: "new partners this month",
    },
    {
      label: "Patches sold",
      value: String(latest.patchesSold),
      hint: "via referral shop",
    },
    {
      label: "Lifetime joins",
      value: String(journeyTotals.lifetimeJoins),
      hint: `since ${journeyTotals.startedLabel}`,
    },
  ];

  return (
    <section className="border-t border-line bg-band">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Brand Ambassador Journey
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
              My LifeWave numbers — open book
            </h2>
            <p className="mt-3 text-muted">
              Monthly income, partners who joined under me, patches sold, and
              the SEO keywords that brought leads. Updated so my team can see
              what actually works.
            </p>
          </div>
          <Link
            href="/my-journey"
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent"
          >
            Full journey →
          </Link>
        </div>

        <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-band px-5 py-6 sm:bg-background">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted">{stat.hint}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-line bg-background p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Top keywords · {latest.monthLabel}
          </p>
          <ul className="mt-4 divide-y divide-line">
            {latest.topKeywords.map((kw) => (
              <li
                key={kw.keyword}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-medium">{kw.keyword}</span>
                <span className="text-sm text-muted">
                  {kw.leads} leads · {kw.joins} joined
                </span>
              </li>
            ))}
          </ul>
        </div>

        <IncomeDisclaimer className="mt-6 max-w-3xl" />
      </div>
    </section>
  );
}
