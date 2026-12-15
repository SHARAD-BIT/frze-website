"use client";

import React, { useState } from "react";
import { ArrowLeft, Check, Globe, Search, Smile, Tag, X, type LucideIcon } from "lucide-react";
import { LANGUAGES, SITUATIONS, TOPICS } from "@/lib/frze-data";
import { CORAL } from "./phone";

export interface Filters {
  situation: string | null;
  languages: string[];
  topic: string | null;
}

export const NO_FILTERS: Filters = { situation: null, languages: [], topic: null };
export const anyFilter = (f: Filters) => Boolean(f.situation || f.topic || f.languages.length);

const matches = (label: string, query: string) => label.toLowerCase().includes(query.trim().toLowerCase());

export function FilterScreen({
  value,
  onApply,
  onBack,
}: {
  value: Filters;
  onApply: (f: Filters) => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState(value);
  const [query, setQuery] = useState("");
  const summary = [
    draft.situation ?? "All Situations",
    draft.languages.length ? draft.languages.join(", ") : "All Languages",
    TOPICS.find((t) => t.id === draft.topic)?.filterLabel ?? "All Topics",
  ].join(" • ");

  return (
    <div className="sheet-up absolute inset-0 flex flex-col bg-[#0C0D14]">
      <div className="flex items-center gap-[14px] px-[16px] pb-[14px] pt-[44px]">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-white/10 bg-[#1A1C26]"
        >
          <ArrowLeft className="h-[20px] w-[20px]" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[19px] font-bold leading-[1.3] tracking-[-0.3px]">Filter Experts</p>
          <p className="truncate text-[12px] font-medium text-white/50">{summary}</p>
        </div>
        <button
          type="button"
          onClick={() => setDraft(NO_FILTERS)}
          className="cursor-pointer rounded-[16px] bg-[#33161C] px-[14px] py-[7px] text-[13px] font-bold"
          style={{ color: CORAL }}
        >
          Reset
        </button>
      </div>

      <label className="mx-[16px] mb-[12px] flex h-[48px] shrink-0 items-center gap-[10px] rounded-[14px] border border-white/10 bg-[#161822] px-[14px]">
        <Search className="h-[19px] w-[19px] shrink-0 text-white/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search situation, language or topic"
          placeholder="Search situation, language or topic..."
          className="min-w-0 flex-1 select-text bg-transparent text-[14px] font-medium text-white outline-none placeholder:font-normal placeholder:text-white/35"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="cursor-pointer text-white/50">
            <X className="h-[17px] w-[17px]" />
          </button>
        )}
      </label>

      <div className="no-scrollbar min-h-0 flex-1 space-y-[16px] overflow-y-auto px-[16px] pb-[20px]">
        <Section title="SITUATION" Icon={Smile} tone={["#3B1D54", "#B466F5"]} onAll={() => setDraft({ ...draft, situation: null })}>
          <Chip label="All Situations" on={!draft.situation} onClick={() => setDraft({ ...draft, situation: null })} />
          {SITUATIONS.filter((s) => matches(s, query)).map((s) => (
            <Chip
              key={s}
              label={s}
              on={draft.situation === s}
              onClick={() => setDraft({ ...draft, situation: draft.situation === s ? null : s })}
            />
          ))}
        </Section>
        <Section title="LANGUAGE" Icon={Globe} tone={["#0C2D48", "#0EA5E9"]} onAll={() => setDraft({ ...draft, languages: [] })}>
          <Chip label="All Languages" on={!draft.languages.length} onClick={() => setDraft({ ...draft, languages: [] })} />
          {LANGUAGES.filter((l) => matches(l, query)).map((l) => {
            const on = draft.languages.includes(l);
            return (
              <Chip
                key={l}
                label={l}
                on={on}
                onClick={() =>
                  setDraft({ ...draft, languages: on ? draft.languages.filter((x) => x !== l) : [...draft.languages, l] })
                }
              />
            );
          })}
        </Section>
        <Section title="TOPIC" Icon={Tag} tone={["#422006", "#E58A14"]} onAll={() => setDraft({ ...draft, topic: null })}>
          <Chip label="All Topics" on={!draft.topic} onClick={() => setDraft({ ...draft, topic: null })} />
          {TOPICS.filter((t) => matches(t.filterLabel, query)).map((t) => (
            <Chip
              key={t.id}
              label={t.filterLabel}
              on={draft.topic === t.id}
              onClick={() => setDraft({ ...draft, topic: draft.topic === t.id ? null : t.id })}
            />
          ))}
        </Section>
      </div>

      <div className="border-t border-white/[0.08] bg-[#101118] px-[16px] pb-[22px] pt-[12px]">
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-[8px] rounded-[26px] text-[16px] font-bold shadow-[0_5px_14px_rgba(255,90,95,0.38)]"
          style={{ background: CORAL }}
        >
          <Check className="h-[19px] w-[19px]" strokeWidth={2.6} />
          Apply Filters
        </button>
      </div>
    </div>
  );
}

function Section({
  title,
  Icon,
  tone,
  onAll,
  children,
}: {
  title: string;
  Icon: LucideIcon;
  tone: [string, string];
  onAll: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[20px] border-[1.2px] border-white/[0.08] bg-[#161822] p-[16px]">
      <div className="mb-[16px] flex items-center gap-[10px]">
        <span
          className="flex h-[28px] w-[28px] items-center justify-center rounded-full"
          style={{ background: tone[0], color: tone[1] }}
        >
          <Icon className="h-[15px] w-[15px]" />
        </span>
        <p className="flex-1 text-[13.5px] font-bold tracking-[0.6px]">{title}</p>
        <button
          type="button"
          onClick={onAll}
          aria-label={`Clear ${title.toLowerCase()}`}
          className="cursor-pointer rounded-[12px] bg-white/[0.06] px-[10px] py-[4px] text-[12px] font-semibold text-white/60"
        >
          All
        </button>
      </div>
      <div className="flex flex-wrap gap-x-[8px] gap-y-[10px]">{children}</div>
    </div>
  );
}

function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex cursor-pointer items-center gap-[6px] rounded-[22px] border px-[14px] py-[8px] text-[13px] transition-colors ${
        on
          ? "border-transparent font-bold shadow-[0_3px_8px_rgba(255,90,95,0.35)]"
          : "border-white/[0.06] bg-[#202332] font-semibold"
      }`}
      style={on ? { background: CORAL } : undefined}
    >
      {on && <Check className="h-[14px] w-[14px]" strokeWidth={2.6} />}
      {label}
    </button>
  );
}

/** Shown for a moment after the filters are applied, as in the app. */
export function FilterLoader() {
  return (
    <div
      role="status"
      aria-label="Finding guides"
      className="fade-in absolute inset-0 flex items-center justify-center bg-[#08090E]"
    >
      <div className="relative flex h-[148px] w-[148px] items-center justify-center rounded-full bg-white/[0.12]">
        {[0, 0.8].map((d) => (
          <span
            key={d}
            aria-hidden="true"
            className="call-ring absolute inset-[26px] rounded-full border-[1.5px] border-white/40 bg-white/10"
            style={{ animationDuration: "1.6s", animationDelay: `${d}s` }}
          />
        ))}
        <span className="relative flex h-[96px] w-[96px] items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#1E2235] to-[#12131E] text-[34px] font-bold text-white/90">
          Y
        </span>
      </div>
    </div>
  );
}
