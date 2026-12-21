import React from "react";
import Link from "next/link";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { POLICY_LINKS } from "@/components/layout/Footer";

export function LegalLayout({
  title,
  updatedAt = "December 15, 2026",
  children,
}: {
  title: string;
  updatedAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap section">
      <div className="grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Policies" className="lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[var(--text)]">Policies</p>
            <ul className="mt-3 space-y-2 text-sm">
              {POLICY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[var(--text-muted)] hover:text-[var(--accent)]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="lg:col-span-9">
          <header className="border-b border-[var(--border)] pb-7">
            <h1 className="h-section">{title}</h1>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
              Last updated {updatedAt} · {FRZE_CONFIG.legalEntity} ·{" "}
              <a href={`mailto:${FRZE_CONFIG.supportEmail}`} className="text-[var(--accent)] hover:underline">{FRZE_CONFIG.supportEmail}</a>{" "}
              ·{" "}
              <a href={FRZE_CONFIG.supportPhoneHref} className="text-[var(--accent)] hover:underline">{FRZE_CONFIG.supportPhone}</a>{" "}
              ·{" "}
              <a href={FRZE_CONFIG.supportPhone2Href} className="text-[var(--accent)] hover:underline">{FRZE_CONFIG.supportPhone2}</a>
            </p>
          </header>

          <div className="max-w-3xl space-y-5 pt-8 text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-[var(--text)] [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[var(--text)] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:text-[var(--text)]">
            {children}
          </div>
        </article>
      </div>
    </div>
  );
}
