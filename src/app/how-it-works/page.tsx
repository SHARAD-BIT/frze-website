import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { ArrowLink } from "@/components/ui/Primitives";
import { GetAppBand } from "@/components/sections/GetAppBand";
import { SessionCost } from "@/components/sections/SessionCost";
import { SessionWalkthrough } from "@/components/sections/SessionWalkthrough";

export const metadata: Metadata = {
  alternates: { canonical: "/how-it-works" },
  openGraph: openGraphFor("/how-it-works"),
  title: "How a session works",
  description:
    "Step through a Frze session on the app's own screens: say what you need help with, read a guide's profile and per-minute rate, call by voice or video, and pay by the minute from your wallet.",
};

const WALLET_FACTS = [
  {
    term: "The rate",
    detail:
      "Each guide has a per-minute rate for voice and another for video. Both are on the profile, so you see the price before you call.",
  },
  {
    term: "The wallet",
    detail:
      "You pay from a wallet inside the app. Tap Add money, choose an amount, and it is added to your call balance.",
  },
  {
    term: "Top-ups",
    detail: "In the Android app, wallet top-ups are paid through Google Play.",
  },
];

const NOT_FRZE = [
  {
    title: "Not a dating or matchmaking service",
    detail:
      "You call a guide for advice about your own situation. Frze is not a way to meet someone.",
  },
  {
    title: "Not companionship",
    detail:
      "A session is for a question you bring, such as what to say after a breakup or how to raise something difficult with a partner.",
  },
  {
    title: "Not medical, legal or financial advice",
    detail: "Guides do not give medical, legal or financial advice. For those, speak to a qualified professional.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-12 pt-14 sm:pt-20 lg:pb-16">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <h1 className="h-display lg:col-span-7">
            How a session <em>works</em>
          </h1>
          <div className="lg:col-span-5">
            <p className="lead">
              Browse by what you need help with, see each person&apos;s focus and rate, then call by voice or video.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              To begin, you sign in with &ldquo;Continue with Google&rdquo; or &ldquo;Continue with mobile
              number&rdquo;, which sends a one-time code to your phone.
            </p>
          </div>
        </div>
      </section>

      {/* Walkthrough that drives the phone preview */}
      <section className="wrap">
        <div className="rule pb-20 pt-10 lg:pb-28 lg:pt-12">
          <SessionWalkthrough />
        </div>
      </section>

      {/* Cost */}
      <section className="on-night">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 className="h-section">
              What a session <em>costs</em>
            </h2>
            <p className="lead mt-5 max-w-lg">
              No subscription. You pay only for the minutes a session actually runs.
            </p>
            <dl className="mt-10">
              {WALLET_FACTS.map((fact) => (
                <div key={fact.term} className="rule grid gap-1.5 py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{fact.term}</dt>
                  <dd className="leading-relaxed text-[var(--on-night-muted)]">{fact.detail}</dd>
                </div>
              ))}
            </dl>
            <ArrowLink href="/refund-policy" className="mt-6">
              Wallet and refund policy
            </ArrowLink>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:col-start-8">
            <SessionCost />
          </div>
        </div>
      </section>

      {/* What Frze is not */}
      <section className="wrap section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="h-section">
              What Frze is <em>not</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-[var(--text-muted)]">
              Frze is for 1-on-1 advice about dating, breakups and relationships. These are the things it does not
              do.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="border-b border-[var(--border)]">
              {NOT_FRZE.map((item) => (
                <li key={item.title} className="rule py-7">
                  <h3 className="h-sub">{item.title}</h3>
                  <p className="mt-2.5 max-w-xl leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
                </li>
              ))}
            </ul>
            <ArrowLink href="/safety" className="mt-8">
              How Frze keeps sessions safe
            </ArrowLink>
          </div>
        </div>
      </section>

      <GetAppBand secondary={{ href: "/help", label: "Read common questions" }} />
    </>
  );
}
