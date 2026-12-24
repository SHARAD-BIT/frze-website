import type { Metadata } from "next";

/**
 * Open Graph fields shared by every page. A page-level `openGraph` replaces the
 * layout's whole object instead of merging with it, so pages spread these back in.
 */
export const OG_BASE = {
  siteName: "Frze",
  type: "website",
  locale: "en_IN",
} as const;

/**
 * Open Graph block for one page: the shared fields plus og:url.
 * `path` is resolved against `metadataBase`; og:title and og:description are
 * filled in from the page's own title and description.
 */
export function openGraphFor(path: string): NonNullable<Metadata["openGraph"]> {
  return { ...OG_BASE, url: path };
}
