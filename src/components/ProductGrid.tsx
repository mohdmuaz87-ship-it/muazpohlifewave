import Image from "next/image";
import { products, type Product } from "@/lib/products";
import { siteConfig } from "@/lib/site";

type Props = {
  items?: Product[];
  limit?: number;
};

export function ProductGrid({ items = products, limit }: Props) {
  const list = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((product) => (
        <article key={product.slug} className="group">
          <div className="relative aspect-[4/3] overflow-hidden bg-band">
            <Image
              src={product.image}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            {product.category}
          </p>
          <h3 className="mt-1 font-display text-2xl tracking-tight">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-muted">{product.tagline}</p>
          <a
            href={siteConfig.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground underline-offset-4 hover:text-accent hover:underline"
          >
            Shop on LifeWave →
          </a>
        </article>
      ))}
    </div>
  );
}
