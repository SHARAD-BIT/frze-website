"use client";

import React, { useId, useState } from "react";
import { BadgeCheck, Check, Phone, Video } from "lucide-react";
import { LANGUAGES, TOPICS } from "@/lib/frze-data";

/**
 * "See your profile the way callers will." A visitor picks a name, topics, a
 * tagline and languages on the left, and the right side redraws the app's dark
 * profile screen with those choices. Nothing is stored or sent anywhere: it is
 * local React state only. Tagline and bio lines are the app's own suggestions
 * (hostflow "suggest" strings) filled with the chosen topics.
 */

const MAX_TOPICS = 3;
const DEFAULT_TOPICS = ["dating-clarity", "mixed-signals"];
const DEFAULT_LANGUAGES = ["Hindi", "English"];
const CORAL = "#FF5A5F";

/** Topic label as it reads inside a sentence. */
const inSentence = (id: string) => (TOPICS.find((t) => t.id === id)?.label ?? id).toLowerCase();
const topicLabel = (id: string) => TOPICS.find((t) => t.id === id)?.label ?? id;

function taglineOptions(ids: string[]): string[] {
  const [a, b] = ids.map(inSentence);
  if (!a) {
    return [
      "Honest perspective when dating or relationships confuse you.",
      "Clear advice for tough relationship calls and fresh starts.",
      "Helping you untangle relationship doubts and think clearly.",
      "Practical relationship guidance so you leave with clarity.",
    ];
  }
  if (!b) {
    return [
      `Honest perspective on ${a} and finding your next step.`,
      `Straightforward, honest advice when you're stuck on ${a}.`,
      `Helping callers get clarity on ${a}.`,
      "Helping you untangle relationship doubts and think clearly.",
    ];
  }
  return [
    `Honest perspective on ${a} and finding your next step.`,
    `Real-world advice on ${a}, ${b}, and relationship calls.`,
    `Clear, grounded guidance for ${a} and ${b}.`,
    "Helping you untangle relationship doubts and think clearly.",
  ];
}

function suggestedBio(ids: string[]): string {
  const [a, b, c] = ids.map(inSentence);
  if (!a) {
    return "I help callers navigate dating confusion, mixed signals, and relationship stress with calm, practical perspective.";
  }
  if (!b) {
    return `I give honest, practical advice on ${a}. Together we'll look at what's actually happening and figure out a healthy way forward.`;
  }
  if (!c) {
    return `I help callers think through ${a} and ${b} with an outside perspective. If you're stuck in your head about what to do next, we'll break it down calmly.`;
  }
  return `Callers reach out to me for perspective on ${a}, ${b}, and ${c}. Expect warm, honest feedback, no sugarcoating, no drama.`;
}

export function GuideProfileBuilder({ className = "" }: { className?: string }) {
  const uid = useId();
  const [name, setName] = useState("");
  const [topics, setTopics] = useState<string[]>(DEFAULT_TOPICS);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [languages, setLanguages] = useState<string[]>(DEFAULT_LANGUAGES);
  const [limitHit, setLimitHit] = useState(false);

  const taglines = taglineOptions(topics);
  const tagline = taglines[taglineIndex] ?? taglines[0];
  const bio = suggestedBio(topics);
  const shownName = name.trim() || "Your name";
  const initial = (Array.from(shownName)[0] ?? "Y").toUpperCase();
  const atLimit = topics.length >= MAX_TOPICS;

  const toggleTopic = (id: string) => {
    if (topics.includes(id)) {
      setTopics(topics.filter((t) => t !== id));
      setLimitHit(false);
      return;
    }
    if (atLimit) {
      setLimitHit(true);
      return;
    }
    setTopics([...topics, id]);
  };

  const toggleLanguage = (l: string) =>
    setLanguages(languages.includes(l) ? languages.filter((x) => x !== l) : [...languages, l]);

  const reset = () => {
    setName("");
    setTopics(DEFAULT_TOPICS);
    setTaglineIndex(0);
    setLanguages(DEFAULT_LANGUAGES);
    setLimitHit(false);
  };

  const chip = (on: boolean, dimmed = false) =>
    `inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-colors ${
      on
        ? "border-transparent bg-[var(--text)] text-[var(--bg)]"
        : dimmed
          ? "border-[var(--border)] text-[var(--text-muted)] opacity-60"
          : "border-[var(--text)]/25 text-[var(--text)] hover:border-[var(--text)]"
    }`;

  return (
    <div className={`grid gap-12 lg:grid-cols-12 lg:gap-16 ${className}`}>
      {/* ---------------- Controls ---------------- */}
      <div className="lg:col-span-7">
        <div>
          <label htmlFor={`${uid}-name`} className="block text-base font-semibold text-[var(--text)]">
            Display name
          </label>
          <p id={`${uid}-name-hint`} className="mt-1 text-sm text-[var(--text-muted)]">
            The name callers see at the top of your profile.
          </p>
          <input
            id={`${uid}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            autoComplete="off"
            placeholder="Type a name"
            aria-describedby={`${uid}-name-hint`}
            className="mt-3 h-12 w-full max-w-sm rounded-xl border border-[var(--border-input)] bg-[var(--bg)] px-4 text-base text-[var(--text)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <fieldset className="mt-9 border-t border-[var(--border)] pt-7">
          <legend className="float-left w-full text-base font-semibold text-[var(--text)]">Topics you cover</legend>
          <p className="clear-both pt-1 text-sm text-[var(--text-muted)]" role="status">
            Choose up to {MAX_TOPICS} for this preview. {topics.length} of {MAX_TOPICS} chosen.
            {limitHit && (
              <span className="font-semibold text-[var(--accent)]"> Remove one to choose another.</span>
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOPICS.map((t) => {
              const on = topics.includes(t.id);
              const blocked = !on && atLimit;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  aria-disabled={blocked || undefined}
                  onClick={() => toggleTopic(t.id)}
                  className={chip(on, blocked)}
                >
                  {on && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  {t.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-9 border-t border-[var(--border)] pt-7">
          <legend className="float-left w-full text-base font-semibold text-[var(--text)]">Tagline</legend>
          <p className="clear-both pt-1 text-sm text-[var(--text-muted)]">
            The app suggests lines like these from the topics you pick. You can also write your own there.
          </p>
          <div className="mt-4 border-b border-[var(--border)]">
            {taglines.map((line, i) => (
              <label
                key={i}
                className="flex cursor-pointer items-start gap-3 border-t border-[var(--border)] py-3.5 text-[15px] leading-snug text-[var(--text)]"
              >
                <input
                  type="radio"
                  name={`${uid}-tagline`}
                  checked={taglineIndex === i}
                  onChange={() => setTaglineIndex(i)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent)]"
                />
                <span className={taglineIndex === i ? "font-semibold" : ""}>{line}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-9 border-t border-[var(--border)] pt-7">
          <legend className="float-left w-full text-base font-semibold text-[var(--text)]">Languages you speak</legend>
          <p className="clear-both pt-1 text-sm text-[var(--text-muted)]">
            Callers can filter guides by language, so list every language you can take a session in.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LANGUAGES.map((l) => {
              const on = languages.includes(l);
              return (
                <button key={l} type="button" aria-pressed={on} onClick={() => toggleLanguage(l)} className={chip(on)}>
                  {on && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  {l}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-9 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-t border-[var(--border)] pt-6">
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            This is a preview only. Nothing you enter here is saved or sent to Frze. The real application is filled in
            inside the app.
          </p>
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border-b border-current pb-0.5 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
          >
            Reset the preview
          </button>
        </div>
      </div>

      {/* ---------------- Live preview (replica of the app's dark profile screen) ---------------- */}
      <div className="lg:col-span-5">
        <figure className="flex flex-col items-center lg:sticky lg:top-24">
          <div
            role="group"
            aria-label="Preview of your profile as callers would see it in the Frze app"
            className="w-full max-w-[324px] rounded-[46px] bg-[#0b0b12] p-[9px] shadow-[var(--shadow-pop)] ring-1 ring-white/10"
          >
            <div className="flex min-h-[610px] flex-col overflow-hidden rounded-[38px] bg-[#09090D] text-white">
              {/* status bar */}
              <div
                className="flex h-8 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold text-white/90"
                aria-hidden="true"
              >
                <span>9:41</span>
                <span className="h-[14px] w-[64px] rounded-full bg-black" />
                <span className="h-2 w-3 rounded-[2px] border border-white/70" />
              </div>

              <div
                className="relative h-[150px] shrink-0 overflow-hidden"
                style={{ background: `linear-gradient(150deg, ${CORAL}, #EC4899)` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-9 right-3 font-[family-name:var(--font-display)] text-[170px] italic leading-none text-white/25"
                >
                  {initial}
                </span>
                <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/45 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.14em]">
                  PREVIEW ONLY
                </span>
              </div>

              <div className="relative -mt-6 flex-1 rounded-t-[26px] bg-[#09090D] px-4 pb-6 pt-4">
                <p className="flex items-center gap-1.5 text-[20px] font-extrabold leading-tight tracking-tight">
                  <span className="min-w-0 break-words">{shownName}</span>
                  <BadgeCheck className="h-4 w-4 shrink-0 text-[#BEF264]" aria-hidden="true" />
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="flex h-11 items-center justify-center gap-1.5 rounded-[20px] border border-white/25 text-[11.5px] font-bold">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">Voice rate: </span>Set in the app
                  </div>
                  <div
                    className="flex h-11 items-center justify-center gap-1.5 rounded-[20px] text-[11.5px] font-bold"
                    style={{ background: CORAL }}
                  >
                    <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">Video rate: </span>Set in the app
                  </div>
                </div>

                <PreviewBlock title="ADVICE STYLE">
                  <p key={tagline} className="fade-in text-[12px] font-semibold italic leading-snug">
                    &ldquo;{tagline}&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/70">{bio}</p>
                </PreviewBlock>

                <PreviewBlock title="TOPICS & EXPERTISE">
                  {topics.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {topics.map((t) => (
                        <span key={t} className="fade-in rounded-lg bg-[#1B1B26] px-2 py-1 text-[10px] font-semibold text-white/85">
                          {topicLabel(t)}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-white/55">Choose a topic to see it here.</p>
                  )}
                </PreviewBlock>

                <PreviewBlock title="LANGUAGES SPOKEN">
                  {languages.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {languages.map((l) => (
                        <span
                          key={l}
                          className="fade-in rounded-lg bg-[#2DD4BF]/12 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#2DD4BF]"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-white/55">Choose a language to see it here.</p>
                  )}
                </PreviewBlock>
              </div>
            </div>
          </div>

          <figcaption className="mt-4 max-w-[300px] text-center text-xs leading-relaxed text-[var(--text-muted)]">
            A preview drawn in your browser. The bio line is one of the app&apos;s suggestions for your topics; in the
            app you write your own, and your rate is shown where it says &ldquo;Set in the app&rdquo;.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

function PreviewBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-3 rounded-[18px] border bg-[#101018] p-3.5" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
      <p className="mb-2 text-[9px] font-extrabold tracking-[0.18em] text-white/50">{title}</p>
      {children}
    </div>
  );
}
