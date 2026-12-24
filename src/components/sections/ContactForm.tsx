"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { trackEvent } from "@/lib/tracking";

/**
 * The `value`s are what the enquiry API stores and what other pages link to
 * (for example /contact?type=Become%20a%20Host), so keep them as they are.
 * Only the labels and hints are shown to visitors.
 */
const ENQUIRY_TYPES = [
  {
    value: "Caller Support",
    label: "A session or general help",
    hint: "Tell us what happened and, if it was about a session, roughly when it took place.",
  },
  {
    value: "Wallet & Billing",
    label: "Wallet and payments",
    hint: "Please include the transaction reference. Billing errors can be reported within 7 days of the charge.",
  },
  {
    value: "Safety & Moderation",
    label: "Reporting a safety concern",
    hint: "Reports are reviewed within 24 hours. Give the name shown on the profile and the date and time of the call if you have them.",
  },
  {
    value: "Become a Host",
    label: "Becoming a guide",
    hint: "Guides apply inside the Frze app, and each profile is reviewed before it is approved. Use this form for questions about applying.",
  },
  {
    value: "Account Deletion",
    label: "Deleting my account",
    hint: "You can also delete your account yourself, in the app or on the account deletion page of this website.",
  },
] as const;

const DEFAULT_TYPE = ENQUIRY_TYPES[0].value;
const isKnownType = (value: string) => ENQUIRY_TYPES.some((t) => t.value === value);

const LABEL = "block text-sm font-semibold text-[var(--text)]";
const FIELD =
  "mt-2 block w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface)] px-3.5 py-3 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] placeholder:opacity-70 transition-colors focus:border-[var(--accent)]";

export function ContactForm({ defaultType = DEFAULT_TYPE }: { defaultType?: string }) {
  const initialType = isKnownType(defaultType) ? defaultType : DEFAULT_TYPE;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    user_type: initialType,
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const hint = ENQUIRY_TYPES.find((t) => t.value === form.user_type)?.hint;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/frze/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        // Only the route's own validation message (400) is written for visitors.
        // Anything technical is dropped, and the form shows its own plain message.
        setStatus("error");
        const text = res.status === 400 ? json.error ?? "" : "";
        setFeedback(/backend|api\./i.test(text) ? "" : text);
        return;
      }
      trackEvent("contact_submit");
      setStatus("success");
      setFeedback("Thank you. Your message has reached the Frze team, and we will reply to the email address you gave.");
      setForm({
        name: "",
        email: "",
        phone: "",
        user_type: initialType,
        subject: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback("");
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-labelledby="enquiry-heading" className="space-y-6">
      <div>
        <h2 id="enquiry-heading" className="h-sub">
          Send a message
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Every field is needed except the mobile number.</p>
      </div>

      <div>
        <label htmlFor="enquiry-type" className={LABEL}>
          What is this about?
        </label>
        <div className="relative">
          <select
            id="enquiry-type"
            value={form.user_type}
            onChange={(e) => setForm({ ...form, user_type: e.target.value })}
            aria-describedby="enquiry-type-hint"
            className={`${FIELD} cursor-pointer appearance-none pr-11`}
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
          />
        </div>
        <p id="enquiry-type-hint" aria-live="polite" className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          {hint}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={LABEL}>
            Your name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={FIELD}
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className={LABEL}>
            Email address
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={FIELD}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-phone" className={LABEL}>
            Mobile number <span className="font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91"
            className={FIELD}
          />
        </div>

        <div>
          <label htmlFor="enquiry-subject" className={LABEL}>
            Subject
          </label>
          <input
            id="enquiry-subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="A few words"
            className={FIELD}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={LABEL}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={6}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${FIELD} resize-y leading-relaxed`}
        />
      </div>

      <div className="border-t border-[var(--border)] pt-6">
        {/* Both regions stay mounted so screen readers announce the text when it appears. */}
        <div role="status">
          {status === "success" && (
            <p className="mb-6 border-l-2 border-[var(--success)] py-1 pl-4 text-sm font-medium leading-relaxed text-[var(--success)]">
              {feedback}
            </p>
          )}
        </div>
        <div role="alert">
          {status === "error" && (
            <p className="mb-6 border-l-2 border-[var(--danger)] py-1 pl-4 text-sm font-medium leading-relaxed text-[var(--danger)]">
              {feedback || (
                <>
                  We could not send your message just now. Please try again in a moment, or email us at{" "}
                  <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="underline underline-offset-2">
                    {FRZE_CONFIG.supportEmail}
                  </a>
                  .
                </>
              )}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send message"}
          </Button>
          <p className="text-sm text-[var(--text-muted)]">We reply by email.</p>
        </div>
      </div>
    </form>
  );
}
