import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FRZE_CONFIG, NAV_LINKS } from "@/lib/frze-data";

export const POLICY_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/refund-policy", label: "Wallet & Refund Policy" },
  { href: "/community-guidelines", label: "Community Guidelines" },
  { href: "/delete-account", label: "Account Deletion" },
];

export function Footer() {
  const linkClass = "text-[var(--on-night-muted)] transition-colors hover:text-white";
  return (
    <footer className="on-night">
      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Frze home" className="inline-block">
              <BrandLogo className="h-14 w-auto text-white" />
            </Link>
            <p className="mt-3 font-[family-name:var(--font-display)] text-2xl italic text-white">
              {FRZE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--on-night-muted)]">
              Private 1-on-1 advice sessions for dating clarity, breakup recovery and relationship decisions.
            </p>
          </div>

          <nav aria-label="Site" className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Frze</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[...NAV_LINKS, { href: "/download", label: "Get the app" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Policies" className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Policies</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POLICY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={`mailto:${FRZE_CONFIG.supportEmail}`} className={linkClass}>{FRZE_CONFIG.supportEmail}</a></li>
              <li><a href={FRZE_CONFIG.supportPhoneHref} className={linkClass}>{FRZE_CONFIG.supportPhone}</a></li>
              <li className="text-[var(--on-night-muted)]">{FRZE_CONFIG.location}</li>
              <li><Link href="/contact" className={linkClass}>Send us a message</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--night-line)] pt-6 text-xs text-[var(--on-night-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {FRZE_CONFIG.legalEntity}. All rights reserved.</p>
          <p>{FRZE_CONFIG.eligibility}</p>
        </div>
      </div>
    </footer>
  );
}
