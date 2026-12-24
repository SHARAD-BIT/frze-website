import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppDemo } from "@/components/app/AppDemo";
import { NotifyForm } from "@/components/sections/NotifyForm";
import { StoreButton } from "@/components/ui/Primitives";
import { FRZE_CONFIG } from "@/lib/frze-data";

const live = FRZE_CONFIG.playStoreLive;

export const metadata: Metadata = {
  alternates: { canonical: "/download" },
  openGraph: openGraphFor("/download"),
  title: "Get the app",
  description: live
    ? "Get Frze for Android on Google Play: private 1-on-1 advice sessions about dating, breakups and relationships, by voice or video, paid by the minute."
    : "Frze for Android is coming soon on Google Play. Try the app's screens in a working preview, see what you need to sign in, and ask to be told when it is live.",
};

const NEEDS = [
  {
    term: "An Android phone",
    detail: live
      ? "Frze is an Android app. You install it from Google Play."
      : "Frze is an Android app. Once it is on Google Play, you install it from there.",
  },
  {
    term: "A way to sign in",
    detail:
      "A Google account or a mobile number. The app offers “Continue with Google” and “Continue with mobile number”, which sends a one-time code to your phone.",
  },
  {
    term: "Eligibility",
    detail: FRZE_CONFIG.eligibility,
  },
];

const MORE = [
  {
    href: "/how-it-works",
    label: "How a session works",
    detail: "The app's screens in order, from choosing a topic to rating the call.",
  },
  {
    href: "/safety",
    label: "Safety",
    detail: "How guides are approved, and how to block or report someone.",
  },
  {
    href: "/help",
    label: "Help",
    detail: "Common questions, and how to reach the Frze team.",
  },
];

export default function DownloadPage() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-16 pt-14 sm:pt-20 lg:pb-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 className="h-display">
              Get Frze on <em>Android</em>
            </h1>
            <p className="lead mt-7 max-w-xl">
              Private 1-to-1 sessions for dating clarity, breakup recovery, and relationship advice.{" "}
              {live
                ? "Frze is on Google Play for Android phones."
                : "Frze is not on Google Play yet. It is coming soon, and until then you can try the app's screens in the preview on this page."}
            </p>
            <div className="mt-8">
              <StoreButton />
            </div>

            {!live && (
              <div className="rule mt-12 max-w-xl pt-8">
                <h2 className="h-sub">Tell me when it&apos;s live</h2>
                <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
                  Leave your name and email, and we will write to you when Frze is on Google Play.
                </p>
                <NotifyForm className="mt-6" />
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-5">
            <AppDemo />
          </div>
        </div>
      </section>

      {/* What you need */}
      <section className="on-night">
        <div className="wrap section grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="h-section">
              What you <em>need</em>
            </h2>
          </div>
          <dl className="border-b border-[var(--night-line)] lg:col-span-7 lg:col-start-6">
            {NEEDS.map((need) => (
              <div key={need.term} className="rule grid gap-2 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-[family-name:var(--font-display)] text-xl leading-snug">{need.term}</dt>
                <dd className="leading-relaxed text-[var(--on-night-muted)]">{need.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Further reading */}
      <section className="wrap section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="h-section">Before you install</h2>
          </div>
          <ul className="border-b border-[var(--border)] lg:col-span-7 lg:col-start-6">
            {MORE.map((item) => (
              <li key={item.href} className="rule">
                <Link href={item.href} className="group flex items-center justify-between gap-6 py-6">
                  <span>
                    <span className="block font-[family-name:var(--font-display)] text-2xl leading-snug transition-colors group-hover:text-[var(--accent)]">
                      {item.label}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
