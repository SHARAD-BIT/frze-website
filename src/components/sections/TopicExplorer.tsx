"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { TOPICS } from "@/lib/frze-data";
import { ArrowLink } from "@/components/ui/Primitives";

/** Pick a topic on the left, see the questions callers bring on the right. */
export function TopicExplorer() {
  const [activeId, setActiveId] = useState(TOPICS[0].id);
  const active = TOPICS.find((t) => t.id === activeId) ?? TOPICS[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <ul className="border-t border-[var(--border)] lg:col-span-5" role="tablist" aria-label="Topics" aria-orientation="vertical">
        {TOPICS.map((t, i) => {
          const on = t.id === activeId;
          return (
            <li key={t.id} className="border-b border-[var(--border)]">
              <button
                type="button"
                role="tab"
                id={`topic-tab-${t.id}`}
                aria-selected={on}
                aria-controls="topic-panel"
                onClick={() => setActiveId(t.id)}
                className={`group flex w-full cursor-pointer items-center gap-4 py-3.5 text-left transition-colors ${
                  on ? "text-[var(--accent)]" : "text-[var(--text)] hover:text-[var(--accent)]"
                }`}
              >
                <span className="w-6 text-xs tabular-nums text-[var(--text-muted)]">{String(i + 1).padStart(2, "0")}</span>
                <span className={`flex-1 text-base sm:text-lg ${on ? "font-semibold" : "font-medium"}`}>{t.label}</span>
                <ArrowRight className={`h-4 w-4 transition-all ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`} />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="lg:col-span-7">
        <div
          key={active.id}
          id="topic-panel"
          role="tabpanel"
          aria-labelledby={`topic-tab-${active.id}`}
          className="fade-in lg:sticky lg:top-28"
        >
          <h3 className="h-sub">{active.label}</h3>
          <p className="lead mt-3">{active.about}</p>
          <p className="mt-9 text-sm font-semibold text-[var(--text)]">Questions callers bring to a guide</p>
          <ul className="mt-3">
            {active.questions.map((q) => (
              <li
                key={q}
                className="border-t border-[var(--border)] py-4 font-[family-name:var(--font-display)] text-xl italic leading-snug text-[var(--text)] last:border-b sm:text-2xl"
              >
                &ldquo;{q}&rdquo;
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ArrowLink href="/how-it-works">See how a session on this works</ArrowLink>
          </div>
        </div>
      </div>
    </div>
  );
}
