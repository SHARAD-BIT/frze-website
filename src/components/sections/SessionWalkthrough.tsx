"use client";

import React, { useState } from "react";
import { AppDemo, type DemoScreen } from "@/components/app/AppDemo";

/**
 * The five steps of a session, each tied to a screen of the phone preview.
 * Choosing a step restarts the phone on that screen. Tapping inside the phone
 * moves the highlighted step to match the screen it is showing.
 */

interface Step {
  screen: DemoScreen;
  title: string;
  body: string;
  /** What to try inside the phone while this step is showing. */
  hint: string;
}

const STEPS: Step[] = [
  {
    screen: "discover",
    title: "Say what you need help with",
    body: "The home screen has a row of topics across the top. Tap one to see the guides who cover it, or open Filters to narrow the list by your situation, the language you want to speak and the topic.",
    hint: "On the phone: tap a topic, or the sliders icon at the top for Filters.",
  },
  {
    screen: "profile",
    title: "Read the guide's profile",
    body: "A profile shows the guide's advice style, the topics they cover and the languages they speak. The per-minute rate for voice and the rate for video are on the two call buttons, so you see the price before you call.",
    hint: "On the phone: scroll the profile, or tap a rate to start a call. The profiles here are samples.",
  },
  {
    screen: "call",
    title: "Before you connect",
    body: "Every call starts with the app's safety prompt: keep conversations in the app, and don't share personal contact details or arrange to meet offline. Then the call screen opens with a timer, mute, speaker and a flag button that reports or blocks.",
    hint: "On the phone: tap the flag at the top right. To see the prompt, start a call from a profile.",
  },
  {
    screen: "rate",
    title: "Rate the session",
    body: "When the call ends, the app asks how it went. Give it one to five stars and add a note if you want to, or skip it.",
    hint: "On the phone: pick a star rating, then submit or skip.",
  },
  {
    screen: "wallet",
    title: "Your wallet",
    body: "Sessions are paid from a wallet in the app. Add money, and you pay by the minute from that balance at the rate shown on the guide's profile.",
    hint: "On the phone: choose an amount and tap Add money. No payment is taken here.",
  },
];

/** The Filters screen belongs to step 1; every other screen has its own step. */
const stepForScreen = (screen: DemoScreen) => Math.max(0, STEPS.findIndex((s) => s.screen === screen));

const NUMERAL = "font-[family-name:var(--font-display)] tabular-nums transition-colors";

export function SessionWalkthrough({ className = "" }: { className?: string }) {
  const [active, setActive] = useState(0);
  // Bumped on every step click so the phone restarts even when the same step is chosen again.
  const [run, setRun] = useState(0);

  const show = (index: number) => {
    setActive(index);
    setRun((r) => r + 1);
  };

  const current = STEPS[active];

  return (
    <div className={`grid gap-10 lg:grid-cols-12 lg:gap-8 ${className}`}>
      <div className="min-w-0 lg:col-span-7">
        <p className="max-w-xl text-[var(--text-muted)]">
          Pick a step to open that screen on the phone. The phone is a working preview, so you can tap around inside
          it as well.
        </p>

        <p className="sr-only" aria-live="polite">
          Step {active + 1} of {STEPS.length}: {current.title}
        </p>

        {/* Small screens: numerals in a row, the chosen step's text under them, then the phone. */}
        <div className="mt-8 lg:hidden">
          <div role="group" aria-label="Steps of a session" className="grid grid-cols-5 border-b border-[var(--border)]">
            {STEPS.map((step, i) => {
              const on = i === active;
              return (
                <button
                  key={step.screen}
                  type="button"
                  onClick={() => show(i)}
                  aria-current={on ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${step.title}`}
                  className={`-mb-px h-16 cursor-pointer border-b-2 text-4xl ${NUMERAL} ${
                    on
                      ? "border-[var(--accent)] italic text-[var(--accent)]"
                      : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          {/* All five texts share one grid cell, so the phone below never jumps when the step changes. */}
          <div className="mt-6 grid">
            {STEPS.map((step, i) => (
              <div key={step.screen} className={`col-start-1 row-start-1 ${i === active ? "fade-in" : "invisible"}`}>
                <h2 className="h-sub">{step.title}</h2>
                <p className="mt-3 leading-relaxed text-[var(--text-muted)]">{step.body}</p>
                <p className="mt-3 text-sm font-medium leading-relaxed">{step.hint}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Large screens: the full list beside a sticky phone. */}
        <ol className="mt-10 hidden border-b border-[var(--border)] lg:block">
          {STEPS.map((step, i) => {
            const on = i === active;
            return (
              <li
                key={step.screen}
                className={`group relative grid grid-cols-[5rem_1fr] gap-x-6 border-t py-8 transition-colors ${
                  on ? "border-t-[color:var(--accent)]" : "border-t-[color:var(--border)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`text-7xl leading-[0.82] ${NUMERAL} ${
                    on
                      ? "italic text-[var(--accent)]"
                      : "text-[var(--text-muted)] opacity-45 group-hover:opacity-100"
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h2 className="h-sub">
                    <button
                      type="button"
                      onClick={() => show(i)}
                      aria-current={on ? "step" : undefined}
                      className={`cursor-pointer text-left transition-colors after:absolute after:inset-0 after:content-[''] ${
                        on ? "" : "text-[var(--text-muted)] group-hover:text-[var(--text)]"
                      }`}
                    >
                      {step.title}
                    </button>
                  </h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-[var(--text-muted)]">{step.body}</p>
                  {/* Space is kept for the hint on every step so rows do not shift when the step changes. */}
                  <p className={`mt-3 max-w-xl text-sm font-medium leading-relaxed ${on ? "fade-in" : "invisible"}`}>
                    {step.hint}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <AppDemo
            key={run}
            startAt={current.screen}
            caption={false}
            onScreen={(screen) => setActive(stepForScreen(screen))}
          />
          <p className="mx-auto mt-4 max-w-[300px] text-center text-xs leading-relaxed text-[var(--text-muted)]">
            Working preview with sample profiles. No real call is placed and no payment is taken.
          </p>
        </div>
      </div>
    </div>
  );
}
