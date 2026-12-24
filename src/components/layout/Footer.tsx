import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FRZE_CONFIG, NAV_LINKS } from "@/lib/frze-data";
import { CookieSettingsLink } from "@/components/tracking/Tracking";

export const POLICY_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/refund-policy", label: "Wallet & Refund Policy" },
  { href: "/community-guidelines", label: "Community Guidelines" },
  { href: "/delete-account", label: "Account Deletion" },
];

const SOCIAL_LINKS = [
  {
    href: FRZE_CONFIG.instagramUrl,
    label: "Frze on Instagram",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: FRZE_CONFIG.whatsappUrl,
    label: "Chat with Frze on WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.93L2 22l5.2-1.48A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.88.9-3-.2-.31a8.2 8.2 0 1 1 6.87 3.76Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.75 1.58.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.5-.27Z" />
      </svg>
    ),
  },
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
            <ul className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--night-line)] text-white transition-colors hover:bg-white/10"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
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
              <CookieSettingsLink className={linkClass} />
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={`mailto:${FRZE_CONFIG.supportEmail}`} className={linkClass}>{FRZE_CONFIG.supportEmail}</a></li>
              <li><a href={FRZE_CONFIG.supportPhoneHref} className={linkClass}>{FRZE_CONFIG.supportPhone}</a></li>
              <li><a href={FRZE_CONFIG.supportPhone2Href} className={linkClass}>{FRZE_CONFIG.supportPhone2}</a></li>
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
