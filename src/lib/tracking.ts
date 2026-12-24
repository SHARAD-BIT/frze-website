/**
 * Ad tracking for the website (Meta Pixel and Google Analytics 4).
 *
 * Nothing here runs unless an ID is set in the build environment:
 *   NEXT_PUBLIC_META_PIXEL_ID       e.g. 1234567890123456
 *   NEXT_PUBLIC_GA_MEASUREMENT_ID   e.g. G-ABCDE12345
 * The scripts load only after the visitor accepts the cookie banner.
 * NEXT_PUBLIC_ values are fixed at build time, so rebuild after changing them.
 */

// Each variable must be read by its full name so Next.js can inline it.
const RAW_PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
const RAW_GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

// Checked against a strict shape because the IDs end up in a script URL.
export const PIXEL_ID = /^\d{6,20}$/.test(RAW_PIXEL) ? RAW_PIXEL : "";
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(RAW_GA) ? RAW_GA : "";
export const TRACKING_ENABLED = Boolean(PIXEL_ID || GA_ID);

export type Consent = "granted" | "denied";
export type TrackEvent = "play_store_click" | "waitlist_signup" | "contact_submit";

const CONSENT_KEY = "frze-consent";
const ATTRIBUTION_KEY = "frze-attribution";
const ATTRIBUTION_DAYS = 30;
export const CONSENT_EVENT = "frze:consent";
export const OPEN_BANNER_EVENT = "frze:open-cookie-banner";

const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CLICK_ID_KEYS = ["fbclid", "gclid"] as const;

type Attribution = Partial<Record<(typeof CAMPAIGN_KEYS)[number] | (typeof CLICK_ID_KEYS)[number], string>>;

interface Win extends Window {
  fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: unknown };
  _fbq?: unknown;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}
const w = (): Win => window as Win;

/* ----------------------------- consent ----------------------------- */

export function getConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  const before = getConsent();
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    if (value === "denied") window.localStorage.removeItem(ATTRIBUTION_KEY);
  } catch {
    /* storage blocked: the choice only lasts for this page view */
  }
  if (value === "denied" && before === "granted") clearTrackingCookies();
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}

/** Best effort: removes the cookies Meta and Google set, when a visitor withdraws consent. */
function clearTrackingCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_fbp" || n === "_fbc" || n === "_ga" || n.startsWith("_ga_"));
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, ...(parts.length > 2 ? [parts.slice(-2).join(".")] : []), `.${parts.slice(-2).join(".")}`];
  for (const name of names) {
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/* --------------------------- attribution --------------------------- */

function fromUrl(search: string, includeClickIds: boolean): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  const keys = includeClickIds ? [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS] : CAMPAIGN_KEYS;
  for (const k of keys) {
    const v = params.get(k)?.trim();
    if (v) out[k] = v.slice(0, 120);
  }
  return out;
}

function fromStore(): Attribution {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { at?: number; data?: Attribution };
    if (!parsed.at || Date.now() - parsed.at > ATTRIBUTION_DAYS * 864e5) {
      window.localStorage.removeItem(ATTRIBUTION_KEY);
      return {};
    }
    return parsed.data ?? {};
  } catch {
    return {};
  }
}

/** Call on every page view. Keeps the latest ad click for 30 days, but only with consent. */
export function captureAttribution() {
  if (getConsent() !== "granted") return;
  const found = fromUrl(window.location.search, true);
  if (Object.keys(found).length === 0) return;
  try {
    window.localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({ at: Date.now(), data: found }));
  } catch {
    /* ignore */
  }
}

/**
 * Adds the campaign details to a Google Play link as the install `referrer`, so the
 * Play install referrer carries the ad campaign into the app. Click IDs (fbclid, gclid)
 * are only included once the visitor has accepted tracking.
 */
export function withPlayReferrer(href: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== "play.google.com") return href;

  const consented = getConsent() === "granted";
  const current = fromUrl(window.location.search, consented);
  const stored = consented ? fromStore() : {};
  const merged: Attribution = Object.keys(current).length ? current : stored;

  const ref = new URLSearchParams();
  if (Object.keys(merged).length) {
    for (const [k, v] of Object.entries(merged)) if (v) ref.set(k, v);
  } else {
    ref.set("utm_source", "frzeapp.in");
    ref.set("utm_medium", "website");
  }
  url.searchParams.set("referrer", ref.toString());
  return url.toString();
}

/* ------------------------------ loaders ---------------------------- */

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function loadTrackers() {
  const win = w();
  if (PIXEL_ID && !win.fbq) {
    // Standard Meta Pixel bootstrap: calls queue up until fbevents.js arrives.
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) (fbq.callMethod as (...a: unknown[]) => void)(...args);
      else fbq.queue.push(args);
    } as unknown as NonNullable<Win["fbq"]> & { queue: unknown[]; push: unknown; loaded: boolean; version: string };
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    win.fbq = fbq;
    win._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL_ID);
  }
  if (GA_ID && !win.gtag) {
    win.dataLayer = win.dataLayer || [];
    win.gtag = function () {
      // gtag.js needs the `arguments` object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    win.gtag("js", new Date());
    win.gtag("config", GA_ID, { send_page_view: false });
  }
}

/* ------------------------------ events ----------------------------- */

export function trackPageView() {
  if (getConsent() !== "granted") return;
  const win = w();
  win.fbq?.("track", "PageView");
  win.gtag?.("event", "page_view", {
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
  });
}

/** Sends one event to Meta and Google. Does nothing unless the visitor accepted tracking. */
export function trackEvent(event: TrackEvent) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  const win = w();
  switch (event) {
    case "waitlist_signup":
      win.fbq?.("track", "Lead");
      win.gtag?.("event", "generate_lead", { method: "launch_notification" });
      break;
    case "contact_submit":
      win.fbq?.("track", "Contact");
      win.gtag?.("event", "contact_form_submit");
      break;
    case "play_store_click":
      win.fbq?.("trackCustom", "PlayStoreClick");
      win.gtag?.("event", "play_store_click");
      break;
  }
}
