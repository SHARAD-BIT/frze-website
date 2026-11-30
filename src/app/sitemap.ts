import type { MetadataRoute } from "next";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { getBlogPosts } from "@/lib/frze-api";

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

const STATIC_ROUTES: Array<Omit<Entry, "url"> & { path: string }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/how-it-works", changeFrequency: "monthly", priority: 0.9 },
  { path: "/join-us", changeFrequency: "monthly", priority: 0.9 },
  { path: "/download", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/safety", changeFrequency: "monthly", priority: 0.7 },
  { path: "/help", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/community-guidelines", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/delete-account", changeFrequency: "yearly", priority: 0.3 },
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
    blogEntries = posts.map((post) => {
      const date = new Date(post.publishedAt);
      return {
        url: `${base}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: Number.isNaN(date.getTime()) ? undefined : date,
        changeFrequency: "monthly",
        priority: 0.6,
      };
    });
  } catch {
    // Blog source unavailable — still return the static pages.
  }

  return [...staticEntries, ...blogEntries];
}
