import type { Metadata } from "next";
import Link from "next/link";
import { JoinCTA } from "@/components/JoinCTA";
import { categories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Playbook",
  description:
    "Muaz Poh's Lifewave Brand Partner playbook — keyword research, article templates, weekly tasks, and succession habits for SEO leads.",
};

const steps = [
  {
    title: "Choose one keyword problem",
    body: "Pick a phrase your ideal partner or customer already searches — local wellness business, recruiting without pressure, product education.",
  },
  {
    title: "Write with the Muaz Poh template",
    body: "Hook → teach one process → checklist → CTA to Join and Shop. Keep medical claims out; stay in lifestyle and business education.",
  },
  {
    title: "Publish on a weekly cadence",
    body: "Same day each week. Consistency trains your team and Google. Use categories so agents know where to browse.",
  },
  {
    title: "Convert with conversations",
    body: "Content opens doors. Five quality conversations close loops. Log objections and update next week’s post.",
  },
  {
    title: "Teach one person the same outline",
    body: "Succession starts when a partner can run the sprint and publish without you. That is how downlines compound.",
  },
];

export default function PlaybookPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Playbook
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
            How agents replicate SEO leads
          </h1>
          <p className="mt-3 text-muted">
            A repeatable system: keyword → article template → weekly task post →
            CTA. Teach it once. Run it forever.
          </p>
        </header>

        <ol className="mt-14 space-y-10">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-3 border-t border-line pt-8 md:grid-cols-[100px_1fr]"
            >
              <span className="font-display text-4xl text-accent/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-2xl tracking-tight">
                  {step.title}
                </h2>
                <p className="mt-2 max-w-2xl text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-16">
          <h2 className="font-display text-3xl tracking-tight">
            Browse the journal by system
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/journal/${c.slug}`}
                className="border border-line p-5 transition hover:border-accent"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {c.label}
                </p>
                <p className="mt-2 text-sm text-muted">{c.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 max-w-2xl border border-line bg-band p-6 sm:p-8">
          <h2 className="font-display text-2xl">Weekly task template</h2>
          <p className="mt-2 text-sm text-muted">
            Agents can copy this outline into their own site or notes:
          </p>
          <pre className="mt-4 overflow-x-auto bg-background p-4 text-xs leading-relaxed text-foreground">
{`# Weekly Sprint — [Date]

## Conversations (5)
- 

## Follow-ups (2)
- 

## SEO post
- Keyword:
- Title:
- CTA: Join + Shop

## Team teach (1 thing)
- `}
          </pre>
          <Link
            href="/journal/weekly-tasks/recruiting-sprint-five-conversations"
            className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent"
          >
            See a live example →
          </Link>
        </section>
      </div>

      <JoinCTA />
    </>
  );
}
