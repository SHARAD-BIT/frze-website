import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { Flag, MoreVertical } from "lucide-react";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { ArrowLink, Button } from "@/components/ui/Primitives";
import { GetAppBand } from "@/components/sections/GetAppBand";
import { SafetyControls } from "@/components/sections/SafetyControls";

export const metadata: Metadata = {
  alternates: { canonical: "/safety" },
  openGraph: openGraphFor("/safety"),
  title: "Safety and reporting",
  description:
    "How Frze keeps 1-on-1 advice sessions safe: guides are reviewed before they appear, calls are not recorded, and report and block are on every call screen. Try the controls on this page.",
};

const CHECKED = [
  {
    point: "Guides apply inside the app.",
    detail: "Nobody can list themselves. A person who wants to give advice on Frze has to apply first.",
  },
  {
    point: "Each profile is reviewed and approved before it appears.",
    detail: "Until a profile is approved, callers cannot see it or call it.",
  },
  {
    point: "The profile tells you what to expect before you call.",
    detail:
      "It shows the guide's advice style, topics and languages, and the rate per minute for voice and for video.",
  },
];

const PRIVATE = [
  {
    point: "Calls are not recorded.",
    detail: "This is true for voice sessions and for video sessions.",
  },
  {
    point: "Your phone number is never shown to a guide.",
    detail: "Sharing contact details in a session is against the rules too, for callers and for guides.",
  },
  {
    point: "A session is 1-on-1.",
    detail: "One caller and one guide, on a voice or video call inside the app.",
  },
];

const NEVER_ALLOWED = [
  {
    rule: "Flirting or romantic companionship",
    note: "Frze is for advice about dating and relationships. It is not a dating, matchmaking or companionship service.",
  },
  {
    rule: "Arranging to meet offline",
    note: "Sessions happen on a voice or video call in the app, and nowhere else.",
  },
  {
    rule: "Sharing phone numbers, social handles or payment details",
    note: "This applies in a call and on a profile.",
  },
  {
    rule: "Paying outside the app",
    note: "A session is paid for by the minute from the in-app wallet. Nobody should ask you to pay another way.",
  },
  {
    rule: "Sexual content or nudity",
    note: "Not in a voice session, not in a video session, and not on a profile.",
  },
  {
    rule: "Medical, legal or financial advice",
    note: "Guides give perspective on dating and relationships only.",
  },
  {
    rule: "Anyone under 18",
    note: FRZE_CONFIG.eligibility,
  },
];

/** A small copy of a round control from the app's own screens. */
function AppControl({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d1d27] text-white ring-1 ring-white/15"
    >
      {children}
    </span>
  );
}

function Points({ items }: { items: { point: string; detail: string }[] }) {
  return (
    <ul className="border-b border-[var(--border)]">
      {items.map((item) => (
        <li key={item.point} className="border-t border-[var(--border)] py-5">
          <p className="text-lg font-semibold text-[var(--text)]">{item.point}</p>
          <p className="mt-1.5 leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export default function SafetyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="wrap pb-12 pt-14 sm:pt-20 lg:pb-16">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className="h-display lg:col-span-8">
            How Frze keeps advice sessions <em>safe</em>
          </h1>
          <p className="lead lg:col-span-4">
            Guides are reviewed before they appear. Calls are not recorded. Report and block are on the call screen
            itself, and you can try them below.
          </p>
        </div>
      </section>

      {/* The real in-call controls, working */}
      <section className="border-t border-[var(--border)]">
        <div className="wrap section">
          <SafetyControls />
        </div>
      </section>

      {/* Before a guide appears / what stays private */}
      <section className="border-t border-[var(--border)]">
        <div className="wrap section space-y-16 lg:space-y-24">
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <h2 className="h-section lg:col-span-5">What is checked before a guide appears</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <Points items={CHECKED} />
            </div>
          </div>
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <h2 className="h-section lg:col-span-5">What stays private</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <Points items={PRIVATE} />
              <ArrowLink href="/privacy" className="mt-7">
                Read the Privacy Policy
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* Never allowed */}
      <section className="on-night">
        <div className="wrap section grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">
              Never allowed on <em>Frze</em>
            </h2>
            <p className="lead mt-5">
              These rules are the same for callers and for guides. If you see any of them broken, report it.
            </p>
          </div>
          <ol className="border-b border-[var(--night-line)] lg:col-span-7 lg:col-start-6">
            {NEVER_ALLOWED.map((item, i) => (
              <li
                key={item.rule}
                className="grid grid-cols-[2rem_1fr] gap-x-4 border-t border-[var(--night-line)] py-5 sm:grid-cols-[3rem_1fr]"
              >
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-display)] text-xl leading-7 tabular-nums text-[var(--coral)]"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-semibold leading-7">{item.rule}</p>
                  <p className="mt-1 leading-relaxed text-[var(--on-night-muted)]">{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How to report */}
      <section>
        <div className="wrap section grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h-section">Three ways to report a problem</h2>
            <p className="lead mt-5">Whichever you use, reports are reviewed within 24 hours.</p>
            <Button href="/contact?type=Safety%20%26%20Moderation" variant="primary" size="lg" className="mt-8">
              Send a report from this website
            </Button>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-b border-[var(--border)]">
              <li className="flex gap-4 border-t border-[var(--border)] py-6">
                <AppControl>
                  <Flag className="h-4 w-4" />
                </AppControl>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">In the call</h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--text-muted)]">
                    Tap the flag at the top right of the call screen, then choose Report this call or Block. Either
                    one ends the call straight away.
                  </p>
                </div>
              </li>
              <li className="flex gap-4 border-t border-[var(--border)] py-6">
                <AppControl>
                  <MoreVertical className="h-4 w-4" />
                </AppControl>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">From a profile</h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--text-muted)]">
                    Open the three-dot menu at the top right of the profile and choose to report or block. You can
                    do this before a call or after one.
                  </p>
                </div>
              </li>
              <li className="border-t border-[var(--border)] py-6 pl-14">
                <h3 className="text-lg font-semibold text-[var(--text)]">By email or phone</h3>
                <p className="mt-1.5 leading-relaxed text-[var(--text-muted)]">
                  Write to{" "}
                  <a
                    href={`mailto:${FRZE_CONFIG.supportEmail}`}
                    className="font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    {FRZE_CONFIG.supportEmail}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={FRZE_CONFIG.supportPhoneHref}
                    className="whitespace-nowrap font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    {FRZE_CONFIG.supportPhone}
                  </a>{" "}
                  or{" "}
                  <a
                    href={FRZE_CONFIG.supportPhone2Href}
                    className="whitespace-nowrap font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    {FRZE_CONFIG.supportPhone2}
                  </a>
                  . Say who the report is about and when the call took place.
                </p>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <ArrowLink href="/community-guidelines">Community Guidelines</ArrowLink>
              <ArrowLink href="/privacy">Privacy Policy</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <GetAppBand />
    </div>
  );
}
