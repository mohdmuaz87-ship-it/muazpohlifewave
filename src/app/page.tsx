import Link from "next/link";
import { EventsSection } from "@/components/EventsSection";
import { FeaturedStory } from "@/components/FeaturedStory";
import { JoinCTA } from "@/components/JoinCTA";
import { JourneySnapshot } from "@/components/JourneySnapshot";
import { LatestSidebar } from "@/components/LatestSidebar";
import { ProductGrid } from "@/components/ProductGrid";
import { getFeaturedPost, getLatestPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedPost();
  const latest = getLatestPosts(4, featured?.slug);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 sm:pt-14">
        <h1 className="text-center font-display text-4xl tracking-tight sm:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">
          {siteConfig.tagline}
        </p>
      </section>

      {featured ? (
        <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <FeaturedStory post={featured} />
          <LatestSidebar posts={latest} />
        </section>
      ) : null}

      <JourneySnapshot />

      <EventsSection />

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-4xl lowercase tracking-tight">
                products
              </h2>
              <p className="mt-2 text-muted">
                LifeWave phototherapy & wellness — shop via my official referral
                link.
              </p>
            </div>
            <Link
              href="/products"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent"
            >
              Shop all →
            </Link>
          </div>
          <ProductGrid limit={3} />
        </div>
      </section>

      <JoinCTA />
    </>
  );
}
