"use client";

import React, { useRef, useState } from "react";
import { Flag, MoreVertical, PhoneCall, type LucideIcon } from "lucide-react";
import { AppDemo, type DemoScreen } from "@/components/app/AppDemo";

/**
 * The safety page's working example: the phone preview opened on the call
 * screen, with a list of the safety controls a visitor can try in it. Each
 * button in the list restarts the preview on the screen that has that control.
 */

type ControlId = "call" | "discover" | "profile";

interface Control {
  id: ControlId;
  title: string;
  body: string;
  /** The app's own wording for this control. */
  strings: { term: string; detail?: string }[];
  action: string;
  icon: LucideIcon;
}

const CONTROLS: Control[] = [
  {
    id: "call",
    title: "During a call: the flag",
    body: "The flag sits at the top right of the call screen for the whole session. Tap it and a panel headed “SOMETHING WRONG?” opens with two choices.",
    strings: [
      { term: "Report this call", detail: "Ends the call and sends it for review" },
      { term: "Block (the guide's name)", detail: "Ends the call and stops them contacting you" },
    ],
    action: "Open the call screen",
    icon: Flag,
  },
  {
    id: "discover",
    title: "Before a call: the reminder",
    body: "Tap the voice or video rate on a profile, or the heart on the home screen, and the app shows this first. The call starts only when you press Start.",
    strings: [
      {
        term: "Before you connect",
        detail:
          "Keep conversations in the app. For your safety, please don't share personal contact details or arrange to meet offline.",
      },
    ],
    action: "Open the home screen",
    icon: PhoneCall,
  },
  {
    id: "profile",
    title: "On a profile: the menu",
    body: "You do not need to be in a call. The three-dot menu at the top right of a guide's profile has the same two controls.",
    strings: [{ term: "Report this User" }, { term: "Block this Expert" }],
    action: "Open a sample profile",
    icon: MoreVertical,
  },
];

/** One line telling the visitor what to tap next, based on where the preview is now. */
function nextStep(active: ControlId, screen: DemoScreen): string {
  switch (screen) {
    case "call":
      return active === "call"
        ? "Tap the flag at the top right of the call screen."
        : "The sample call has started. The flag is at the top right of the call screen.";
    case "rate":
      return "The call ended normally, so the app asks you to rate it.";
    case "profile":
      return "Tap the three-dot button at the top right of the profile.";
    case "discover":
      if (active === "call") return "That call has ended. Press “Open the call screen” to start it again.";
      if (active === "profile") return "Swipe the card right to open a profile again, or tap the heart to see the reminder.";
      return "Tap the green heart to start a voice call and see the reminder.";
    default:
      return "Use the three buttons in the list to go back to a safety control.";
  }
}

export function SafetyControls() {
  const [active, setActive] = useState<ControlId>("call");
  const [screen, setScreen] = useState<DemoScreen>("call");
  const [run, setRun] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);

  const open = (id: ControlId) => {
    setActive(id);
    setScreen(id);
    setRun((n) => n + 1);

    // On narrow screens the phone sits above the list, so bring it back into view.
    const el = phoneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mostlyVisible = rect.top >= -80 && rect.top < window.innerHeight * 0.45;
    if (!mostlyVisible) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
      <div className="lg:col-span-7">
        <h2 className="h-section">
          Try the controls on a <em>sample call</em>
        </h2>
        <p className="lead mt-5 max-w-xl">
          This is the app&apos;s call screen, working. Nothing here places a real call or sends a real report, so tap
          anything.
        </p>
      </div>

      <div
        ref={phoneRef}
        className="scroll-mt-24 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1"
      >
        <p
          role="status"
          className="mx-auto mb-5 max-w-[324px] border-l-2 border-[var(--accent)] pl-3 text-sm font-medium leading-snug text-[var(--text)]"
        >
          {nextStep(active, screen)}
        </p>
        <AppDemo key={`${active}-${run}`} startAt={active} onScreen={setScreen} />
      </div>

      <ol className="border-b border-[var(--border)] lg:col-span-7 lg:row-start-2">
        {CONTROLS.map((control, i) => {
          const on = active === control.id;
          const Icon = control.icon;
          return (
            <li
              key={control.id}
              className="grid grid-cols-[2rem_1fr] gap-x-4 border-t border-[var(--border)] py-8 sm:grid-cols-[3rem_1fr]"
            >
              <span
                aria-hidden="true"
                className={`font-[family-name:var(--font-display)] text-2xl leading-8 tabular-nums transition-colors ${
                  on ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="h-sub">{control.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-[var(--text-muted)]">{control.body}</p>
                <dl className="mt-4 max-w-xl space-y-2.5 border-l-2 border-[var(--border)] pl-4">
                  {control.strings.map((s) => (
                    <div key={s.term}>
                      <dt className="font-semibold text-[var(--text)]">{s.term}</dt>
                      {s.detail && <dd className="text-sm leading-relaxed text-[var(--text-muted)]">{s.detail}</dd>}
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => open(control.id)}
                  className={`mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    on
                      ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                      : "border-[var(--text)]/30 text-[var(--text)] hover:border-[var(--text)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {control.action}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
