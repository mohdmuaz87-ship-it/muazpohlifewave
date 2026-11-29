import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import {
  categories,
  getCategory,
  isCategorySlug,
} from "@/lib/categories";
import { getPostsByCategory } from "@/lib/posts";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategory(category);
  if (!meta) return {};

  return {
    title: meta.label,
    description: meta.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound();

  const meta = getCategory(category)!;
  const posts = getPostsByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Journal
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          {meta.label}
        </h1>
        <p className="mt-3 text-muted">{meta.description}</p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-12 text-muted">Posts coming soon.</p>
      ) : (
        <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.href} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
