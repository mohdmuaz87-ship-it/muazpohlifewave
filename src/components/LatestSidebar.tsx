import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { CategoryTag } from "./CategoryTag";

type Props = {
  posts: PostMeta[];
  title?: string;
};

export function LatestSidebar({ posts, title = "Latest" }: Props) {
  return (
    <aside className="animate-fade-up-delay">
      <div className="flex items-baseline justify-between border-b border-foreground pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">
          {title}
        </p>
        <Link
          href="/journal"
          className="text-xs text-muted hover:text-accent"
        >
          All stories
        </Link>
      </div>

      <ul className="divide-y divide-line">
        {posts.map((post) => (
          <li key={post.href} className="py-5">
            <CategoryTag category={post.category} label={post.categoryLabel} />
            <h3 className="mt-1.5 font-display text-xl leading-snug tracking-tight">
              <Link href={post.href} className="hover:text-accent">
                {post.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted">By {post.author}</p>
          </li>
        ))}
      </ul>

      <Link
        href="/journal"
        className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent hover:opacity-80"
      >
        View all stories →
      </Link>
    </aside>
  );
}
