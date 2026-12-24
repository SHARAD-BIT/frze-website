import type { Metadata } from "next";
import React from "react";
import { AppDemo } from "@/components/app/AppDemo";
import { GetAppBand } from "@/components/sections/GetAppBand";
import { NotifyForm } from "@/components/sections/NotifyForm";
import { StoreButton } from "@/components/ui/Primitives";
import { FRZE_CONFIG } from "@/lib/frze-data";

const live = FRZE_CONFIG.playStoreLive;

/**
 * Landing page for paid ads (Meta, Google). It has one action: install the app, or,
 * before launch, leave an email to be told when it is live. Kept out of search results
 * so it does not compete with the normal pages.
 */
export const metadata: Metadata = {
  title: "Frze: private advice by voice or video",
  description:
    "Private 1-on-1 advice for dating, breakups and relationships, by voice or video call. Pay by the minute, no subscription.",
  robots: { index: false, follow: true },
};

export default function GoPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-[var(--border)]">
        <div className="wrap grid items-center gap-14 pb-16 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <h1 className="h-display">
              Freeze the <em>moment</em>
            </h1>
            <p className="lead mt-8 max-w-xl">
              Before you send that message or make that decision, get an honest second opinion. Frze is private 1-on-1
              advice for dating, breakups and relationships, by voice or video call.
            </p>

            {live ? (
              <div className="mt-9">
                <StoreButton />
              </div>
            ) : (
              <div className="mt-9 max-w-xl">
                <p className="font-semibold">Frze is coming soon on Google Play.</p>
                <p className="mt-2 leading-relaxed text-[var(--text-muted)]">
                  Leave your name and email, and we will write to you the day it is live.
                </p>
                <NotifyForm className="mt-6" />
              </div>
            )}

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
          <div className="min-w-0 lg:col-span-5">
            <AppDemo />
          </div>
        </div>
      </section>

      <GetAppBand secondary={{ href: "/safety", label: "How Frze keeps sessions safe" }} />
    </>
  );
}
