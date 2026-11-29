import type { Metadata } from "next";
import Link from "next/link";
import { IncomeDisclaimer } from "@/components/IncomeDisclaimer";
import { JoinCTA } from "@/components/JoinCTA";
import { PartnerDisclaimer } from "@/components/PartnerDisclaimer";
import {
  formatMyr,
  journeyTotals,
  monthlyJourney,
  sumJourneyField,
} from "@/lib/journey";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "My Brand Ambassador Journey",
  description:
    "Muaz Poh's LifeWave Brand Ambassador journey — monthly income, partners joined, patches sold, and SEO keywords that generate leads.",
};

export default function MyJourneyPage() {
  const trackedIncome = sumJourneyField("incomeMyr");
  const trackedJoins = sumJourneyField("newJoins");
  const trackedPatches = sumJourneyField("patchesSold");

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            {journeyTotals.roleTitle}
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
            My LifeWave journey
          </h1>
          <p className="mt-4 text-lg text-muted">
            I share real monthly numbers so agents under{" "}
            {siteConfig.author.name} can see what moves income, joins, and patch
            volume — including which keywords brought leads.
          </p>
          <p className="mt-2 text-sm text-muted">
            Building since {journeyTotals.startedLabel}
          </p>
        </header>

        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Lifetime joins",
              value: String(journeyTotals.lifetimeJoins),
              hint: "partners under my referral",
            },
            {
              label: "Lifetime patches",
              value: String(journeyTotals.lifetimePatches),
              hint: "sold via shop link",
            },
            {
              label: "Lifetime customers",
              value: String(journeyTotals.lifetimeCustomers),
              hint: "product customers",
            },
            {
              label: "Tracked months",
              value: formatMyr(trackedIncome),
              hint: `${monthlyJourney.length} mo · ${trackedJoins} joins · ${trackedPatches} patches`,
            },
          ].map((stat) => (
            <div key={stat.label} className="bg-background px-5 py-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-3xl tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted">{stat.hint}</p>
            </div>
          ))}
        </div>

        <IncomeDisclaimer className="mt-6 max-w-3xl" />

        <section className="mt-16">
          <h2 className="font-display text-3xl tracking-tight">
            Month by month
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Income, new partners, patches sold, and keyword performance for each
            month.
          </p>

          <div className="mt-10 space-y-10">
            {monthlyJourney.map((month) => (
              <article
                key={month.id}
                id={month.id}
                className="border-t border-line pt-10"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-2xl tracking-tight">
                    {month.monthLabel}
                  </h3>
                  <p className="font-display text-2xl text-accent">
                    {formatMyr(month.incomeMyr)}
                  </p>
                </div>
                <p className="mt-3 max-w-2xl text-muted">{month.highlight}</p>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { label: "Joined under me", value: month.newJoins },
                    { label: "Patches sold", value: month.patchesSold },
                    { label: "Customers", value: month.customers },
                    { label: "Conversations", value: month.conversations },
                    {
                      label: "Articles published",
                      value: month.articlesPublished,
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-display text-2xl">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        <th className="pb-3 pr-4 font-semibold">Keyword</th>
                        <th className="pb-3 pr-4 font-semibold">Leads</th>
                        <th className="pb-3 font-semibold">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {month.topKeywords.map((kw) => (
                        <tr key={kw.keyword} className="border-b border-line">
                          <td className="py-3 pr-4">{kw.keyword}</td>
                          <td className="py-3 pr-4">{kw.leads}</td>
                          <td className="py-3">{kw.joins}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 max-w-2xl border border-line bg-band p-6 sm:p-8">
          <h2 className="font-display text-2xl tracking-tight">
            Want results like this?
          </h2>
          <p className="mt-2 text-muted">
            Learn the weekly sprint and SEO system, then enroll under my
            referral on the official LifeWave platform.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/playbook"
              className="inline-flex border border-foreground/20 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:border-accent hover:text-accent"
            >
              Read the Playbook
            </Link>
            <Link
              href="/join"
              className="inline-flex bg-foreground px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-background hover:bg-accent"
            >
              Join my team
            </Link>
          </div>
        </section>

        <div className="mt-10 max-w-3xl space-y-3">
          <IncomeDisclaimer />
          <PartnerDisclaimer />
        </div>
      </div>

      <JoinCTA />
    </>
  );
}
