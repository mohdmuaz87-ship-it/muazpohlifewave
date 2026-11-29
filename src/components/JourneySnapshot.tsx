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
    <section style={{ backgroundColor: "#bae6fd" }}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#0369a1]">
              Brand Ambassador Journey
            </p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#0c4a6e] sm:text-[48px] lg:text-[65px]">
              My LifeWave numbers — open book
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#075985]">
              Monthly income, partners who joined under me, patches sold, and
              the SEO keywords that brought leads. Updated so my team can see
              what actually works.
            </p>
          </div>
          <Link
            href="/my-journey"
            className="inline-flex shrink-0 items-center gap-2 self-start bg-[#0c4a6e] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#0369a1] lg:self-end"
          >
            Full journey
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="animate-fade-up">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0369a1]">
                {stat.label}
              </p>
              <p className="mt-3 text-[42px] font-semibold tracking-[-0.04em] text-[#0c4a6e] sm:text-[48px]">
                {stat.value}
              </p>
              <p className="mt-1 text-[14px] text-[#0284c7]">{stat.hint}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0369a1]">
              Top keywords
            </p>
            <p className="text-[13px] text-[#0284c7]">{latest.monthLabel}</p>
          </div>

          <ul className="mt-5 space-y-0">
            {latest.topKeywords.map((kw, index) => (
              <li
                key={kw.keyword}
                className="flex flex-col gap-1 border-t border-[#7dd3fc] py-4 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  borderBottom:
                    index === latest.topKeywords.length - 1
                      ? "1px solid #7dd3fc"
                      : undefined,
                }}
              >
                <span className="text-[17px] font-medium tracking-[-0.01em] text-[#0c4a6e]">
                  {kw.keyword}
                </span>
                <span className="text-[14px] tabular-nums text-[#0369a1]">
                  {kw.leads} leads · {kw.joins} joined
                </span>
              </li>
            ))}
          </ul>
        </div>

        <IncomeDisclaimer className="mt-10 max-w-3xl text-[#0369a1]/70" />
      </div>
    </section>
  );
}
