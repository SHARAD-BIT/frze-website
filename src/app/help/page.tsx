import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { FAQ_CATEGORIES } from "@/lib/faq-data";
import { ArrowLink } from "@/components/ui/Primitives";
import { FaqSearch } from "@/components/sections/FaqAccordion";
import { GetAppBand } from "@/components/sections/GetAppBand";

export const metadata: Metadata = {
  alternates: { canonical: "/help" },
  openGraph: openGraphFor("/help"),
  title: "Help and FAQ",
  description:
    "Answers about Frze advice sessions: topics, per-minute rates, the wallet and refunds, privacy, reporting and blocking, becoming a guide, and your account.",
};

export default function HelpPage() {
  return (
    <div>
      <section className="wrap pb-12 pt-14 sm:pt-20 lg:pb-16">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className="h-display lg:col-span-7">
            Help and <em>answers</em>
          </h1>
          <p className="lead lg:col-span-5">
            Search the questions below, or pick a subject. If yours is not covered, write to us and we will reply by
            email.
          </p>
        </div>
      </section>

      <section className="wrap pb-16 lg:pb-24">
        <FaqSearch categories={FAQ_CATEGORIES} />
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="wrap grid gap-x-10 gap-y-8 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <h2 className="h-sub">Reach the Frze team</h2>
            <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
              For anything the answers above do not cover.
            </p>
          </div>
          <dl className="grid lg:col-span-8 sm:grid-cols-3">
            <div className="border-t border-[var(--border)] py-5 sm:pr-6">
              <dt className="text-sm text-[var(--text-muted)]">Email</dt>
              <dd className="mt-1.5 break-words font-semibold">
                <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="hover:text-[var(--accent)]">
                  {FRZE_CONFIG.supportEmail}
                </a>
              </dd>
            </div>
            <div className="border-t border-[var(--border)] py-5 sm:pr-6">
              <dt className="text-sm text-[var(--text-muted)]">Phone</dt>
              <dd className="mt-1.5 font-semibold">
                <a href={FRZE_CONFIG.supportPhoneHref} className="block whitespace-nowrap hover:text-[var(--accent)]">
                  {FRZE_CONFIG.supportPhone}
                </a>
                <a href={FRZE_CONFIG.supportPhone2Href} className="mt-1 block whitespace-nowrap hover:text-[var(--accent)]">
                  {FRZE_CONFIG.supportPhone2}
                </a>
              </dd>
            </div>
            <div className="border-t border-[var(--border)] py-5">
              <dt className="text-sm text-[var(--text-muted)]">Contact form</dt>
              <dd className="mt-1.5">
                <ArrowLink href="/contact">Write to us</ArrowLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <GetAppBand />
    </div>
  );
}
