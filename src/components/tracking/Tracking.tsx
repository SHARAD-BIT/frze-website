"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CONSENT_EVENT,
  OPEN_BANNER_EVENT,
  TRACKING_ENABLED,
  captureAttribution,
  getConsent,
  loadTrackers,
  setConsent,
  trackEvent,
  trackPageView,
  withPlayReferrer,
  type Consent,
} from "@/lib/tracking";

const PLAY_LINK = 'a[href^="https://play.google.com/"]';

/**
 * Mounted once in the root layout.
 * - Tags every Google Play link with the ad campaign (the Play install referrer).
 * - With Meta Pixel / GA4 IDs set and the visitor's consent: loads them, sends page views
 *   and the Play Store click event.
 * - Shows the cookie banner only when an ID is set, so it is invisible until ads are set up.
 */
export function Tracking() {
  const pathname = usePathname();
  const [consent, setConsentState] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);

  // Read the stored choice after hydration, and follow later changes.
  useEffect(() => {
    setConsentState(getConsent());
    setReady(true);
    const onConsent = (e: Event) => {
      setConsentState((e as CustomEvent<Consent>).detail);
      setBannerOpen(false);
    };
    const onOpen = () => setBannerOpen(true);
    window.addEventListener(CONSENT_EVENT, onConsent);
    window.addEventListener(OPEN_BANNER_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      window.removeEventListener(OPEN_BANNER_EVENT, onOpen);
    };
  }, []);

  // Withdrawing consent after it was granted: reload so the loaded scripts are dropped.
  const [wasGranted, setWasGranted] = useState(false);
  useEffect(() => {
    if (consent === "granted") setWasGranted(true);
    else if (consent === "denied" && wasGranted) window.location.reload();
  }, [consent, wasGranted]);

  // Load the trackers and count each page view.
  useEffect(() => {
    if (!ready || consent !== "granted" || !TRACKING_ENABLED) return;
    loadTrackers();
    captureAttribution();
    trackPageView();
  }, [ready, consent, pathname]);

  // Tag Play Store links just before they are used, and count the click.
  useEffect(() => {
    const tag = (target: EventTarget | null) => {
      const a = (target as Element | null)?.closest?.(PLAY_LINK) as HTMLAnchorElement | null;
      if (a) a.href = withPlayReferrer(a.href);
      return a;
    };
    const onPrepare = (e: Event) => void tag(e.target);
    const onClick = (e: Event) => {
      if (tag(e.target)) trackEvent("play_store_click");
    };
    document.addEventListener("pointerover", onPrepare, true);
    document.addEventListener("focusin", onPrepare, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerover", onPrepare, true);
      document.removeEventListener("focusin", onPrepare, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (!TRACKING_ENABLED || !ready) return null;
  if (!bannerOpen && consent !== null) return null;

  const choose = (value: Consent) => setConsent(value);
  const button =
    "h-10 flex-1 rounded-full border border-white/50 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:flex-none";

  return (
    <div
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl bg-[var(--night)] p-5 text-white shadow-2xl ring-1 ring-white/10 sm:p-6"
    >
      <p className="text-sm leading-relaxed text-[var(--on-night-muted)]">
        With your permission, Meta and Google set cookies on this site so we can see which ads bring people to Frze and
        how the site is used. Nothing is set unless you accept. Read the{" "}
        <Link href="/privacy" className="font-semibold text-white underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("granted")} className={button}>
          Accept
        </button>
        <button type="button" onClick={() => choose("denied")} className={button}>
          Decline
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie banner. Renders nothing until an ad ID is configured. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  if (!TRACKING_ENABLED) return null;
  return (
    <li>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_BANNER_EVENT))}
        className={`text-left ${className}`}
      >
        Cookie settings
      </button>
    </li>
  );
}
