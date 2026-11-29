import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const posts = getAllPosts();

  const newestPostDate =
    posts[0]?.date !== undefined ? new Date(posts[0].date) : undefined;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/my-journey",
    "/journal",
    "/events",
    "/products",
    "/join",
    "/about",
    "/playbook",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: newestPostDate,
    changeFrequency: path === "" || path === "/journal" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${base}/journal/${c.slug}`,
    lastModified: newestPostDate,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${base}${post.href}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}
