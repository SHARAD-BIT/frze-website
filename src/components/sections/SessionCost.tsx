"use client";

import React, { useState } from "react";
import { Phone, Video } from "lucide-react";
import { EXAMPLE_RATES } from "@/lib/frze-data";

/**
 * Per-minute cost calculator. Rates are examples; the real rate is shown on
 * every guide's profile before a call. Works on light and navy backgrounds.
 */
export function SessionCost({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<"voice" | "video">("voice");
  const [minutes, setMinutes] = useState(12);
  const rate = EXAMPLE_RATES[mode];
  const total = rate * minutes;

  return (
    <div className={`rounded-[1.25rem] border border-current/15 p-6 sm:p-8 ${className}`}>
      <div className="flex gap-2" role="radiogroup" aria-label="Session type">
        {(["voice", "video"] as const).map((m) => {
          const on = mode === m;
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setMode(m)}
              className={`inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors ${
                on ? "border-transparent bg-[var(--coral)] text-white" : "border-current/20 hover:border-current/50"
              }`}
            >
              {m === "voice" ? <Phone className="h-4 w-4" /> : <Video className="h-4 w-4" />}
              {m === "voice" ? "Voice" : "Video"} · ₹{EXAMPLE_RATES[m]}/min
            </button>
          );
        })}
      </div>

      <label htmlFor="session-minutes" className="mt-8 flex items-baseline justify-between text-sm">
        <span className="opacity-70">Length of the session</span>
        <span className="font-semibold tabular-nums">{minutes} min</span>
      </label>
      <input
        id="session-minutes"
        type="range"
        min={1}
        max={60}
        step={1}
        value={minutes}
        onChange={(e) => setMinutes(Number(e.target.value))}
        className="mt-3 w-full cursor-pointer accent-[var(--coral)]"
      />

      <div className="mt-8 flex items-end justify-between border-t border-current/15 pt-6">
        <p className="text-sm opacity-70">
          {minutes} min × ₹{rate}
        </p>
        <p className="font-[family-name:var(--font-display)] text-5xl leading-none tabular-nums sm:text-6xl" aria-live="polite">
          ₹{total.toLocaleString("en-IN")}
        </p>
      </div>
      <p className="mt-5 text-xs leading-relaxed opacity-60">
        Example rates. The exact per-minute rate is shown on each guide&apos;s profile before you call.
      </p>
    </div>
  );
}
