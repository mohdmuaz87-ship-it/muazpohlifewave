import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { categories } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Weekly recruiting tasks, success stories, commission reports, marketing and succession playbooks for LifeWave Brand Partners.",
};

export default function JournalPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Journey
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          Journal
        </h1>
        <p className="mt-3 text-muted">
          The living playbook — tasks, stories, and systems your team can
          replicate with SEO.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-line pb-6">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/journal/${c.slug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-accent"
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.href} post={post} />
        ))}
      </div>
    </div>
  );
}
