import Image from "next/image";
import Link from "next/link";
import { events } from "@/lib/events";
import { siteConfig } from "@/lib/site";

export function EventsSection() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="text-4xl font-semibold lowercase tracking-[-0.04em] text-[#0f2744] sm:text-5xl">
            events
          </h2>
          <Link
            href="/events"
            className="pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f2744] hover:text-accent"
          >
            View all events
          </Link>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h3 className="max-w-xl text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0f2744] sm:text-[42px]">
              Train with the team. Duplicate the system.
            </h3>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">
              Live workshops and experience nights built for LifeWave Brand
              Partners under {siteConfig.author.name} — recruiting labs, SEO
              lead systems, and product education you can teach.
            </p>
          </div>

          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#e0f2fe] px-4 py-2">
              <div className="flex -space-x-2">
                {events[0]?.hosts.slice(0, 4).map((host) => (
                  <span
                    key={host.name}
                    className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#e0f2fe]"
                  >
                    <Image
                      src={host.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="32px"
                    />
                  </span>
                ))}
              </div>
              <span className="text-[13px] font-medium text-[#0c4a6e]">
                Growing partner community
              </span>
            </div>

            <ul className="space-y-3 text-[14px] text-[#334155]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-[#0f2744]" aria-hidden>
                  ✓
                </span>
                Teachable sessions your downline can repeat
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-[#0f2744]" aria-hidden>
                  ✓
                </span>
                Led by active Brand Partners, not theory only
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-[#0f2744]" aria-hidden>
                  ✓
                </span>
                Focused on SEO leads, recruiting, and product care
              </li>
            </ul>
          </div>
        </div>

        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:justify-center md:gap-7 md:overflow-visible md:px-0 md:pb-0">
          {events.map((event) => (
            <article
              key={event.slug}
              className="flex w-[78vw] max-w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-[#d4d4d8] bg-white md:w-full md:min-h-[620px]"
            >
              <div
                className="grid h-[140px] w-full"
                style={{
                  backgroundColor: event.accentSoft,
                  gridTemplateColumns: `repeat(${Math.min(event.hosts.length, 5)}, minmax(0, 1fr))`,
                }}
              >
                {event.hosts.slice(0, 5).map((host) => (
                  <div
                    key={`${event.slug}-${host.name}`}
                    className="relative h-full w-full overflow-hidden"
                  >
                    <Image
                      src={host.image}
                      alt={host.name}
                      fill
                      className="object-cover object-top"
                      sizes="70px"
                    />
                  </div>
                ))}
              </div>

              <div
                className="px-4 py-3 text-white"
                style={{ backgroundColor: event.accent }}
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.12em] opacity-80">
                  {siteConfig.shortName}
                </p>
                <p className="mt-1 text-[16px] font-semibold tracking-[-0.02em]">
                  {event.shortTitle}
                </p>
              </div>

              <div className="flex flex-1 flex-col px-4 py-6">
                <h4 className="text-[22px] font-semibold lowercase leading-tight tracking-[-0.03em] text-[#0f2744]">
                  {event.title}
                </h4>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  {event.description}
                </p>

                <dl className="mt-auto space-y-4 border-t border-line pt-6 text-[13px]">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Sessions
                    </dt>
                    <dd className="mt-1 text-[#0f2744]">{event.format}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Length
                    </dt>
                    <dd className="mt-1 text-[#0f2744]">{event.length}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      For
                    </dt>
                    <dd className="mt-1 text-[#0f2744]">{event.level}</dd>
                  </div>
                </dl>

                <Link
                  href={event.href}
                  className="mt-6 inline-flex text-[12px] font-semibold uppercase tracking-[0.14em] transition hover:opacity-80"
                  style={{ color: event.accent }}
                >
                  Reserve seat →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
