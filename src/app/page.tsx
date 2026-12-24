import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { ArrowLink, Button, SectionHead } from "@/components/ui/Primitives";
import { AppDemo } from "@/components/app/AppDemo";
import { TopicExplorer } from "@/components/sections/TopicExplorer";
import { SessionCost } from "@/components/sections/SessionCost";
import { GetAppBand } from "@/components/sections/GetAppBand";

// openGraphFor() carries the layout's og:site_name, type and locale along with og:url.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraphFor("/"),
};

const siteUrl = FRZE_CONFIG.siteUrl.replace(/\/$/, "");

/**
 * The app itself, for search engines. Only present once the Google Play listing
 * exists (FRZE_CONFIG.playStoreLive): before that there is nothing to point at.
 * No aggregateRating or review on purpose. Add one only from real Play ratings.
 */
const appLd = FRZE_CONFIG.playStoreLive
  ? [
      {
        "@type": "MobileApplication",
        "@id": `${siteUrl}/#app`,
        name: "Frze",
        alternateName: "Frze App",
        description: FRZE_CONFIG.description,
        operatingSystem: "Android",
        applicationCategory: "LifestyleApplication",
        url: `${siteUrl}/download`,
        installUrl: FRZE_CONFIG.playStoreUrl,
        sameAs: [FRZE_CONFIG.playStoreUrl],
        countriesSupported: "IN",
        // Installing is free; sessions are paid by the minute from the in-app wallet.
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ]
  : [];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Frze",
      alternateName: "Frze App",
      legalName: FRZE_CONFIG.legalEntity,
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/app_icon.png`,
        width: 1024,
        height: 1024,
      },
      slogan: FRZE_CONFIG.tagline,
      ...(FRZE_CONFIG.playStoreLive ? { sameAs: [FRZE_CONFIG.playStoreUrl] } : {}),
      email: FRZE_CONFIG.supportEmail,
      telephone: [FRZE_CONFIG.supportPhone, FRZE_CONFIG.supportPhone2],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: FRZE_CONFIG.supportEmail,
          telephone: FRZE_CONFIG.supportPhone,
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: FRZE_CONFIG.supportEmail,
          telephone: FRZE_CONFIG.supportPhone2,
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Frze",
      alternateName: "Frze App",
      url: `${siteUrl}/`,
      description: FRZE_CONFIG.description,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    ...appLd,
  ],
};

const STEPS = [
  {
    title: "Choose a guide",
    body: "Browse by what you need help with, see each person's focus and rate, then call by voice or video.",
  },
  {
    title: "Talk it through",
    body: "A private 1-on-1 session. Before every call the app reminds both sides to keep the conversation in the app.",
  },
  {
    title: "Pay by the minute",
    body: "No subscription. You pay only for the minutes a session actually runs, from the wallet in the app.",
  },
];

const IS = [
  "Honest, practical advice on dating, breakups and relationships",
  "Private 1-on-1 sessions by voice or video",
  "Guides who are reviewed before their profile appears",
  "A per-minute rate you see before you call",
];

const IS_NOT = [
  "A dating or matchmaking app",
  "Companionship, flirting or a way to meet people offline",
  "Medical, legal or financial advice",
  "A subscription",
];

const SAFETY = [
  {
    title: "Report or block from the call screen",
    body: "A flag button sits on every call. Either option ends the call at once, and reports are reviewed within 24 hours.",
  },
  {
    title: "Your number stays yours",
    body: "A guide never sees your phone number, and calls are not recorded.",
  },
  {
    title: "Everything stays in the app",
    body: "Sharing contact details, arranging to meet, or paying outside the app is not allowed, for callers and guides alike.",
  },
];

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="overflow-hidden border-b border-[var(--border)]">
        <div className="wrap grid items-center gap-14 pb-16 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <h1 className="h-display">
              Freeze the <em>moment</em>
            </h1>
            <p className="lead mt-8 max-w-xl">
              Before you send that message or make that decision, get an honest second opinion. The Frze app is private
              1-on-1 advice for dating, breakups and relationships, by voice or video call.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="/download" variant="primary" size="lg">
                Get the app
              </Button>
              <ArrowLink href="/how-it-works">See how a session works</ArrowLink>
            </div>
            <dl className="mt-14 grid max-w-xl grid-cols-3 border-t border-[var(--border)] text-sm">
              {[
                ["Format", "Voice or video"],
                ["Cost", "Per minute, no subscription"],
                ["Available on", "Android, in India"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-[var(--border)] py-4 pr-4">
                  <dt className="text-[var(--text-muted)]">{k}</dt>
                  <dd className="mt-1 font-semibold text-[var(--text)]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <AppDemo />
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            title={
              <>
                Start with what is <em>going on</em>
              </>
            }
            lead="In the app you can filter guides by topic. These are the ten topics, with the kind of questions people bring."
          />
          <div className="mt-12">
            <TopicExplorer />
          </div>
        </div>
      </section>

      {/* How a session works */}
      <section className="section border-t border-[var(--border)]">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              title={
                <>
                  How a session <em>works</em>
                </>
              }
            />
            <ArrowLink href="/how-it-works">Walk through it step by step</ArrowLink>
          </div>
          <ol className="mt-12 grid border-t border-[var(--border)] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="border-b border-[var(--border)] py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <span className="font-[family-name:var(--font-display)] text-6xl italic leading-none text-[var(--accent)]">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-[var(--text)]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cost */}
      <section className="on-night">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="h-section">
              You pay for the <em>minutes</em>, nothing else
            </h2>
            <p className="lead mt-5 max-w-lg">
              Add money to your wallet in the app and use it for voice and video calls. A ten-minute call costs ten
              minutes. There is no plan to cancel and nothing renews.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--on-night-muted)]">
              In the Android app, wallet top-ups are paid through Google Play.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SessionCost className="text-white" />
          </div>
        </div>
      </section>

      {/* Is / is not */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            title={
              <>
                What Frze is, and what it is <em>not</em>
              </>
            }
          />
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            {[
              { heading: "Frze is", items: IS, mark: "+" },
              { heading: "Frze is not", items: IS_NOT, mark: "–" },
            ].map((col) => (
              <div key={col.heading}>
                <h3 className="h-sub">{col.heading}</h3>
                <ul className="mt-5 border-t border-[var(--border)]">
                  {col.items.map((item) => (
                    <li key={item} className="flex gap-4 border-b border-[var(--border)] py-4 text-[var(--text)]">
                      <span aria-hidden="true" className="w-4 shrink-0 font-semibold text-[var(--accent)]">
                        {col.mark}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="section border-t border-[var(--border)]">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">
              You stay in <em>control</em>
            </h2>
            <div className="mt-7">
              <ArrowLink href="/safety">Try the safety controls</ArrowLink>
            </div>
          </div>
          <ul className="border-t border-[var(--border)] lg:col-span-8">
            {SAFETY.map((s) => (
              <li key={s.title} className="grid gap-2 border-b border-[var(--border)] py-6 sm:grid-cols-5 sm:gap-8">
                <h3 className="font-semibold text-[var(--text)] sm:col-span-2">{s.title}</h3>
                <p className="leading-relaxed text-[var(--text-muted)] sm:col-span-3">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guides */}
      <section className="border-t border-[var(--border)]">
        <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="h-sub">Give advice on what you understand well</h2>
            <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
              Guides choose their topics and their hours, and are paid for every minute of a session. Each application
              is reviewed before the profile appears.
            </p>
          </div>
          <ArrowLink href="/join-us">Become a guide</ArrowLink>
        </div>
      </section>

      <GetAppBand />
    </div>
  );
}
