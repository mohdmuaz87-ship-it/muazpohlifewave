import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import type { PostMeta } from "@/lib/posts";
import { CategoryTag } from "./CategoryTag";

type Props = {
  post: PostMeta;
  showImage?: boolean;
};

export function PostCard({ post, showImage = true }: Props) {
  return (
    <article className="group">
      {showImage ? (
        <Link href={post.href} className="block">
          <div className="relative mb-4 aspect-[16/10] overflow-hidden bg-band">
            {post.image ? (
              <Image
                src={post.image}
                alt=""
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-accent-soft to-band" />
            )}
          </div>
        </Link>
      ) : null}

      <CategoryTag category={post.category} label={post.categoryLabel} />
      <h3 className="mt-1.5 font-display text-2xl leading-snug tracking-tight">
        <Link href={post.href} className="hover:text-accent">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-muted line-clamp-2">{post.description}</p>
      <p className="mt-2 text-xs text-muted">
        {format(new Date(post.date), "MMM d, yyyy")} · {post.readingTime}
      </p>
    </article>
  );
}
