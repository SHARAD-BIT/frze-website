import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { getBlogPosts } from "@/lib/frze-api";
import { BlogIndex, type BlogIndexPost } from "@/components/sections/BlogIndex";
import { GetAppBand } from "@/components/sections/GetAppBand";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  openGraph: openGraphFor("/blog"),
  title: "Articles",
  description:
    "Practical articles from Frze on dating clarity, moving on from a breakup and relationship decisions, plus how 1-on-1 advice sessions work.",
};

export const revalidate = 120;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * "2026-12-09" -> "9 December 2026". Reads the digits straight from the string,
 * so the result never depends on the server's locale or timezone.
 */
function formatPostDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return value;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export default async function BlogPage() {
  const { posts } = await getBlogPosts();

  // Newest first. ISO dates sort correctly as plain strings.
  const indexPosts: BlogIndexPost[] = [...posts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      readTime: post.readTime,
      publishedAt: post.publishedAt.slice(0, 10),
      dateLabel: formatPostDate(post.publishedAt),
      bannerUrl: post.bannerUrl,
    }));

  return (
    <>
      <section className="wrap pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="max-w-3xl">
          <h1 className="h-display">Articles</h1>
          <p className="lead mt-6">
            Practical writing on dating clarity, breakups and relationships, for when you are
            working out what to do next.
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          <BlogIndex posts={indexPosts} />
        </div>
      </section>

      <GetAppBand />
    </>
  );
}
