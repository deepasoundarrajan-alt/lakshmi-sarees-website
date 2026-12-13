# 02 — Performance Standard

> Version 1.0 · Verified against Next.js 16.x, web.dev and Lighthouse documentation — 2026-09-23.

## 1. Targets

Field data (real users, 75th percentile, mobile and desktop separately):

| Metric | Good |
|---|---|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| FCP | ≤ 1.8 s |
| TTFB | ≤ 0.8 s |

Lab targets are in `00-MASTER.md` §9. Field data outranks lab scores.

## 2. Measurement

### 2.1 Real-user monitoring (required)

Every production site MUST collect LCP, INP, CLS, FCP and TTFB from real users. New and low-traffic sites have no Chrome UX Report data, and Lighthouse cannot measure INP.

Use one of: the hosting platform's speed-insights product, `useReportWebVitals` (from `next/web-vitals`) in a small Client Component sending to analytics, or the `web-vitals` library. Collection that sends data to a third party follows the consent rules in `06-BUILD-STANDARDS.md` §10.

### 2.2 Lab protocol

- Test the **production build on the production or preview URL**. Never `next dev`.
- Use PageSpeed Insights or Lighthouse CLI in a clean browser profile (no extensions).
- Run 5 times per template per form factor; record the **median**.
- Test every template type (home, listing, detail, article, contact, etc.), not only the homepage.
- Record results in the verification report and compare with the previous release.

## 3. Principle

Every image, font, script, stylesheet, dependency, animation, embed, request and Client Component has a cost. Add or prioritise a resource only with a measured or functional reason.

## 4. LCP

### 4.1 Identify the LCP element (required per template)

For each template, record the LCP element at a mobile viewport (~412 px wide) and a desktop viewport (~1350 px wide), using Lighthouse ("Largest Contentful Paint element") or the DevTools Performance panel. Write it in a code comment on the component and in the verification report.

### 4.2 LCP rules

The LCP element MUST:

- Be present in the server HTML (`03-RENDERING.md` §1).
- Be discoverable in the initial HTML: a real `<img>` (via `next/image`) or text — **not** a CSS `background-image`.
- Render without waiting for client JavaScript.

The LCP element MUST NOT:

- Start at `opacity: 0`, be hidden, or animate in on page load.
- Sit inside a client-rendered carousel or slider.
- Sit inside a Suspense boundary's streamed content or a `loading.tsx` fallback.
- Sit inside a lazily loaded (`next/dynamic`) component.
- Be lazy-loaded.

If LCP is text, keep the font rules in §7 and do not give any image elevated priority.

## 5. Resource priority

Priority hints are budgeted. Every elevated resource needs a reason recorded in the verification report.

### 5.1 Images

Choose the loading strategy from resource discovery and measurement — never by applying every priority technique.

1. **Only an image confirmed (§4.1) or strongly expected to be the LCP may receive elevated priority.** At most one image per route. Logos, icons and other above-the-fold images are not elevated simply because they appear early on the page.
2. **Default for that image:** `fetchPriority="high"` together with `loading="eager"`. (`next/image` lazy-loads by default; a lazy image with high priority still waits and harms LCP.)
3. **`preload`** (Next.js 16) only when early discovery in `<head>` gives a **measured** benefit over step 2 **and** the same image is the LCP at every viewport. When using `preload`, do not also set `loading` or `fetchPriority`, as the current Next.js Image documentation advises. Never preload art-directed images (every variant would download).
4. The `priority` prop is deprecated. Do not use it.
5. All other images use default loading. Change this only when measurement shows a visible problem.
6. Verify in the rendered HTML: the LCP image never has `loading="lazy"`, and no other image has `fetchpriority="high"`.

### 5.2 Preconnect and DNS prefetch

- `preconnect` only to cross-origin hosts required early in the critical loading path (e.g. an image CDN on another origin). Keep the number very small: the default budget is ≤ 2 (§16); exceed it only when measurement shows additional early connections materially improve performance.
- Never preconnect to your own origin, to Google Fonts when using `next/font` (fonts are self-hosted), or to analytics/tag hosts.
- `dns-prefetch` only for cross-origin hosts used later in the session. Never for the same origin.

### 5.3 Preload

- Do not hand-write `<link rel="preload">` for fonts, CSS or scripts. `next/font` and Next.js handle these.
- Hand-written preloads require a measured improvement.

### 5.4 Prefetch

- `next/link` prefetches visible links in production. Keep the default for primary navigation.
- Set `prefetch={false}` on long lists of links (e.g. footers with dozens of links, tag clouds, sitemap pages) to avoid excess background requests.

## 6. Images

Classify every image: (1) LCP candidate, (2) above-the-fold supporting, (3) below the fold, (4) decorative, (5) icon/UI.

MUST:

- Use `next/image` for raster images.
- Provide `width` and `height`, or `fill` inside a container with a fixed aspect ratio.
- Provide an accurate `sizes` attribute on every `fill` or responsive image. Without `sizes`, the browser assumes the image is full-viewport width and downloads oversized files.
- Keep Next.js's default output format behaviour (WebP) unless the project has a measured reason to change it. AVIF MAY be added (`images.formats: ['image/avif', 'image/webp']`) when its smaller transfer size justifies slower encoding and higher cache/storage cost. When multiple formats are configured, verify that any CDN or proxy in front of the site varies its cache on the `Accept` header.
- Use the default quality (75) unless a design requirement is documented. Any other quality value must be added to `images.qualities`.
- Restrict remote sources with `images.remotePatterns` (exact hostnames and path prefixes). Never set `unoptimized: true` globally.
- Source images: no larger than 2× the largest displayed size; compress before committing.

Other rules:

- Below-the-fold images keep the default lazy loading.
- SVG icons and simple illustrations: inline SVG or a plain `<img src="….svg">`. Do not route SVGs through `next/image` (blocked unless `dangerouslyAllowSVG`).
- Art direction (different crop on mobile): use `getImageProps()` with `<picture>`. Never download a desktop image and hide it with CSS on mobile.
- Placeholders: `placeholder="blur"` is fine for statically imported images. Do not use it on the LCP image if it delays the final paint.
- Decorative/alt rules: `05-ACCESSIBILITY.md` §3.

## 7. Fonts

- Use `next/font` (`next/font/google` or `next/font/local`). Fonts are self-hosted at build time. Never load a Google Fonts stylesheet.
- Declare fonts once, in the root layout, and expose them as CSS variables used by Tailwind (`@theme`).
- Maximum 2 families. Prefer variable fonts. Load only the weights, styles and subsets used by `DESIGN.md`.
- Keep `display: 'swap'` and the automatic fallback metric adjustment (defaults).
- Set `preload: false` on fonts not used above the fold.
- No icon fonts. Use SVG icons.
- Font CLS: verify no visible layout shift when the font swaps (§12).

## 8. JavaScript

- Server Components by default (`03-RENDERING.md` §2).
- Client Components only at interactive leaves. Pass server-rendered content as `children` instead of making parents client.
- Import only what you use. Named imports from icon and utility libraries (Next.js optimises common packages; verify with the bundle analyser).
- No large libraries for trivial work: no moment.js, no full lodash, no jQuery, no animation library for a fade, no UI kit for one component.
- Load heavy, below-the-fold or on-demand interactive modules (maps, charts, editors, video players) with `next/dynamic` — never for above-the-fold content.
- Record first-load JS per route from `next build` in the verification report. Reject unexplained increases (§16).
- Import `server-only` in modules that contain secrets or database access so they can never reach the client bundle.

## 9. CSS

- Tailwind CSS 4 with tokens from `DESIGN.md` in `@theme`.
- No third-party CSS frameworks or large component-library stylesheets alongside Tailwind.
- Animate only `transform` and `opacity`.
- Avoid large, unused global CSS. Keep `globals.css` to tokens, base styles and genuinely global rules.

## 10. Third-party scripts

Every third-party script needs a business reason recorded in `PROJECT.md` §9.

- Load order: consent first (legal rules in `06-BUILD-STANDARDS.md` §10), then tags.
- Google tags: use `@next/third-parties/google` (`GoogleTagManager`, `GoogleAnalytics`) or `next/script`.
- `next/script` strategies: `afterInteractive` (default) for tags needed soon; `lazyOnload` for chat widgets, heatmaps, social widgets and anything non-essential. `beforeInteractive` only for scripts that must run before hydration (e.g. consent defaults), placed in the root layout.
- Do not use `strategy="worker"` (experimental, not supported in the App Router).
- One tag manager, one analytics library. No duplicate tracking.
- Do not remove business-required tracking to raise a score; optimise its loading.

## 11. Embeds, video and maps

- YouTube: use a facade (`YouTubeEmbed` from `@next/third-parties/google` or a lightweight click-to-load component). Never load the full player on page load.
- Maps: a static image or placeholder with a link or "load map" button, or `GoogleMapsEmbed` with lazy loading below the fold.
- Every embed has fixed dimensions or aspect ratio.
- No autoplaying video with sound. Autoplaying muted background video only if `DESIGN.md` requires it, with a poster image, `preload="none"` or `"metadata"`, and a pause control (`05-ACCESSIBILITY.md` §11).

## 12. CLS

- Reserve space for images, embeds, ads, cookie banners and any late-loading component.
- Cookie/consent banners overlay the page (fixed position); they MUST NOT push content down.
- Never insert content above existing content after load (except in response to user input).
- Skeletons MUST match the final layout dimensions.
- Verify at 360, 412, 768, 1024 and 1350 px widths.

## 13. INP and main thread (TBT is the lab proxy)

- Keep event handlers short. Move non-urgent work out of the handler (`startTransition`, `requestIdleCallback`, or `await` a yield before heavy work).
- No long synchronous work on mount.
- Avoid unnecessary re-renders: keep state local, avoid context that re-renders large trees.
- Keep DOM size and depth reasonable. Investigate large DOMs when Lighthouse or DevTools identifies them as contributing to style/layout work, memory use or interaction latency. Do not render large hidden trees (e.g. separate full menus for every breakpoint).
- Virtualise large interactive lists when measurement shows that rendering the full list materially harms responsiveness.

## 14. TTFB, caching and delivery

- Content pages are static or cached (`03-RENDERING.md` §4). Accidental dynamic rendering is a performance bug.
- `proxy.ts` only when needed, with a narrow `matcher`. Never run it on `_next/static`, `_next/image` or static files.
- Parallelise independent server requests (`Promise.all`); avoid waterfalls.
- Framework assets under `/_next/static` are content-hashed and cached as immutable automatically. Files in `/public` are **not** hashed: give them versioned file names if they need long caching.
- Never cache personalised or private responses publicly.
- Back/forward cache: no `unload` event listeners; no `Cache-Control: no-store` on public HTML without a reason.
- Compression (Brotli/gzip) is provided by the hosting platform or CDN. On self-hosted Node, keep `compress: true` unless a reverse proxy compresses.
- Do not ship production browser source maps publicly unless `PROJECT.md` requires them.

## 15. Animations

Animation rules (order of preference, shell + animation pattern, loading heavy libraries, hidden-content rules, reduced motion) are owned by `03-RENDERING.md` §11. Performance additions:

- Animation code is never part of the critical path: no animation library in the first-load JS of a route unless it animates something visible on load that CSS cannot handle.
- No entrance animations on the LCP element or above-the-fold headings.

## 16. Budgets

Default guardrails per template (override only in `PROJECT.md` §13 with a reason):

| Budget | Default |
|---|---|
| Elevated-priority images | ≤ 1 |
| LCP image transfer size at mobile width | ≤ 150 KB |
| Font families / total font transfer | ≤ 2 / ≤ 100 KB |
| Third-party JS before user interaction or consent | 0 KB where consent is required |
| Cross-origin preconnects | ≤ 2 (exceed only with measured benefit) |
| First-load JS increase between releases | ≤ 10 % without written justification |
| Total transfer, content page, mobile | ≤ 1 MB |

## 17. QA (release gate)

1. `next build`: record first-load JS per route; compare with the previous release.
2. Review every `"use client"` file: is the client genuinely required?
3. Confirm the LCP element per template (§4.1) and its loading attributes.
4. Confirm elevated-priority images per route (≤ 1), and that the LCP image never renders with `loading="lazy"` (§5.1).
5. Confirm fonts: families, weights, no external font stylesheet, no unnecessary preconnects.
6. Confirm third-party scripts: strategy, consent gating, facades for embeds.
7. Run the lab protocol (§2.2) on every template; meet `00-MASTER.md` §9.
8. Check Lighthouse diagnostics: LCP breakdown, render-blocking requests, unused JS, image delivery, layout shifts, bfcache.
9. Confirm RUM is installed and receiving data in production.
10. After launch, review field data at 28 days and fix any metric not "good".
