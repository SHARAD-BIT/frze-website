import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { Check, X } from "lucide-react";
import { ArrowLink, SectionHead, StoreButton } from "@/components/ui/Primitives";
import { GetAppBand } from "@/components/sections/GetAppBand";
import { GuideProfileBuilder } from "@/components/sections/GuideProfileBuilder";

export const metadata: Metadata = {
  alternates: { canonical: "/join-us" },
  openGraph: openGraphFor("/join-us"),
  title: "Become a guide",
  description:
    "Give 1-on-1 relationship advice on Frze by voice or video call. Preview your guide profile, see the application steps, how you are paid and the standards every guide follows.",
};

const AT_A_GLANCE = [
  { term: "Where you apply", detail: "Inside the Frze app, in the area the app calls Host Hub." },
  { term: "What you do", detail: "Take 1-on-1 voice and video advice sessions on the relationship topics you choose." },
  { term: "Before you appear", detail: "The Frze team reviews every application and approves the profile first." },
];

/** The application screens, in the order the app shows them. */
const STEPS = [
  {
    title: "Basic details",
    body: "Your full name, a display handle, the languages you speak and your state and district. This is how callers know who they are getting advice from.",
  },
  {
    title: "Topics you cover",
    body: "Pick the relationship topics you are confident advising on, such as dating clarity or moving on from a breakup. Callers find guides by topic, so choose the ones you know well.",
  },
  {
    title: "Photos",
    body: "Add one to three clear, recent photos of yourself. Edited, AI-generated or borrowed photos are not accepted.",
  },
  {
    title: "A short voice intro",
    body: "Record up to 30 seconds: your name, the topics you help with and how your advice helps. Callers hear it before they call, and you can re-record it as often as you like. A video intro is optional.",
  },
  {
    title: "Tagline and bio",
    body: "Write one line on what you help with, then fill in “How you help callers”: which relationship situations you understand well and how a session with you helps. The app suggests wording from your topics if you want a starting point.",
  },
  {
    title: "Call formats and rate",
    body: "Choose voice sessions, video sessions or both. The same screen shows your rate per minute and explains how earnings work.",
  },
  {
    title: "Availability",
    body: "Take calls whenever you are online, or set weekly hours for each day. You can change this at any time and pause calls while you are away.",
  },
  {
    title: "Review and approval",
    body: "Check the preview of your profile, agree to the standards and submit. The Frze team reviews your details and notifies you when the profile is approved. If something needs changing, the app tells you what to edit and you can submit again.",
  },
];

const GUIDES_DO = [
  "Be respectful and kind in every conversation.",
  "Describe your interests and experience honestly.",
  "Keep every session honest and focused on helpful advice.",
  "Use only your own, recent photos.",
  "Keep all contact and every payment inside the app.",
];

const GUIDES_NEVER = [
  "Flirt with a caller or offer romantic companionship.",
  "Arrange to meet a caller offline.",
  "Ask for or share personal contact details, or take payment outside the app.",
  "Give medical, legal or financial advice.",
  "Share or ask for sexual content.",
  "Harass, threaten or use hate speech.",
  "Impersonate another person or brand, or use fake, edited or AI-generated photos.",
];

const PAYMENT_FACTS = [
  {
    term: "Your rate",
    detail: "Your rate per minute is shown on your profile, so a caller knows the price before the call starts.",
  },
  {
    term: "Earnings wallet",
    detail: "After each call, your share is added to the Earnings wallet in the app.",
  },
  {
    term: "Bank payout",
    detail:
      "You withdraw from the Earnings wallet to your bank account. Frze verifies the account first: your bank details and identity documents are checked.",
  },
  {
    term: "Current numbers",
    detail:
      "The platform fee, the rates and any minimum for a withdrawal are set in the app and can change. The app shows the current numbers before you start, so check them there.",
  },
];

export default function JoinUsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--border)]">
        <div className="wrap section">
          <h1 className="h-display max-w-5xl">
            Give advice on what you <em>understand well</em>
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="lead max-w-2xl">
                Guides on Frze take private 1-on-1 advice sessions, by voice or video call, with callers who are
                working through dating, a breakup or a relationship decision. You choose the topics you cover and the
                hours you are available.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <StoreButton />
                <ArrowLink href="/contact?type=Become%20a%20Host">Ask a question first</ArrowLink>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                The application is filled in inside the app. The contact form is for questions only.
              </p>
            </div>

            <dl className="self-end border-b border-[var(--border)] lg:col-span-5">
              {AT_A_GLANCE.map((row) => (
                <div key={row.term} className="grid gap-1 border-t border-[var(--border)] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-[var(--text)]">{row.term}</dt>
                  <dd className="text-sm leading-relaxed text-[var(--text-muted)]">{row.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Interactive profile preview */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="wrap section">
          <SectionHead
            title={
              <>
                See your profile the way <em>callers</em> will
              </>
            }
            lead="A caller chooses a guide from a profile like this one. Try a name, your topics, a tagline and your languages, and the profile on the right changes as you go."
          />
          <GuideProfileBuilder className="mt-14" />
        </div>
      </section>

      {/* Application steps */}
      <section>
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="h-section">How applying works</h2>
              <p className="lead mt-5">
                The application is a set of short screens in the app. You can stop part-way and continue later.
              </p>
              <p className="mt-5 text-[var(--text-muted)]">
                Each application is reviewed by the Frze team before the profile appears to callers.
              </p>
            </div>
          </div>

          <ol role="list" className="border-b border-[var(--border)] lg:col-span-8">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[3.25rem_1fr] gap-x-4 border-t border-[var(--border)] py-7 sm:grid-cols-[6rem_1fr] sm:gap-x-8 sm:py-9"
              >
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-display)] text-5xl leading-[0.9] text-[var(--text)] sm:text-7xl"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="h-sub">{step.title}</h3>
                  <p className="mt-2.5 max-w-xl leading-relaxed text-[var(--text-muted)]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Standards */}
      <section className="on-night">
        <div className="wrap section">
          <SectionHead
            title="Standards for safe, respectful advice"
            lead="Frze is for honest relationship guidance and perspective. It is not a dating or companionship service, and every guide agrees to these standards before submitting an application."
          />

          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="h-sub">Guides do</h3>
              <ul role="list" className="mt-6 border-b border-[var(--night-line)]">
                {GUIDES_DO.map((line) => (
                  <li key={line} className="rule flex items-start gap-3 py-4 leading-relaxed">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--on-night-muted)]" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="h-sub">Guides never</h3>
              <ul role="list" className="mt-6 border-b border-[var(--night-line)]">
                {GUIDES_NEVER.map((line) => (
                  <li key={line} className="rule flex items-start gap-3 py-4 leading-relaxed">
                    <X className="mt-1 h-4 w-4 shrink-0 text-[var(--coral)]" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <p className="max-w-2xl leading-relaxed text-[var(--on-night-muted)]">
              Reports are reviewed within 24 hours. Accounts that break these standards are removed.
            </p>
            <ArrowLink href="/community-guidelines">Read the community guidelines</ArrowLink>
          </div>
        </div>
      </section>

      {/* Payment */}
      <section>
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h-section">How you are paid</h2>
            <p className="lead mt-5">
              Callers pay your rate for every minute you talk. Frze keeps a platform fee and the rest is yours.
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="border-b border-[var(--border)]">
              {PAYMENT_FACTS.map((row) => (
                <div key={row.term} className="grid gap-1.5 border-t border-[var(--border)] py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="font-semibold text-[var(--text)]">{row.term}</dt>
                  <dd className="leading-relaxed text-[var(--text-muted)]">{row.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              Frze does not promise any level of earnings. What you receive depends on how many callers choose you and
              how long your sessions run.
            </p>
          </div>
        </div>
      </section>

      <GetAppBand
        title={
          <>
            Apply from the <em>Frze app</em>
          </>
        }
        lead="The application is in the Frze app for Android. Open Host Hub and follow the steps. Your profile appears to callers once the Frze team has approved it."
        secondary={{ href: "/safety", label: "Read the safety standards" }}
      />
    </div>
  );
}
