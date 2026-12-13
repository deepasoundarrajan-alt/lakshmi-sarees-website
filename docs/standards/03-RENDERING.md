# 03 — Rendering Standard (Next.js App Router)

> Version 1.0 · Verified against Next.js 16.x documentation — 2026-09-23.

## Quick rules (read first)

1. Every page has two layers: a **server-rendered shell** (all content) and an optional **client experience layer** (interaction, animation). The shell never depends on the experience layer.
2. **The one-sentence test:** if JavaScript never runs, the page must still look correct and contain every word, link, image and piece of metadata a search engine needs.
3. Server Components by default. `"use client"` only on the smallest interactive leaf (§2).
4. Static rendering by default. Dynamic rendering only with a documented reason (§4–§5).
5. Resolve whether a resource exists and call `notFound()` before anything streams (§7).
6. Never place the `<h1>`, primary copy or LCP element inside Suspense, `ssr: false`, or an animation that starts hidden (§8, §11).
7. `next/dynamic` with `ssr: false` is only allowed inside a Client Component (§11.3).
8. Prove it: build route table, `curl`, JavaScript-disabled check (§13).

## 1. Principle: server HTML first

The HTML sent by the server MUST contain everything a crawler needs **without executing JavaScript**:

- `<title>`, meta description, canonical, robots, Open Graph.
- The `<h1>` and all primary page copy.
- Important entity/service/product information and prices shown on the page.
- Navigation, breadcrumbs, pagination and in-content links as real `<a href>`.
- Image elements for important images, with alt text.
- JSON-LD.

The page MUST also be **visually correct** without JavaScript: content visible (not stuck at `opacity: 0`), layout complete, images shown. JavaScript only adds interactivity and motion.

Google renders JavaScript, but social-preview bots and most AI crawlers do not, so nothing above may depend on the client.

"Server HTML" includes both **static pre-rendering** (HTML generated at build time or on revalidation) and **dynamic rendering** (HTML generated per request). Both are fully readable by crawlers. Static is faster, so it is the default. Do not force per-request rendering to label a site "SSR".

## 2. Server and Client Components

### 2.1 Decision checklist

A component stays a **Server Component** unless it needs at least one of:

| Needs | Examples |
|---|---|
| State or lifecycle hooks | `useState`, `useReducer`, `useEffect`, `useLayoutEffect` |
| DOM refs for measurement or control | `useRef` attached to an element |
| Event handlers | `onClick`, `onChange`, `onSubmit`, `onMouseEnter` |
| Browser APIs | `window`, `document`, `localStorage`, `navigator`, `IntersectionObserver` |
| Client-only libraries | animation, charting, maps, editors |
| Reading React Context | `useContext`, most provider-based libraries |

A component that only renders JSX from props or server data stays a Server Component, however complex its markup.

### 2.2 Rules

MUST:

- Put `"use client"` on the smallest interactive leaf (e.g. `MobileMenuToggle`, not `Header`; `AddToCartButton`, not `ProductPage`).
- Remember that every module imported by a `"use client"` file becomes client code. Keep client files small and import only what they need.
- Pass server-rendered content into Client Components as `children` or props, so it stays in server HTML:

```tsx
// Accordion.tsx — 'use client': handles open/close only
// page.tsx — server: <Accordion title="…">{serverRenderedContent}</Accordion>
```

- Put context providers in one small client file (e.g. `app/providers.tsx`) that wraps `{children}`. The pages inside remain Server Components.
- Pass only serialisable props (no functions, class instances, or `Date` objects without conversion) across the boundary.
- Import `server-only` in modules with secrets or database access.

MUST NOT:

- Put `"use client"` on `page.tsx`, `layout.tsx`, or a large section because one widget is interactive.
- Fetch primary page content in the browser (`useEffect` + `fetch`).
- Render primary content only after hydration or only on the client.

### 2.3 Content inside interactive widgets

Tabs, accordions, carousels and "read more" blocks MUST render all their content in the server HTML and only toggle visibility on the client.

- Prefer native elements that work without JavaScript: `<details>`/`<summary>` for FAQs and accordions, `<dialog>` for modals, anchor links for in-page navigation.
- When JavaScript toggles visibility, hide panels with CSS or the `hidden` attribute. Never remove them from the DOM with conditional rendering when the content matters for SEO.

## 3. Caching model

The model is chosen in `PROJECT.md` §3. Use only the APIs of the chosen model.

### 3.1 Classic (default)

- Pages without request-time APIs are statically pre-rendered automatically.
- `fetch` is **not** cached by default. Cache explicitly: `fetch(url, { next: { revalidate: 3600, tags: ['posts'] } })`. For non-`fetch` data sources (SDKs, databases) on statically rendered routes, the route's `revalidate` value controls freshness; use React `cache()` only for per-request deduplication.
- Time-based revalidation: `export const revalidate = <seconds>` on the route.
- On-demand revalidation: `revalidatePath()` / `revalidateTag(tag, profile)` from a secured route handler called by the CMS webhook.
- Dynamic params: `generateStaticParams()`; `export const dynamicParams = false` for closed sets.

### 3.2 Cache Components (only if selected)

- `cacheComponents: true` in `next.config.ts`.
- Mark cacheable functions/components with `"use cache"`, set lifetime with `cacheLife()`, tag with `cacheTag()`.
- Request-time data sits inside `<Suspense>` boundaries.
- Route segment config `dynamic`, `revalidate` and `fetchCache` are not used in this model.
- Primary content and the LCP element MUST be in the cached/static shell, never inside a Suspense boundary (§8).

## 4. Rendering decision table

| Content | Strategy |
|---|---|
| Marketing pages, services, about, contact, legal | Static |
| Blog/articles, documentation, product/course pages from CMS | Static + on-demand revalidation (webhook); time-based revalidation as a fallback |
| Large catalogues (thousands of pages) | `generateStaticParams` for the most important pages; remaining pages generated on first request and cached |
| Prices/stock that change hourly | Revalidated (e.g. 300–3600 s) or on-demand |
| Personalised, authenticated or per-user pages | Dynamic, `noindex`, never publicly cached |
| Search results | Dynamic, `noindex` |

Every route's intended strategy is stated in the verification report and confirmed by the build route table (§13).

## 5. Accidental dynamic rendering (tripwires)

These make a route dynamic. They MUST NOT appear in static content routes:

- `cookies()`, `headers()`, `draftMode()` outside draft/preview handling.
- Reading `searchParams` in a page or layout (e.g. for UTM parameters). Tracking parameters are handled client-side by analytics.
- `connection()`, uncached `fetch` with `cache: 'no-store'`, or `export const dynamic = 'force-dynamic'` without a documented reason.
- A nonce-based CSP (`06-BUILD-STANDARDS.md` §9) — only when `PROJECT.md` requires it.

## 6. Data fetching

- Fetch on the server with `async`/`await`, in the component that needs the data or in the page with results passed down.
- Parallelise independent requests with `Promise.all`. No sequential awaits for unrelated data.
- Deduplicate: the same fetch used by `generateMetadata` and the page is wrapped in React `cache()`.
- Type and validate external data at the boundary (`06-BUILD-STANDARDS.md` §4).
- Handle empty and error states explicitly. An empty required resource is a 404 (§7), not an empty page.
- Secrets stay on the server. Never prefix secrets with `NEXT_PUBLIC_`.

## 7. Dynamic routes and status codes

- Once HTML streaming starts, the status code cannot change. If `notFound()` runs after streaming starts, Next.js returns **200** with a `noindex` meta tag instead of a 404.
- Therefore, for every dynamic route (`[slug]`), resolve the resource and call `notFound()` **at the top of the page, before any Suspense boundary renders**.
- Do not add `loading.tsx` to a segment whose existence depends on data (e.g. `app/blog/[slug]/`), unless the 200 + `noindex` behaviour is documented as an accepted exception.
- Closed sets (all slugs known at build): `generateStaticParams` + `dynamicParams = false` → unknown slugs return 404 automatically.
- `app/not-found.tsx` provides the 404 UI with helpful links. It never returns 200 for a non-streamed missing page.
- Removed content: 404 or 410. Moved content: permanent redirect (`01-SEO-TECHNICAL.md` §9).
- Dynamic routes MUST NOT generate unlimited URL combinations (e.g. arbitrary filter paths).

## 8. Streaming and Suspense

Use Suspense only to defer genuinely slow, **secondary** content (related items, reviews, recommendations, personalised widgets).

MUST NOT be inside a Suspense boundary or `loading.tsx` fallback:

- The `<h1>` and primary copy.
- The LCP element.
- Breadcrumbs and primary navigation.
- JSON-LD for the page's main entity.
- The data that decides whether the page exists (§7).

Simple content pages do not need Suspense at all.

## 9. Hydration

- Server and client output MUST match on first render. Never use in render: `Math.random()`, `Date.now()`, `new Date()` formatted with the visitor's locale or timezone, `window`/`document` checks, or per-user values.
- Generate IDs with React `useId()`, not random values.
- Format dates on the server with an explicit locale and timezone, or render them in a small Client Component after mount.
- Values computed on a statically rendered page are frozen until the next build or revalidation (e.g. a copyright year from `new Date()`). Use a revalidation period or rebuild schedule that keeps them correct.
- `suppressHydrationWarning` only for unavoidable single-element differences (e.g. a timestamp), never to hide real bugs.
- Theme switching (light/dark): apply the stored theme with a small inline script before paint, not after hydration.
- No console hydration errors in production.

## 10. Navigation

- All navigation uses `next/link` (a real `<a href>`), including buttons that navigate.
- `router.push` only after an action (e.g. form submitted), never as the only path to an indexable page.
- Navigation links render on the server and work without JavaScript. Client code may enhance the menu (open/close, scroll styling) but never supplies the links.
- Prefetch rules: `02-PERFORMANCE.md` §5.4.
- Client navigation must move focus and announce the new page (`05-ACCESSIBILITY.md` §13).

## 11. Animation and interactivity layer

### 11.1 Order of preference

1. **CSS** transitions and keyframes (no JavaScript).
2. **CSS scroll-driven animations** inside `@supports (animation-timeline: view())`, with the static state as the fallback.
3. **Small client script** using `IntersectionObserver` (e.g. reveal on scroll, sticky header styling).
4. **Animation library** (Motion/`framer-motion`, GSAP, Lottie, three.js) only when `DESIGN.md` requires motion that CSS cannot achieve, and only where it is used.

Never use a scroll event listener to toggle classes when an `IntersectionObserver` or CSS can do it. If a scroll listener is unavoidable, mark it `{ passive: true }`.

### 11.2 Shell + animation file pattern

Any section with non-CSS animation is split:

```
sections/
  Hero.tsx                 ← Server Component: all text, links, images (the shell)
  HeroAnimation.tsx        ← 'use client': motion only (decorative layer)
  HeroAnimationLoader.tsx  ← 'use client': lazy-loads HeroAnimation (only if heavy, §11.3)
```

- `Hero.tsx` renders every word, link and image. It works if the animation files never load.
- `HeroAnimation.tsx` adds motion to decorative elements, or wraps server content passed in as `children`.
- The animation layer never fetches or owns content.

### 11.3 Loading heavy animation code

`next/dynamic` with `ssr: false` is **not allowed in Server Components** (the build fails). Put it in a small Client Component loader:

```tsx
// HeroAnimationLoader.tsx
'use client';
import dynamic from 'next/dynamic';

const HeroAnimation = dynamic(() => import('./HeroAnimation'), {
  ssr: false,
  loading: () => <div className="hero-animation-placeholder" aria-hidden="true" />,
});

export default function HeroAnimationLoader() {
  return <HeroAnimation />;
}
```

- Use `ssr: false` only for **decorative** layers (canvas, 3D, particles, Lottie). Never for indexable content (§1).
- The `loading` fallback MUST reserve the exact final dimensions (zero layout shift) and look acceptable as the permanent state.
- Heavy layers (three.js, Lottie, large GSAP timelines) load when visible or after user interaction, never as the LCP element.
- Lightweight libraries used for content animation (e.g. Motion wrapping server `children`) do not need `ssr: false`; they must still follow §11.4.

### 11.4 Content must never start hidden

Animation libraries render their `initial` styles into the server HTML. `initial={{ opacity: 0 }}` on content means the content is invisible until JavaScript runs, which delays LCP and fails the one-sentence test.

- Content above the fold (headings, copy, LCP image, primary buttons) has **no entrance animation**.
- Below-the-fold reveal animations MUST be JavaScript-gated, so content stays visible without JavaScript:
  - Add a class to `<html>` with a tiny inline script in the root layout (e.g. `document.documentElement.classList.add('js')`).
  - CSS hides elements only under that class: `.js .reveal { opacity: 0; transform: translateY(16px); }`.
  - An `IntersectionObserver` adds `.is-visible` when the element enters the viewport.
- Library equivalent: render content visible on the server (`initial={false}`), and animate only after mount.
- Animate only `transform` and `opacity` (`02-PERFORMANCE.md` §9).

### 11.5 Reduced motion

- Every animation respects `prefers-reduced-motion: reduce` (`05-ACCESSIBILITY.md` §11): CSS inside `@media (prefers-reduced-motion: no-preference)`; Motion via `<MotionConfig reducedMotion="user">`; other libraries check `matchMedia('(prefers-reduced-motion: reduce)')` and skip animation.
- Auto-playing motion longer than 5 seconds has a pause control.

## 12. Anti-patterns (quick reference)

| Do not | Do instead |
|---|---|
| `"use client"` on `page.tsx` / `layout.tsx` | Client leaf components (§2.2) |
| Fetch page content in `useEffect` | Fetch in Server Components (§6) |
| `dynamic(..., { ssr: false })` in a Server Component | Client loader file (§11.3) |
| `ssr: false` around headings, copy, links, JSON-LD | Keep them in the server shell (§1) |
| `initial={{ opacity: 0 }}` on above-the-fold content | No entrance animation above the fold (§11.4) |
| Conditional rendering of tab/accordion content | Render all, toggle visibility (§2.3) |
| `Math.random()` / `Date.now()` in render | `useId()`, server-formatted dates (§9) |
| `loading.tsx` on `[slug]` routes | `notFound()` before streaming (§7) |
| Reading `searchParams` for UTM tracking | Client-side analytics (§5) |
| Scroll listener toggling a header class | `IntersectionObserver` or CSS (§11.1) |
| `router.push` as the only way to reach a page | `next/link` (§10) |

## 13. Validation (release gate)

1. `next build` route table: every content route shows as static or pre-rendered (○ or ●). Any dynamic (ƒ) content route requires a documented reason.
2. No-JS HTML check for each template: `curl -s <url>` (or View Source) contains the title, meta description, canonical, `<h1>`, primary copy, navigation links and JSON-LD.
3. JavaScript disabled in the browser: every template is readable and visually correct — no invisible content, no empty animation areas without a fallback, navigation links work. Only motion and interactivity are missing.
4. `curl -I` an unknown slug for every dynamic route → `404`.
5. No hydration errors or warnings, and no `window is not defined` errors, in the browser console or build output.
6. Every `"use client"` file is listed in the verification report with the reason from §2.1.
7. Every animation: respects reduced motion (§11.5); no layout shift when its code loads; not applied to the LCP element.
8. Google Search Console URL Inspection → "View crawled page" shows the full content for each template.
9. Revalidation works: edit content in the CMS, confirm the page updates within the expected time or immediately via webhook.
