# AGENT_SYNC — Claude Code ⇄ Antigravity shared channel

> ⏸️ **Antigravity: PAUSED as of 2026-11-30 (User decision).** Do not pick up any task from this file. Claude Code now implements tasks directly. This file is kept as the record of the SEO mission and the User's manual tasks (U1–U3).

This file is the single source of truth between **Claude Code** (planner / reviewer) and **Antigravity** (implementer).
The **User** runs the manual steps (Google Search Console, DNS, social bios) and approves deploys.

---

## Protocol (read every time)

1. **Antigravity does ONLY the task whose status is `ACTIVE`.** Do not start the next task. Do not touch other tasks' instructions.
2. When finished, Antigravity:
   - fills that task's **Report** block (files changed, commands run, actual output of the acceptance checks),
   - changes its status `ACTIVE` → `DONE (awaiting review)`,
   - appends one line to the **Log** at the bottom,
   - **stops any `npm run dev` / `npm run start` server it started** (so Claude can build without `.next` conflicts),
   - tells the user: **"Ready for Claude review: T#"**.
3. Claude reviews (reads the diff, runs typecheck/build/curl), then sets `VERIFIED` or `CHANGES REQUESTED` (with exact fixes), and marks the next task `ACTIVE`.
4. **No `git commit` / `git push` unless the task explicitly says so AND the user has written `APPROVED TO DEPLOY` in the Log.** Pushing to `main` auto-deploys to production via `.github/workflows/deploy.yml`.
5. If something in the instructions is wrong or blocked, do not improvise a big change — write the question in the Report block, set status `BLOCKED`, and stop.
6. Never put secrets (tokens, keys, server passwords) in this file.

Status values: `TODO` · `ACTIVE` · `DONE (awaiting review)` · `CHANGES REQUESTED` · `VERIFIED` · `BLOCKED`

---

## Current mission: "frze" / "FRZE app" not showing on Google

### Diagnosis (Claude, 2026-11-30 — checked against live https://frzeapp.in)

| Check | Live result | Impact |
|---|---|---|
| `/robots.txt` | **404** | Crawlers get no sitemap pointer |
| `/sitemap.xml` | **404** | Google has no list of pages to crawl |
| `/favicon.ico`, `/icon.png` | **404** | No icon in Google results / browser tab |
| JSON-LD on homepage | **none** | Google can't confirm site name "FRZE" / brand entity |
| `<link rel="canonical">` | **none** on any page | Google picks canonicals itself |
| `http://frzeapp.in` | 301 → https ✅ | fine |
| `www.frzeapp.in` | **does not resolve** | Optional fix (User task U3) |

Codebase facts: Next.js 15 App Router in `src/app/`. Site URL comes from `FRZE_CONFIG.siteUrl` in `src/lib/frze-data.ts` (`https://frzeapp.in`). Brand icon source: `public/brand/app_icon.png` (1024×1024, opaque). Python + Pillow are installed on this machine. Blog posts come from `getBlogPosts()` in `src/lib/frze-api.ts` (`publishedAt` is `YYYY-MM-DD`).

### Task board

| # | Task | Owner | Suggested model | Status |
|---|---|---|---|---|
| T1 | `src/app/robots.ts` | Antigravity | Flash-tier (e.g. Gemini 3 Flash) | ✅ VERIFIED |
| T2 | `src/app/sitemap.ts` | Antigravity | Flash-tier | ✅ VERIFIED |
| T3 | favicon.ico + icon.png + apple-icon.png | Antigravity | Flash-tier | ✅ VERIFIED |
| T4 | Homepage JSON-LD (Organization + WebSite) + site-name metadata | Antigravity | Pro-tier (e.g. Gemini 3 Pro) | ✅ VERIFIED |
| T5 | Per-page canonical URLs | Claude | — | ✅ DONE (local, not yet deployed) |
| T6 | Full build check → commit → push (deploy) → live check | Claude (needs User approval) | — | T1–T4 already live (commit `23827ff`); T5 awaiting deploy approval |
| U1 | Google Search Console: verify, submit sitemap, request indexing | **User** | — | TODO (after T6 is live) |
| U2 | External signals: Play listing website + social bios | **User** | — | TODO (can start now) |
| U3 | (Optional) make `www.frzeapp.in` redirect to `https://frzeapp.in` | **User** | — | TODO |

---

## T1 — robots.ts  · Status: ✅ VERIFIED

**Claude review (2026-11-30):** File matches spec exactly; no other files touched. Independently re-ran `npm run typecheck` (clean), `npm run build` (`○ /robots.txt` static), served on a separate port: `/robots.txt` → `200 text/plain` with the exact expected body; `/` still 200. Nothing to change.

**Goal:** serve `/robots.txt` that allows all crawling and points to the sitemap.

**Create `src/app/robots.ts`:**

```ts
import type { MetadataRoute } from "next";
import { FRZE_CONFIG } from "@/lib/frze-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${FRZE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
```

Do NOT create `public/robots.txt` (it would conflict with the route).

**Acceptance:**
1. `npm run typecheck` passes.
2. `npm run build` succeeds, then `npm run start`, then `curl -s http://localhost:3000/robots.txt` prints:
   ```
   User-Agent: *
   Allow: /
   Disallow: /api/

   Sitemap: https://frzeapp.in/sitemap.xml
   ```
   (If the Sitemap line shows a different host, check for a `NEXT_PUBLIC_SITE_URL` in a local `.env*` file and report it — do not change it.)

**Report (Antigravity fills):**
```
files changed:
- src/app/robots.ts (created)
- AGENT_SYNC.md (updated T1 status, report, and log)

commands run + output:
- npm run typecheck -> exited 0 (`tsc --noEmit`)
- npm run build -> exited 0 (Compiled successfully in 18.3s; 17/17 static pages generated including `├ ○ /robots.txt  131 B  103 kB`)
- npm run start + curl.exe -s http://localhost:3000/robots.txt ->
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://frzeapp.in/sitemap.xml

notes / questions:
- Confirmed `public/robots.txt` does not exist and no `.env*` overrides `NEXT_PUBLIC_SITE_URL` (only `.env.example` exists).
- Stopped the `npm run start` server after verification; verified port 3000 is free.
```

---

## T2 — sitemap.ts  · Status: ✅ VERIFIED

**Claude review (2026-11-30):** File matches spec exactly; no other files touched. Independently re-ran typecheck (clean) and build (`○ /sitemap.xml`, revalidate 1h). Served it: `200 application/xml`, parses as a valid `<urlset>`, 16 URLs (13 static + 3 blog), 0 duplicates, all on `https://frzeapp.in`, no redirect aliases or `/api`, blog entries carry `lastmod`. Fetched every `<loc>` locally → all 16 return 200.
Note: locally there is no `STRAPI_API_TOKEN`, so the 3 blog URLs are the editorial fallback. On production the blog list may come from Strapi instead — the blog pages read from the same source, so the URLs stay consistent, but T6 now re-checks blog URLs live.

**Goal:** serve `/sitemap.xml` with every public, canonical page + every blog post.

**Create `src/app/sitemap.ts`:**

```ts
import type { MetadataRoute } from "next";
import { FRZE_CONFIG } from "@/lib/frze-data";
import { getBlogPosts } from "@/lib/frze-api";

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

const STATIC_ROUTES: Array<Omit<Entry, "url"> & { path: string }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/how-it-works", changeFrequency: "monthly", priority: 0.9 },
  { path: "/join-us", changeFrequency: "monthly", priority: 0.9 },
  { path: "/download", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/safety", changeFrequency: "monthly", priority: 0.7 },
  { path: "/help", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/community-guidelines", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/delete-account", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = FRZE_CONFIG.siteUrl.replace(/\/$/, "");

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, ...rest }) => ({
    url: path === "/" ? `${base}/` : `${base}${path}`,
    ...rest,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const { posts } = await getBlogPosts();
    blogEntries = posts.map((post) => {
      const date = new Date(post.publishedAt);
      return {
        url: `${base}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: Number.isNaN(date.getTime()) ? undefined : date,
        changeFrequency: "monthly",
        priority: 0.6,
      };
    });
  } catch {
    // Blog source unavailable — still return the static pages.
  }

  return [...staticEntries, ...blogEntries];
}
```

Rules:
- Do NOT list the redirect aliases (`/privacy-policy`, `/terms-of-service`, `/returns-refund-policy`, `/account-deletion`) or anything under `/api`.
- Do NOT create `public/sitemap.xml`.

**Acceptance:**
1. `npm run typecheck` and `npm run build` pass.
2. `curl -s http://localhost:3000/sitemap.xml` returns XML with 13 static `<loc>` entries starting `https://frzeapp.in` + one per blog post. Paste the `<loc>` lines in the Report.
3. Every `<loc>` path returns 200 locally (spot-check at least 5 with `curl -s -o /dev/null -w "%{http_code}"`).

**Report (Antigravity fills):**
```
files changed:
- src/app/sitemap.ts (created)
- AGENT_SYNC.md (updated T2 status, report, and log)

commands run + output:
1. `npm run typecheck` -> exited 0 (`tsc --noEmit`)
2. `npm run build` -> exited 0 (Compiled successfully in 8.0s; 18/18 static pages generated including `├ ○ /sitemap.xml  133 B  103 kB  1h  1y`)
3. `npm run start` + `curl.exe -s http://localhost:3000/sitemap.xml` -> 16 `<loc>` entries (13 static + 3 blog posts):
<loc>https://frzeapp.in/</loc>
<loc>https://frzeapp.in/how-it-works</loc>
<loc>https://frzeapp.in/join-us</loc>
<loc>https://frzeapp.in/download</loc>
<loc>https://frzeapp.in/contact</loc>
<loc>https://frzeapp.in/safety</loc>
<loc>https://frzeapp.in/help</loc>
<loc>https://frzeapp.in/blog</loc>
<loc>https://frzeapp.in/community-guidelines</loc>
<loc>https://frzeapp.in/privacy</loc>
<loc>https://frzeapp.in/terms</loc>
<loc>https://frzeapp.in/refund-policy</loc>
<loc>https://frzeapp.in/delete-account</loc>
<loc>https://frzeapp.in/blog/why-real-voice-conversations-beat-endless-texting</loc>
<loc>https://frzeapp.in/blog/how-frze-keeps-every-1-on-1-call-private-and-safe</loc>
<loc>https://frzeapp.in/blog/getting-started-as-a-verified-host-on-frze</loc>

4. HTTP status checks across all 16 `<loc>` paths via `curl.exe -s -o NUL -w "%{http_code}"`:
/ -> 200
/how-it-works -> 200
/join-us -> 200
/download -> 200
/contact -> 200
/safety -> 200
/help -> 200
/blog -> 200
/community-guidelines -> 200
/privacy -> 200
/terms -> 200
/refund-policy -> 200
/delete-account -> 200
/blog/why-real-voice-conversations-beat-endless-texting -> 200
/blog/how-frze-keeps-every-1-on-1-call-private-and-safe -> 200
/blog/getting-started-as-a-verified-host-on-frze -> 200

notes / questions:
- Confirmed `public/sitemap.xml` does not exist; redirect aliases and `/api` are excluded.
- Stopped the `npm run start` server after verification and verified port 3000 is free.
```

---

## T3 — Favicon + icons  · Status: ✅ VERIFIED

**Claude review (2026-11-30):** Exactly the 3 expected files; no `public/favicon.ico`, no `icons` field in layout, no helper script left behind. Re-inspected with Pillow: ICO holds 16/32/48, `icon.png` 192×192 RGBA, `apple-icon.png` 180×180 RGB. Re-ran typecheck + build; served: `/favicon.ico` 200 `image/x-icon` (byte-identical to the file), `/icon.png` and `/apple-icon.png` 200 `image/png`. All 3 `<link>` tags present on `/`, `/how-it-works` and a blog post. Rendered preview looks correct (no distortion).
Accepted as-is: Next.js labels the ICO link `sizes="16x16"` (it reads the first ICO entry) — harmless, Google uses the 192×192 PNG link. Design note for the User: at 16px the "frze" wordmark is barely legible; a simpler mark (e.g. just the heart "z") would make a crisper tab icon — optional, not blocking.

**Goal:** kill the `/favicon.ico` 404 and give Google a ≥48px square icon for search results.

Use Next.js file conventions (they auto-inject the `<link>` tags). Generate from `public/brand/app_icon.png` with Pillow (installed):

```bash
python -c "
from PIL import Image
src = Image.open('public/brand/app_icon.png').convert('RGBA')
src.save('src/app/favicon.ico', format='ICO', sizes=[(16,16),(32,32),(48,48)])
src.resize((192,192), Image.Resampling.LANCZOS).save('src/app/icon.png', optimize=True)
src.convert('RGB').resize((180,180), Image.Resampling.LANCZOS).save('src/app/apple-icon.png', optimize=True)
"
```

Results: `src/app/favicon.ico` (16/32/48), `src/app/icon.png` (192×192 — a multiple of 48, as Google recommends), `src/app/apple-icon.png` (180×180).

Rules:
- Do NOT also add `public/favicon.ico` (Next.js errors on the duplicate).
- Do NOT add an `icons` field to `metadata` in `layout.tsx` — the file convention handles it.
- Do not commit any helper script; the one-liner above is enough.

**Acceptance:**
1. `npm run build` passes.
2. `curl -s -o /dev/null -w "%{http_code} %{content_type}" http://localhost:3000/favicon.ico` → `200 image/x-icon`.
3. Homepage HTML contains `rel="icon"` for `/favicon.ico`, `rel="icon"` for `/icon.png?...` with `sizes="192x192"`, and `rel="apple-touch-icon"`. Paste those three `<link>` tags in the Report.

**Report (Antigravity fills):**
```
files changed:
- src/app/favicon.ico (created, 4731 bytes, ICO 16x16 / 32x32 / 48x48)
- src/app/icon.png (created, 14903 bytes, PNG 192x192)
- src/app/apple-icon.png (created, 12675 bytes, PNG 180x180)
- AGENT_SYNC.md (updated T3 status, report, and log)

commands run + output:
1. Python Pillow generation + verification:
src/app/favicon.ico ICO (48, 48) {(32, 32), (16, 16), (48, 48)}
src/app/icon.png PNG (192, 192) None
src/app/apple-icon.png PNG (180, 180) None

2. `npm run build` -> exited 0 (Compiled successfully in 8.8s; 21/21 static pages generated including `/icon.png` and `/apple-icon.png`)

3. `npm run start` + curl checks:
- `curl.exe -s -o NUL -w "%{http_code} %{content_type}" http://localhost:3000/favicon.ico` -> `200 image/x-icon`
- `icon.png` -> `200 image/png`, `apple-icon.png` -> `200 image/png`
- Homepage `<link>` tags:
<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16"/>
<link rel="icon" href="/icon.png?a2436e135cd36391" type="image/png" sizes="192x192"/>
<link rel="apple-touch-icon" href="/apple-icon.png?51e1eb4ccf80b78a" type="image/png" sizes="180x180"/>

notes / questions:
- Confirmed `public/favicon.ico` does not exist and `src/app/layout.tsx` has no `icons` metadata field.
- No helper script created; stopped `npm run start` server after verification and verified port 3000 is free.
```

---

## T4 — Homepage JSON-LD + site-name metadata  · Status: ✅ VERIFIED

**Claude review (2026-11-30):** Diff matches spec in both files; nothing else touched; no SearchAction, no `openGraph.url`, no layout canonical. Re-ran typecheck + build; served: `/` has exactly 1 JSON-LD block, parses, `@graph` = Organization + WebSite, `publisher` correctly references the Organization `@id`, no raw `<` in the payload. Logo URL `/brand/app_icon.png` → 200 `image/png`. JSON-LD absent on `/how-it-works`, `/contact`, blog post.
Extra check (risk of layout-level `openGraph`): inner pages still get their OWN `og:title`/`og:description` (e.g. "How FRZE Works | FRZE", "Contact Us | FRZE", blog post title) plus `og:site_name=FRZE` — no page inherits the homepage title. No server errors.

**Goal:** tell Google the site name is "FRZE" (alternate "FRZE App") and link the brand entity to the Play Store listing.

**A) In `src/app/page.tsx`** (homepage only — not layout), build this object inside `HomePage` (or at module level) and render it as the **first child** of the top-level element `HomePage` returns:

```tsx
const siteUrl = FRZE_CONFIG.siteUrl.replace(/\/$/, "");
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "FRZE",
      alternateName: "FRZE App",
      legalName: FRZE_CONFIG.legalEntity,
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/app_icon.png`,
        width: 1024,
        height: 1024,
      },
      email: FRZE_CONFIG.supportEmail,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: FRZE_CONFIG.supportEmail,
      },
      sameAs: [FRZE_CONFIG.playStoreUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "FRZE",
      alternateName: "FRZE App",
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

// in JSX:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
/>
```

- Do NOT add a `SearchAction` / sitelinks searchbox (Google retired it).
- `sameAs` gets the Instagram/LinkedIn/YouTube URLs later, once the User posts them in the Log (U2).

**B) In `src/app/layout.tsx`** `metadata`, add (keep everything already there):

```ts
applicationName: "FRZE",
openGraph: {
  siteName: "FRZE",
  type: "website",
  locale: "en_IN",
},
```

Do NOT put `url` inside `openGraph` and do NOT put `alternates.canonical` in the layout (every page would inherit it).

**Acceptance:**
1. `npm run typecheck` and `npm run build` pass.
2. `curl -s http://localhost:3000/ | grep -o '<script type="application/ld+json">[^<]*'` prints the JSON; it must parse (pipe through `node -e` / `python -m json.tool` and paste result).
3. Homepage HTML has `<meta property="og:site_name" content="FRZE"/>`.
4. JSON-LD appears ONLY on `/` (check `/how-it-works` has none).

**Report (Antigravity fills):**
```
files changed:
- src/app/page.tsx (added Organization + WebSite JSON-LD `<script type="application/ld+json">` as first child of `HomePage` root element)
- src/app/layout.tsx (added `applicationName: "FRZE"` and `openGraph: { siteName: "FRZE", type: "website", locale: "en_IN" }`)
- AGENT_SYNC.md (updated T4 status, report, and log)

commands run + output:
1. `npm run typecheck` -> exited 0 (`tsc --noEmit`)
2. `npm run build` -> exited 0 (Compiled successfully in 6.8s; 21/21 static pages generated)
3. `npm run start` + curl verification:
- JSON-LD on `/` parsed via `python -m json.tool`:
{
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": "https://frzeapp.in/#organization",
            "name": "FRZE",
            "alternateName": "FRZE App",
            "legalName": "FRZE Technologies",
            "url": "https://frzeapp.in/",
            "logo": {
                "@type": "ImageObject",
                "url": "https://frzeapp.in/brand/app_icon.png",
                "width": 1024,
                "height": 1024
            },
            "email": "support@frzeapp.in",
            "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer support",
                "email": "support@frzeapp.in"
            },
            "sameAs": [
                "https://play.google.com/store/apps/details?id=com.frze.app"
            ]
        },
        {
            "@type": "WebSite",
            "@id": "https://frzeapp.in/#website",
            "name": "FRZE",
            "alternateName": "FRZE App",
            "url": "https://frzeapp.in/",
            "publisher": {
                "@id": "https://frzeapp.in/#organization"
            }
        }
    ]
}
- Meta tags on `/`:
<meta name="application-name" content="FRZE"/>
<meta property="og:title" content="FRZE — Talk. Connect. Vibe. | 1-on-1 Audio &amp; Video Calls"/>
<meta property="og:description" content="Connect 1-on-1 with verified FRZE hosts via private audio calls, video calls, and chat. Transparent wallet coins, 18+ verified community, and 24-hour moderation safety."/>
<meta property="og:site_name" content="FRZE"/>
<meta property="og:locale" content="en_IN"/>
<meta property="og:type" content="website"/>
- JSON-LD occurrences on `/how-it-works`: `count=0`

notes / questions:
- Did not add SearchAction, `openGraph.url`, or `alternates.canonical` in `layout.tsx`.
- Stopped `npm run start` server after verification and verified port 3000 is free.
```

---

## T5 — Per-page canonical URLs  · Status: ✅ DONE by Claude (local, not yet deployed)

**Claude (2026-11-30):** Implemented directly. 12 static pages got `alternates: { canonical: "/<path>" }`; homepage got a canonical-only `metadata` export (no openGraph); blog post `generateMetadata` uses `/blog/${encodeURIComponent(post.slug)}` (same encoding as sitemap, omitted when the post doesn't exist). Layout untouched. Verified: typecheck + build clean; served locally, all 16 sitemap URLs have exactly 1 canonical equal to their own `<loc>`; `og:site_name` still on every page; homepage still exactly 1 JSON-LD `<script>`; unknown blog slug (404) has no canonical.

**Goal:** every indexable page declares its own canonical URL (`metadataBase` already = `https://frzeapp.in`, so relative paths are fine).

Add `alternates: { canonical: "<path>" }` to the `metadata` export **of each page file** (not the layout):

| File | canonical |
|---|---|
| `src/app/page.tsx` (has no `metadata` export yet — add `export const metadata: Metadata = { alternates: { canonical: "/" } };` and import `Metadata` type) | `/` |
| `src/app/how-it-works/page.tsx` | `/how-it-works` |
| `src/app/join-us/page.tsx` | `/join-us` |
| `src/app/download/page.tsx` | `/download` |
| `src/app/contact/page.tsx` | `/contact` |
| `src/app/safety/page.tsx` | `/safety` |
| `src/app/help/page.tsx` | `/help` |
| `src/app/blog/page.tsx` | `/blog` |
| `src/app/community-guidelines/page.tsx` | `/community-guidelines` |
| `src/app/privacy/page.tsx` | `/privacy` |
| `src/app/terms/page.tsx` | `/terms` |
| `src/app/refund-policy/page.tsx` | `/refund-policy` |
| `src/app/delete-account/page.tsx` | `/delete-account` |
| `src/app/blog/[slug]/page.tsx` → inside `generateMetadata` return | `` `/blog/${slug}` `` |

⚠️ **Never** set `alternates.canonical` in `src/app/layout.tsx` — it would make every page canonical to one URL and de-index the site.

**Acceptance:**
1. `npm run typecheck` and `npm run build` pass.
2. For each of the 13 static paths + one blog post, `curl -s http://localhost:3000<path> | grep -o '<link rel="canonical"[^>]*>'` shows `https://frzeapp.in<path>` (exactly one per page). Paste the output. For `/`, either `https://frzeapp.in` or `https://frzeapp.in/` is fine (Google treats them as the same URL) — do not fight Next.js over the trailing slash.
3. Re-check T4 did not regress: `/` still has exactly 1 JSON-LD block and `og:site_name` is still on every page. (Adding a `metadata` export to `src/app/page.tsx` must NOT add `openGraph` there — that would replace the layout's `openGraph` and drop `og:site_name` on the homepage.)

**Report (Antigravity fills):**
```
files changed:
commands run + output:
notes / questions:
```

---

## T6 — Final check → commit → deploy → live check  · Status: TODO

Precondition: T1–T5 are `VERIFIED` by Claude **and** the User wrote `APPROVED TO DEPLOY` in the Log.

1. `npm run typecheck` && `npm run build` — both clean.
2. Stage ONLY the code files (do not stage `AGENT_SYNC.md`):
   `src/app/robots.ts src/app/sitemap.ts src/app/favicon.ico src/app/icon.png src/app/apple-icon.png src/app/layout.tsx` + the page files changed in T4/T5.
3. Commit message: `Add robots, sitemap, favicon/icons, JSON-LD and canonical URLs for search indexing`
4. `git push origin main` → GitHub Actions "Deploy FRZE Website to MilesWeb Production" runs. Wait for it to finish (`gh run watch` if `gh` is available, else ask the User to check the Actions tab).
5. Live checks — paste output:
   ```
   curl -s https://frzeapp.in/robots.txt
   curl -s https://frzeapp.in/sitemap.xml | head -40
   curl -s -o /dev/null -w "%{http_code} %{content_type}\n" https://frzeapp.in/favicon.ico
   curl -s https://frzeapp.in/ | grep -o '<script type="application/ld+json">[^<]*' | head -c 400
   curl -s https://frzeapp.in/how-it-works | grep -o '<link rel="canonical"[^>]*>'
   ```
   Then fetch EVERY `<loc>` from the live sitemap and confirm each returns 200 (production blog posts may come from Strapi, so the blog URLs can differ from local). List any non-200 in the Report.
6. Tell the User: "Live — start U1".

**Report (Antigravity fills):**
```
commit hash:
deploy run result:
live check output:
```

---

## User tasks (manual — Claude/Antigravity cannot do these)

### U1 — Google Search Console (do AFTER T6 is live)
1. Open https://search.google.com/search-console → **Add property** → choose **Domain** → enter `frzeapp.in`.
2. Copy the `google-site-verification=...` TXT record → add it as a **TXT record on `frzeapp.in`** at your DNS provider (wherever the domain's DNS is managed) → back in GSC click **Verify** (DNS can take a few minutes to a few hours).
3. Left menu **Sitemaps** → enter `sitemap.xml` → **Submit**. Status should become "Success".
4. Top bar **URL inspection** → paste each URL → **Request indexing** (one at a time):
   - `https://frzeapp.in/`
   - `https://frzeapp.in/how-it-works`
   - `https://frzeapp.in/join-us`
   - `https://frzeapp.in/download`
   - `https://frzeapp.in/contact`
5. (Optional, 2 min) https://www.bing.com/webmasters → **Import from Google Search Console** — covers Bing too.
6. Write `U1 done` in the Log.

### U2 — External signals (can start now)
1. **Play Console** → FRZE app → Grow users → Store presence → **Store settings** → Store listing contact details → **Website** = `https://frzeapp.in` → Save.
2. Put `https://frzeapp.in` in the bio/link field of Instagram, LinkedIn (company page), YouTube (channel → About → Links).
3. Any blog/PR/press mention → link to `https://frzeapp.in`.
4. **Paste the exact profile URLs in the Log** (e.g. `https://www.instagram.com/<handle>/`). Claude will then add a small task for Antigravity to put them in the JSON-LD `sameAs`.

### U3 — (Optional) www redirect
`www.frzeapp.in` currently doesn't resolve. If you want it to work: add a DNS `CNAME www → frzeapp.in` (or an A record to the same server IP) and have the server 301-redirect `www.frzeapp.in` → `https://frzeapp.in`. Tell Claude if you want a server-config task written for this.

### What to expect
Once indexed, a unique brand name like "frze" usually ranks the homepage first within days to a couple of weeks. **Sitelinks are chosen by Google automatically** — the steps above make them more likely, but no one can force them.

---

## Log (append-only, newest at bottom)

Format: `YYYY-MM-DD HH:MM · [Claude|Antigravity|User] · message`

- 2026-11-30 · [Claude] · Diagnosed live site (robots/sitemap/favicon 404, no JSON-LD, no canonicals). Wrote T1–T6 + U1–U3. T1 is ACTIVE.
- 2026-11-30 14:06 · [Antigravity] · Completed T1 (src/app/robots.ts); typecheck, build, and /robots.txt curl verified; server stopped. Ready for Claude review: T1
- 2026-11-30 · [Claude] · T1 VERIFIED (independent typecheck + build + curl all pass). T2 is now ACTIVE. Note: robots.txt already points to /sitemap.xml, which T2 creates — nothing is deployed until T6, so no broken link goes live.
- 2026-11-30 15:06 · [Antigravity] · Completed T2 (src/app/sitemap.ts); typecheck, build, /sitemap.xml (16 `<loc>` entries), and 200 status checks verified; server stopped. Ready for Claude review: T2
- 2026-11-30 · [Claude] · T2 VERIFIED (independent build + XML parse + all 16 URLs 200). Added a live blog-URL check to T6. T3 is now ACTIVE.
- 2026-11-30 15:30 · [Antigravity] · Completed T3 (src/app/favicon.ico, icon.png, apple-icon.png); build, 200 image/x-icon, and 3 `<link>` tags verified; server stopped. Ready for Claude review: T3
- 2026-11-30 · [Claude] · T3 VERIFIED (independent build, routes 200 with correct types, link tags on all page types, visual check OK). T4 is now ACTIVE — use a Pro-tier model (edits page.tsx + layout.tsx).
- 2026-11-30 15:36 · [Antigravity] · Completed T4 (src/app/page.tsx JSON-LD + src/app/layout.tsx site-name metadata); typecheck, build, JSON-LD parse, og:site_name, and /how-it-works check verified; server stopped. Ready for Claude review: T4
- 2026-11-30 · [Claude] · T4 VERIFIED (JSON-LD valid + homepage-only, logo 200, per-page og:title intact). Added 2 clarifications to T5 acceptance (trailing slash on `/`; don't add openGraph in page metadata). T5 is now ACTIVE — Pro-tier model (touches 14 files).
- 2026-11-30 · [User] · Antigravity paused; Claude to implement directly from now on.
- 2026-11-30 · [Claude] · Found T1–T4 already pushed (commit `23827ff`) and confirmed live: robots.txt, sitemap.xml, favicon/icons 200; homepage JSON-LD + og:site_name present. Implemented + verified T5 locally (14 files). Awaiting User OK to commit/push (= production deploy).
