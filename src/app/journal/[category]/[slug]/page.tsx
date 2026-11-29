import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { notFound } from "next/navigation";
import { CategoryTag } from "@/components/CategoryTag";
import { JoinCTA } from "@/components/JoinCTA";
import { MdxContent } from "@/components/MdxContent";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PostCard } from "@/components/PostCard";
import { isCategorySlug } from "@/lib/categories";
import {
  getAllPosts,
  getPost,
  getRelatedPosts,
} from "@/lib/posts";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  if (!isCategorySlug(category)) notFound();

  const post = getPost(category, slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.category, post.slug, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    image: post.image,
    mainEntityOfPage: `${siteConfig.url}${post.href}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <CategoryTag category={post.category} label={post.categoryLabel} />
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-muted">
            By {post.author} · {format(new Date(post.date), "MMMM d, yyyy")} ·{" "}
            {post.readingTime}
          </p>
        </div>

        {post.image ? (
          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-4xl overflow-hidden bg-band">
            <Image
              src={post.image}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
        ) : null}
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_280px]">
        <div>
          <MdxContent source={post.content} />
          <JoinCTA variant="inline" />
          <p className="text-sm text-muted">
            Income and results vary. Examples are educational, not guarantees.{" "}
            <Link href="/join" className="text-accent underline-offset-2 hover:underline">
              Join as a Brand Partner
            </Link>
            .
          </p>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <NewsletterForm compact />
          {related.length > 0 ? (
            <div>
              <p className="border-b border-foreground pb-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                Related
              </p>
              <ul className="mt-4 space-y-6">
                {related.map((item) => (
                  <li key={item.href}>
                    <PostCard post={item} showImage={false} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
