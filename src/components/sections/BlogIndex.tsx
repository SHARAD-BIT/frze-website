"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/Primitives";

/** What the index needs from a post. Dates arrive already formatted by the server page. */
export interface BlogIndexPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  /** Raw `YYYY-MM-DD` value, used for the <time> element. */
  publishedAt: string;
  /** Reader-facing date, e.g. "9 December 2026". */
  dateLabel: string;
  bannerUrl: string | null;
}

const ALL = "all";

function Meta({ post, className = "" }: { post: BlogIndexPost; className?: string }) {
  return (
    <p className={`text-sm text-[var(--text-muted)] ${className}`}>
      <time dateTime={post.publishedAt}>{post.dateLabel}</time>
      <span aria-hidden="true"> · </span>
      {post.readTime}
      <span aria-hidden="true"> · </span>
      {post.category}
    </p>
  );
}

/** Blog index: category filter, the newest post as the lead story, the rest as ruled rows. */
export function BlogIndex({ posts }: { posts: BlogIndexPost[] }) {
  const [active, setActive] = useState<string>(ALL);

  const categories = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
  const visible = active === ALL ? posts : posts.filter((p) => p.category === active);
  const [lead, ...rest] = visible;
  const showFilter = categories.length > 1;

  const filterButton = (value: string, label: string) => {
    const isActive = active === value;
    return (
      <button
        key={value}
        type="button"
        aria-pressed={isActive}
        onClick={() => setActive(value)}
        className={`-mb-px cursor-pointer border-b-2 py-3 text-left text-[0.95rem] transition-colors ${
          isActive
            ? "border-[var(--accent)] font-semibold text-[var(--text)]"
            : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      {showFilter ? (
        <div className="flex flex-wrap items-end justify-between gap-x-8 border-b border-[var(--border)]">
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-x-7"
          >
            {filterButton(ALL, "All")}
            {categories.map((c) => filterButton(c, c))}
          </div>
          <p aria-live="polite" className="py-3 text-sm text-[var(--text-muted)]">
            {visible.length} {visible.length === 1 ? "article" : "articles"}
          </p>
        </div>
      ) : (
        <div className="rule" />
      )}

      {!lead ? (
        <p className="py-14 text-[var(--text-muted)]">
          {posts.length === 0
            ? "No articles have been published yet."
            : "There are no articles in this category yet."}
        </p>
      ) : (
        <div key={active} className="fade-in">
          <article className="grid gap-x-12 gap-y-6 py-10 sm:py-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {lead.bannerUrl && (
                <img
                  src={lead.bannerUrl}
                  alt=""
                  className="mb-8 aspect-[16/9] w-full rounded-lg border border-[var(--border)] object-cover"
                />
              )}
              <h2 className="h-section">
                <Link
                  href={`/blog/${lead.slug}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {lead.title}
                </Link>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="lead">{lead.excerpt}</p>
              <Meta post={lead} className="mt-5" />
              <ArrowLink href={`/blog/${lead.slug}`} className="mt-6">
                Read the article
              </ArrowLink>
            </div>
          </article>

          {rest.length > 0 && (
            <ul>
              {rest.map((post) => (
                <li key={post.id} className="rule">
                  <article className="group relative grid gap-x-12 gap-y-2 py-7 lg:grid-cols-12 lg:items-baseline">
                    <div className="lg:col-span-8">
                      <h2 className="h-sub">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--accent)]"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2 max-w-2xl text-[var(--text-muted)]">{post.excerpt}</p>
                    </div>
                    <Meta post={post} className="lg:col-span-4 lg:text-right" />
                  </article>
                </li>
              ))}
            </ul>
          )}
          <div className="rule" />
        </div>
      )}
    </div>
  );
}
