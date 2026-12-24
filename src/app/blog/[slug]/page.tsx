import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/frze-api";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { openGraphFor } from "@/lib/seo";
import { ArrowLink } from "@/components/ui/Primitives";
import { GetAppBand } from "@/components/sections/GetAppBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  const path = post ? `/blog/${encodeURIComponent(post.slug)}` : undefined;
  return {
    title: post?.title || "Article",
    description: post?.excerpt,
    alternates: path ? { canonical: path } : undefined,
    openGraph: path ? openGraphFor(path) : undefined,
  };
}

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

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const canonicalUrl = `${FRZE_CONFIG.siteUrl.replace(/\/+$/, "")}/blog/${encodeURIComponent(post.slug)}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: FRZE_CONFIG.brandName },
    publisher: { "@type": "Organization", name: FRZE_CONFIG.brandName },
    mainEntityOfPage: canonicalUrl,
    ...(post.bannerUrl ? { image: post.bannerUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="wrap pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/blog" className="link-arrow text-sm">
              <ArrowLeft className="h-4 w-4" />
              All articles
            </Link>
          </div>

          <div className="lg:col-span-9">
            <header className="max-w-3xl">
              <h1 className="h-section">{post.title}</h1>
              <p className="mt-6 text-sm text-[var(--text-muted)]">
                {post.author}
                <span aria-hidden="true"> · </span>
                <time dateTime={post.publishedAt.slice(0, 10)}>
                  {formatPostDate(post.publishedAt)}
                </time>
                <span aria-hidden="true"> · </span>
                {post.readTime}
              </p>
            </header>

            {post.bannerUrl && (
              <img
                src={post.bannerUrl}
                alt=""
                className="mt-10 aspect-[16/9] w-full max-w-3xl rounded-lg border border-[var(--border)] object-cover"
              />
            )}

            {/* 40rem at this text size is roughly 65 to 70 characters per line. */}
            <div className="rule mt-10 max-w-[40rem] space-y-6 pt-10 text-[1.0625rem] leading-[1.75] text-[var(--text)] sm:text-lg sm:leading-[1.75]">
              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "text-[1.1875rem] leading-[1.65] sm:text-xl" : undefined}
                >
                  {para}
                </p>
              ))}
            </div>

            <section className="rule mt-16 max-w-[40rem] pt-10">
              <h2 className="h-sub">Want to talk this through with a guide?</h2>
              <p className="mt-4 text-[var(--text-muted)]">
                On Frze you pick what you need help with, choose a guide, and have a private
                1-on-1 advice session by voice or video call, paying only for the minutes it runs.
              </p>
              <ArrowLink href="/how-it-works" className="mt-6">
                See how a session works
              </ArrowLink>
            </section>
          </div>
        </div>
      </article>

      <GetAppBand secondary={{ href: "/blog", label: "Read more articles" }} />
    </>
  );
}
