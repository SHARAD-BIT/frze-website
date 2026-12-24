"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { trackEvent } from "@/lib/tracking";

type Status = "idle" | "sending" | "sent" | "error";

const FIELD =
  "h-12 w-full rounded-xl border border-[var(--border-input)] bg-[var(--surface)] px-4 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] disabled:opacity-60";

/**
 * "Tell me when it's live": name and email, sent to the site's enquiry route.
 * Only rendered while the app is not yet on Google Play.
 */
export function NotifyForm({ className = "" }: { className?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLParagraphElement>(null);

  // The form is replaced by the confirmation, so move focus to it.
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/frze/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          user_type: "Launch notification",
          subject: "Launch notification",
          message: "Please tell me when Frze is live on Google Play.",
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setError(json?.error?.trim() || "We could not save your details just now.");
        setStatus("error");
        return;
      }
      trackEvent("waitlist_signup");
      setStatus("sent");
    } catch {
      setError("We could not send that. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className={`fade-in flex items-start gap-3 border-l-2 border-[var(--success)] py-1 pl-4 leading-relaxed outline-none ${className}`}
      >
        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
        <span>
          Thank you. We will email <strong className="break-all font-semibold">{email.trim()}</strong> when Frze is on
          Google Play.
        </span>
      </p>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className={className} aria-busy={sending}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="notify-name" className="mb-1.5 block text-sm font-semibold">
            Name
          </label>
          <input
            id="notify-name"
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={sending}
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="notify-email" className="mb-1.5 block text-sm font-semibold">
            Email
          </label>
          <input
            id="notify-email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={sending}
            className={FIELD}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" variant="primary" size="lg" disabled={sending}>
          {sending ? "Sending..." : "Tell me when it's live"}
        </Button>
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          See the{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--text)]">
            Privacy Policy
          </Link>{" "}
          for how your details are handled.
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 border-l-2 border-[var(--danger)] py-1 pl-4 text-sm leading-relaxed">
          {error} You can also email{" "}
          <a
            href={`mailto:${FRZE_CONFIG.supportEmail}`}
            className="font-semibold underline underline-offset-2 hover:text-[var(--accent)]"
          >
            {FRZE_CONFIG.supportEmail}
          </a>
          .
        </p>
      )}
    </form>
  );
}
