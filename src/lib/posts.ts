import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";
import {
  categories,
  getCategory,
  isCategorySlug,
  type CategorySlug,
} from "./categories";

const contentDir = path.join(process.cwd(), "content", "posts");

const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  category: z.string(),
  author: z.string().default("Muaz Poh"),
  image: z.string().optional(),
  featured: z.boolean().optional().default(false),
  draft: z.boolean().optional().default(false),
});

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: CategorySlug;
  categoryLabel: string;
  author: string;
  image?: string;
  featured: boolean;
  readingTime: string;
  href: string;
};

export type Post = PostMeta & {
  content: string;
};

function ensureContentDir() {
  if (!fs.existsSync(/*turbopackIgnore: true*/ contentDir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ contentDir, { recursive: true });
  }
}

function parsePostFile(filePath: string): Post | null {
  const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);

  if (!parsed.success) {
    console.warn(`Invalid frontmatter in ${filePath}`, parsed.error.flatten());
    return null;
  }

  const fm = parsed.data;
  if (fm.draft) return null;
  if (!isCategorySlug(fm.category)) {
    console.warn(`Unknown category "${fm.category}" in ${filePath}`);
    return null;
  }

  const slug = path.basename(filePath, path.extname(filePath));
  const categoryMeta = getCategory(fm.category)!;
  const stats = readingTime(content);

  return {
    slug,
    title: fm.title,
    description: fm.description,
    date: fm.date.toISOString(),
    category: fm.category,
    categoryLabel: categoryMeta.label,
    author: fm.author,
    image: fm.image,
    featured: fm.featured,
    readingTime: stats.text,
    href: `/journal/${fm.category}/${slug}`,
    content,
  };
}

function collectMdxFiles(dir: string): string[] {
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) return [];
  const entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, {
    withFileTypes: true,
  });
  const files: string[] = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMdxFiles(full));
    } else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
      files.push(full);
    }
  }

  return files;
}

export function getAllPosts(): PostMeta[] {
  ensureContentDir();
  const files = collectMdxFiles(contentDir);

  return files
    .map(parsePostFile)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .map(({ content: _content, ...meta }) => meta);
}

export function getPostsByCategory(category: CategorySlug): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getFeaturedPost(): PostMeta | undefined {
  const posts = getAllPosts();
  return posts.find((p) => p.featured) ?? posts[0];
}

export function getLatestPosts(limit = 5, excludeSlug?: string): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== excludeSlug)
    .slice(0, limit);
}

export function getRelatedPosts(
  category: CategorySlug,
  slug: string,
  limit = 3,
): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.category === category && p.slug !== slug)
    .slice(0, limit);
}

export function getPost(category: string, slug: string): Post | null {
  if (!isCategorySlug(category)) return null;

  const candidates = [
    path.join(contentDir, category, `${slug}.mdx`),
    path.join(contentDir, category, `${slug}.md`),
    path.join(contentDir, `${slug}.mdx`),
    path.join(contentDir, `${slug}.md`),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
      const post = parsePostFile(filePath);
      if (post && post.category === category) return post;
    }
  }

  return null;
}

export function getAllCategorySlugs() {
  return categories.map((c) => c.slug);
}
