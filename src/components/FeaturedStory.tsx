import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import type { PostMeta } from "@/lib/posts";
import { CategoryTag } from "./CategoryTag";

type Props = {
  post: PostMeta;
};

export function FeaturedStory({ post }: Props) {
  return (
    <article className="animate-fade-up">
      <Link href={post.href} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden bg-band">
          {post.image ? (
            <Image
              src={post.image}
              alt=""
              fill
              priority
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-accent-soft to-band" />
          )}
        </div>
      </Link>

      <div className="mt-5">
        <CategoryTag category={post.category} label={post.categoryLabel} />
        <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
          <Link href={post.href} className="hover:text-accent">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 max-w-2xl text-muted">{post.description}</p>
        <p className="mt-3 text-sm text-muted">
          By {post.author} · {format(new Date(post.date), "MMM d, yyyy")} ·{" "}
          {post.readingTime}
        </p>
      </div>
    </article>
  );
}
