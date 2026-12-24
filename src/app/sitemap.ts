import type { MetadataRoute } from "next";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { getBlogPosts } from "@/lib/frze-api";

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/**
 * `lastModified` is the day the page's own content last changed (YYYY-MM-DD).
 * Bump it when you edit that page. Do not replace it with `new Date()`: a lastmod
 * that moves on every fetch tells Google nothing, and it stops trusting the field.
 */
const STATIC_ROUTES: Array<Omit<Entry, "url" | "lastModified"> & { path: string; lastModified: string }> = [
  { path: "/", lastModified: "2026-12-24", changeFrequency: "weekly", priority: 1 },
  { path: "/how-it-works", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.9 },
  { path: "/join-us", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.9 },
  { path: "/download", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
  { path: "/safety", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
  { path: "/help", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", lastModified: "2026-12-15", changeFrequency: "weekly", priority: 0.7 },
  { path: "/community-guidelines", lastModified: "2026-12-15", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", lastModified: "2026-12-21", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-12-15", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-policy", lastModified: "2026-12-15", changeFrequency: "yearly", priority: 0.3 },
  { path: "/delete-account", lastModified: "2026-12-15", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = FRZE_CONFIG.siteUrl.replace(/\/$/, "");

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, ...rest }) => ({
    url: path === "/" ? `${base}/` : `${base}${path}`,
    ...rest,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const { posts } = await getBlogPosts();
    let newestPost = 0;
    blogEntries = posts.map((post) => {
      const date = new Date(post.publishedAt);
      const valid = !Number.isNaN(date.getTime());
      if (valid) newestPost = Math.max(newestPost, date.getTime());
      return {
        url: `${base}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: valid ? date : undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      };
    });

    // The blog index changes whenever a post is published, so it follows the newest one.
    const blogIndex = staticEntries.find((entry) => entry.url === `${base}/blog`);
    if (blogIndex && newestPost > new Date(blogIndex.lastModified ?? 0).getTime()) {
      blogIndex.lastModified = new Date(newestPost);
    }
  } catch {
    // Blog source unavailable — still return the static pages.
  }

  return [...staticEntries, ...blogEntries];
}
