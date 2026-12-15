"use client";

import React, { useId, useMemo, useState } from "react";
import { Minus, Plus, Search, X } from "lucide-react";
import { ArrowLink } from "@/components/ui/Primitives";
import type { FaqCategory } from "@/lib/faq-data";

/**
 * Searchable FAQ for the help page: a live search over question and answer
 * text, a subject filter, and an accordion. While a search is active the
 * matching answers are shown open, so the matched words are visible.
 */

const terms = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return <>{text}</>;
  const pattern = [...words].sort((a, b) => b.length - a.length).map(escapeRegExp).join("|");
  const parts = text.split(new RegExp(`(${pattern})`, "ig"));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-[3px] bg-[var(--coral)]/25 px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function FaqSearch({ categories }: { categories: FaqCategory[] }) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  // Items the visitor has toggled away from the default (closed normally, open while searching).
  const [toggled, setToggled] = useState<Set<string>>(new Set());

  const words = useMemo(() => terms(query), [query]);
  const searching = words.length > 0;

  const indexed = useMemo(
    () =>
      categories.map((cat) => ({
        ...cat,
        items: cat.items.map((item, i) => ({
          ...item,
          id: `${cat.id}-${i}`,
          haystack: `${item.q} ${item.a}`.toLowerCase(),
        })),
      })),
    [categories]
  );

  // Categories with only the questions that match the search (subject filter not applied yet).
  const matched = useMemo(
    () =>
      indexed.map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => words.every((w) => item.haystack.includes(w))),
      })),
    [indexed, words]
  );

  const total = indexed.reduce((n, cat) => n + cat.items.length, 0);
  const matchedTotal = matched.reduce((n, cat) => n + cat.items.length, 0);
  const groups = matched.filter((cat) => (category === "all" || cat.id === category) && cat.items.length > 0);
  const shown = groups.reduce((n, cat) => n + cat.items.length, 0);
  const activeTitle = indexed.find((cat) => cat.id === category)?.title;

  const updateQuery = (next: string) => {
    if ((terms(next).length > 0) !== searching) setToggled(new Set());
    setQuery(next);
  };

  const toggle = (id: string) =>
    setToggled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const plural = (n: number) => `${n} question${n === 1 ? "" : "s"}`;
  const status = searching
    ? `${plural(shown)} ${shown === 1 ? "matches" : "match"} “${query.trim()}”${activeTitle ? ` in ${activeTitle}` : ""}`
    : `${plural(shown)}${activeTitle ? ` in ${activeTitle}` : ""}`;

  const tabs = [
    { id: "all", title: "All", count: searching ? matchedTotal : total },
    ...matched.map((cat) => ({ id: cat.id, title: cat.title, count: cat.items.length })),
  ];

  return (
    <div>
      <div className="max-w-3xl">
        <label htmlFor={`${uid}-search`} className="block text-sm font-semibold text-[var(--text)]">
          Search the questions
        </label>
        <div className="relative mt-2">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            id={`${uid}-search`}
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="refund, recorded, rate..."
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-none border-0 border-b-2 border-[var(--text)] bg-transparent py-3 pl-8 pr-11 font-[family-name:var(--font-display)] text-2xl text-[var(--text)] placeholder:text-[var(--text-muted)] placeholder:opacity-60 focus:border-[var(--accent)] sm:text-3xl [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery("")}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Subject filter: toggle buttons drawn as an underlined tab row */}
      <div className="no-scrollbar relative -mx-5 mt-10 overflow-x-auto px-5 py-1 sm:-mx-1 sm:px-1">
        <div
          role="group"
          aria-label="Filter questions by subject"
          className="flex min-w-max gap-x-7 border-b border-[var(--border)]"
        >
          {tabs.map((tab) => {
            const on = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(tab.id)}
                className={`-mb-px cursor-pointer whitespace-nowrap border-b-2 pb-3 pt-2 text-sm font-semibold transition-colors ${
                  on
                    ? "border-[var(--accent)] text-[var(--text)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {tab.title}
                <span className="ml-1.5 text-xs font-normal tabular-nums text-[var(--text-muted)]">
                  {tab.count}
                  <span className="sr-only"> questions</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" className="mt-5 text-sm text-[var(--text-muted)]">
        {status}
      </p>

      {shown === 0 ? (
        <div className="mt-8 border-t border-[var(--border)] py-12">
          <p className="h-sub">
            {searching ? <>Nothing matches &ldquo;{query.trim()}&rdquo;</> : "No questions here yet"}
            {activeTitle ? ` in ${activeTitle}` : ""}.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--text-muted)]">
            Try a different word, or send your question to the Frze team and we will reply by email.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowLink href="/contact">Ask us on the contact page</ArrowLink>
            {category !== "all" && matchedTotal > 0 && (
              <button
                type="button"
                onClick={() => setCategory("all")}
                className="cursor-pointer text-sm font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                Show the {plural(matchedTotal)} found in other subjects
              </button>
            )}
            {searching && (
              <button
                type="button"
                onClick={() => updateQuery("")}
                className="cursor-pointer text-sm font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                Clear the search
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {groups.map((cat) => (
            <section
              key={cat.id}
              aria-labelledby={`${uid}-${cat.id}`}
              className="grid gap-x-10 gap-y-2 border-t border-[var(--border)] py-9 lg:grid-cols-12 lg:py-12"
            >
              <h2 id={`${uid}-${cat.id}`} className="h-sub lg:col-span-4">
                {cat.title}
              </h2>
              <div className="lg:col-span-8">
                {cat.items.map((item) => {
                  const open = searching ? !toggled.has(item.id) : toggled.has(item.id);
                  const buttonId = `${uid}-${item.id}-q`;
                  const panelId = `${uid}-${item.id}-a`;
                  return (
                    <div key={item.id} className="border-b border-[var(--border)] last:border-b-0">
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => toggle(item.id)}
                          className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left text-base font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] sm:text-lg"
                        >
                          <span>
                            <Highlight text={item.q} words={words} />
                          </span>
                          <span aria-hidden="true" className="mt-1 shrink-0 text-[var(--text-muted)]">
                            {open ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                          </span>
                        </button>
                      </h3>
                      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="pb-7 sm:pr-12">
                        <p className="leading-relaxed text-[var(--text-muted)]">
                          <Highlight text={item.a} words={words} />
                        </p>
                        {item.link && (
                          <ArrowLink href={item.link.href} className="mt-4 text-sm">
                            {item.link.label}
                          </ArrowLink>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
