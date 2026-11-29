import type { Metadata } from "next";
import { PartnerDisclaimer } from "@/components/PartnerDisclaimer";
import { ProductGrid } from "@/components/ProductGrid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore LifeWave phototherapy patches and wellness products. Shop through my official Brand Partner referral link.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Shop
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          Products
        </h1>
        <p className="mt-3 text-muted">
          LifeWave wellness technology — patches, nutrition, and more. Checkout
          happens on the official LifeWave store via my referral link.
        </p>
        <a
          href={siteConfig.shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex bg-foreground px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-background hover:bg-accent"
        >
          Open LifeWave Shop
        </a>
      </header>

      <div className="mt-14">
        <ProductGrid />
      </div>

      <div className="mt-14 max-w-3xl border-t border-line pt-8">
        <PartnerDisclaimer />
      </div>
    </div>
  );
}
