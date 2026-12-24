import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import React from "react";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { ArrowLink } from "@/components/ui/Primitives";
import { ContactForm } from "@/components/sections/ContactForm";
import { GetAppBand } from "@/components/sections/GetAppBand";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  openGraph: openGraphFor("/contact"),
  title: "Contact",
  description:
    "Write to the Frze team about a session, your wallet, your account, a safety concern, or becoming a guide. Email and phone details are on this page.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const requested = Array.isArray(params.type) ? params.type[0] : params.type;
  const defaultType = requested || "Caller Support";

  return (
    <div>
      <section className="wrap section">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="h-section">
              Write to the <em>Frze</em> team
            </h1>
            <p className="lead mt-5">
              Ask about a session, your wallet or your account, report a safety concern, or find out about becoming a
              guide. Use the form, or reach us directly.
            </p>

            <dl className="mt-10 border-b border-[var(--border)]">
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-[var(--border)] py-4">
                <dt className="text-sm text-[var(--text-muted)]">Email</dt>
                <dd className="min-w-0 break-words font-semibold">
                  <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="hover:text-[var(--accent)]">
                    {FRZE_CONFIG.supportEmail}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-[var(--border)] py-4">
                <dt className="text-sm text-[var(--text-muted)]">Phone</dt>
                <dd className="font-semibold">
                  <a href={FRZE_CONFIG.supportPhoneHref} className="block hover:text-[var(--accent)]">
                    {FRZE_CONFIG.supportPhone}
                  </a>
                  <a href={FRZE_CONFIG.supportPhone2Href} className="mt-1 block hover:text-[var(--accent)]">
                    {FRZE_CONFIG.supportPhone2}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-[var(--border)] py-4">
                <dt className="text-sm text-[var(--text-muted)]">Company</dt>
                <dd className="font-semibold">{FRZE_CONFIG.legalEntity}</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-[var(--border)] py-4">
                <dt className="text-sm text-[var(--text-muted)]">Location</dt>
                <dd className="font-semibold">{FRZE_CONFIG.location}</dd>
              </div>
            </dl>

            <p className="mt-8 leading-relaxed text-[var(--text-muted)]">
              Safety reports are reviewed within 24 hours. Many everyday questions are already answered on the help
              page.
            </p>
            <ArrowLink href="/help" className="mt-5">
              Search the help page
            </ArrowLink>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm key={defaultType} defaultType={defaultType} />
          </div>
        </div>
      </section>

      <GetAppBand />
    </div>
  );
}
