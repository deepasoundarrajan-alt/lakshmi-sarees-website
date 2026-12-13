# 01 — Technical SEO Standard

> Version 1.0 · Verified against Next.js 16.x and Google Search Central documentation — 2026-09-23.
> All project values (origin, titles, descriptions, routes) come from `PROJECT.md` and page MD files.

## 1. Core rules

- Every indexable page MUST have a unique title, a useful page-specific meta description and a correct canonical URL (self-referencing unless deliberately canonicalised elsewhere).
- Robots directives MUST be emitted when a page needs behaviour different from search-engine defaults (e.g. `noindex`), and as part of the environment handling in §6. `index, follow` is the default and need not be emitted solely for SEO.
- SEO-critical content, metadata and links MUST be present in the initial server HTML (`03-RENDERING.md` §1).
- All absolute URLs (canonical, Open Graph, sitemap, schema) MUST be built from one constant: the production origin in `PROJECT.md`. Never from the request host or a platform-provided URL.
- Use the Next.js Metadata API. Never hand-write `<title>`, `<meta>` or `<link rel="canonical">` tags.

## 2. URL policy

- Lowercase, hyphen-separated, descriptive, stable paths. No dates, IDs or file extensions in content URLs unless the project requires them.
- One trailing-slash policy, set with `trailingSlash` in `next.config.ts` from `PROJECT.md`. Internal links, canonicals, sitemaps and schema MUST all use the same form.
- One host (www or apex) and HTTPS only. Other host/protocol variants MUST reach the canonical URL through a direct permanent HTTP redirect (301 or 308) implemented by the hosting platform, CDN/edge layer, reverse proxy or web server. (DNS alone cannot issue an HTTP redirect.) Avoid redirect chains.
- Query parameters MUST NOT create indexable variants of content (see §11).

## 3. Page registry (single source of truth)

Every public route MUST be described by one typed registry, e.g. `src/lib/seo/registry.ts`:

```ts
export type SitemapGroup = string; // e.g. 'pages' | 'services' | 'blog' — groups from PROJECT.md §5

export interface PageEntry {
  path: string;            // canonical path in the project's trailing-slash form
  group: SitemapGroup;
  title: string;           // from page MD / CMS — never invented
  description: string;     // from page MD / CMS — never invented
  indexable: boolean;      // false => noindex, excluded from sitemap
  canonicalPath?: string;  // only when deliberately canonicalised elsewhere
  lastModified?: Date;     // only from a real content-change time
  ogImage?: string;
}
```

- Static pages are listed directly. CMS/database collections are exposed through loader functions that return `PageEntry[]`.
- Page metadata (`generateMetadata`), the XML sitemap and any HTML sitemap MUST all read from this registry. This makes it impossible for a page to be `noindex` and in the sitemap at the same time, or for a sitemap URL to disagree with its canonical.
- A page is **sitemap-eligible** only if: `indexable === true`, `canonicalPath` is empty or equal to `path`, and `path` is not the source of any redirect (§9).

## 4. Metadata

### 4.1 Root layout

```ts
export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),          // from PROJECT.md
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  robots: SITE_ENV === 'production'
    ? { googleBot: { 'max-image-preview': 'large' } }   // defaults (index, follow) are implicit
    : { index: false, follow: false },
  openGraph: { siteName: SITE.name, type: 'website', locale: SITE.ogLocale },
};
```

`robots` in the root layout is derived from the environment (§6). Production relies on the default (`index, follow`) plus `max-image-preview:large` (recommended by Google for larger image previews, e.g. in Discover). Non-production environments are always `noindex, nofollow`.

### 4.2 Per page

- Build page metadata with one helper, e.g. `buildMetadata(entry: PageEntry)`, that returns `title`, `description`, `alternates.canonical`, a **complete** `openGraph` object, and `robots` only when the entry requires non-default behaviour (`indexable: false` → `noindex, follow`).
- Next.js merges metadata **shallowly**: a page that sets `openGraph` replaces the parent's whole `openGraph` object, including images. The helper MUST always return the full object (spread shared defaults).
- Title: the page MD title. If it exceeds ~60 characters or duplicates another page, report it (`00-MASTER.md` §3). Do not rewrite it.
- Description: the page MD description. Report if missing, duplicated or over ~160 characters.
- Canonical: `alternates.canonical` = `entry.canonicalPath ?? entry.path` (resolved against `metadataBase`).
- When `generateMetadata` and the page need the same data, wrap the fetcher in React `cache()` so it runs once.
- Viewport and theme colour go in `export const viewport`, never in `metadata`.
- Do not add `keywords` meta (ignored by Google).

### 4.3 Social

- Open Graph image: 1200×630, under ~300 KB, absolute URL, no temporary or staging asset. Prefer the `opengraph-image` file convention or a per-page static image.
- X/Twitter reads Open Graph. Add `twitter.card: 'summary_large_image'` only; add other `twitter` fields only if they differ.

### 4.4 Icons

- `app/icon.(svg|png)`, `app/apple-icon.png` and, if needed, `app/manifest.ts`.
- Favicon: square, at least 48×48 px, same URL on every page, crawlable (Google shows it in results).

## 5. Robots directives and indexation

- Indexable pages: search-engine defaults (`index, follow`); no page-level robots directive is required.
- Intentionally excluded pages (thank-you, internal search, filtered duplicates, legal duplicates): `noindex, follow` via metadata, and `indexable: false` in the registry.
- Non-HTML files that must not be indexed (e.g. PDFs): `X-Robots-Tag: noindex` header via `next.config.ts` `headers()`.
- A URL that must be deindexed MUST NOT be blocked in robots.txt. Google must crawl it to see `noindex`.
- Robots directives are not security. Private content requires authentication (`06-BUILD-STANDARDS.md` §9).
- Do not use `nofollow` on internal links.

## 6. Environment safety

- One server-side variable controls indexing: `SITE_ENV = production | preview | development`.
- Only `production` is indexable (default robots behaviour) and serves an allow-all robots.txt.
- All other environments emit `noindex, nofollow` metadata, an `X-Robots-Tag: noindex` header, and a disallow-all robots.txt.
- Preview/staging SHOULD be protected by authentication (e.g. platform deployment protection).
- Canonical, Open Graph, sitemap and schema URLs always use the production origin constant, in every environment.

**Post-deploy smoke test (automated, runs against the production domain after every deploy):**

1. `GET /robots.txt` → 200, contains no `Disallow: /` for `User-agent: *`, contains the sitemap URL.
2. `GET /` → 200, no `noindex` in `<meta name="robots">` or `X-Robots-Tag`.
3. Homepage canonical starts with the production origin.
4. `GET /sitemap.xml` → 200, `Content-Type` contains `xml`, every `<loc>` starts with the production origin.
5. The non-canonical host and `http://` each reach the canonical homepage in one direct permanent (301/308) redirect.

## 7. robots.txt

Implement with `app/robots.ts` (`MetadataRoute.Robots`), driven by `SITE_ENV`.

Production MUST:

- Allow crawling of all public content.
- Reference the sitemap (`sitemap: ${origin}/sitemap.xml`).
- Keep `/_next/`, CSS, JS, fonts and images crawlable. **Never disallow `/_next/`** — Google needs these files to render pages.
- Apply the AI-crawler policy from `PROJECT.md` §6 exactly. Never add or block AI crawlers on the agent's own initiative. (Blocking `Google-Extended` does not affect Google Search.)

Notes:

- Google supports only `user-agent`, `allow`, `disallow` and `sitemap`. `crawl-delay` is ignored by Google.
- Do not disallow URLs that carry `noindex` or canonicals you need Google to see.
- robots.txt is not an access-control mechanism.

## 8. XML sitemaps

### 8.1 Rules

- Sitemaps MUST be generated from the page registry (§3) — never a hand-maintained list.
- Include only sitemap-eligible URLs (§3), as absolute URLs on the production origin.
- `lastmod`: only from a real content-change time (CMS `updatedAt`, content file's last content commit). **Never `new Date()` at build or request time.** If no real time exists, omit `lastmod`.
- Do not output `priority` or `changefreq` (Google ignores both).
- Sitemaps MUST be pure XML. **No XSL/XSLT stylesheet** (browsers are removing XSLT support).
- UTF-8, `Content-Type: application/xml`.
- Limits per file: 50,000 URLs or 50 MB uncompressed. Split automatically before either limit.
- Sitemap responses MUST be static or cached and revalidated when content changes. They MUST NOT query the database on every request.

### 8.2 Structure

- **Default** (one content type or fewer than ~1,000 URLs): a single `app/sitemap.ts` returning `MetadataRoute.Sitemap`.
- **Grouped** (several sections in `PROJECT.md` §5, or more than 50,000 URLs):
  - `/sitemap.xml` = sitemap index, implemented as a route handler `app/sitemap.xml/route.ts` (do not also create `app/sitemap.ts`).
  - Child sitemaps at root level: `/sitemap-pages.xml`, `/sitemap-blog.xml`, … each a small route handler `app/sitemap-<group>.xml/route.ts` calling one shared generator.
  - A child sitemap exists only when its group has at least one eligible URL.
  - Large groups split as `/sitemap-<group>-1.xml`, `-2.xml`, ….
  - A sitemap index lists only sitemaps, never another sitemap index.
- Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### 8.3 Human-readable sitemap (optional, only if `PROJECT.md` §6 says yes)

A normal server-rendered HTML page at `/sitemap` (and optionally `/sitemap/<group>`), generated from the same registry: section names, page counts and real `<a href>` links using page titles as link text. Pagination uses real links. No client JavaScript is required. Link it from the footer. It is `index, follow`.

## 9. Status codes and redirects

- Existing page: 200. Missing page: real 404 (see `03-RENDERING.md` §7 for the streaming rule). Permanently removed with no replacement: 404 or 410.
- The custom 404 page MUST NOT return 200 and MUST NOT redirect to the homepage.
- Permanent moves: `next.config.ts` `redirects()` with `permanent: true` (308), or `permanentRedirect()` in server code. `redirect()` defaults to a **temporary** 307 — use it only for temporary cases.
- All redirects live in one table (from `PROJECT.md` §7). Redirect sources are excluded from the sitemap automatically (§3).
- No chains: a redirect destination MUST NOT itself be a redirect source. No loops. CI verifies both.
- Redirect removed content to the closest relevant page only. Unrelated URLs return 404.

## 10. Internal linking and crawlability

- Every indexable page MUST be reachable through at least one crawlable `<a href>` (`next/link`) from another indexable page. No orphans.
- Navigation, breadcrumbs, pagination and footer links MUST be real links to canonical URLs. No `onClick`-only navigation, `<div>` links, or `href="#"`.
- Links point directly to the final URL (never to a redirect source).
- Anchor text describes the destination. Avoid "click here" / "read more" without context (`05-ACCESSIBILITY.md` §4).
- Breadcrumbs, when shown, reflect the real hierarchy and match `BreadcrumbList` schema (`04-SCHEMA.md` §5).

## 11. Pagination, filters and parameters

- Each paginated page (`?page=2` or `/page/2/`) is **self-canonical**. Never canonicalise page 2+ to page 1.
- Pagination uses crawlable `<a href>` links. "Load more" and infinite scroll MUST also expose paginated URLs.
- `rel="prev"/"next"` is not used by Google and is not a substitute for the above.
- Sorting, filtering and tracking parameters (`utm_*`, `gclid`, `fbclid`) MUST NOT create indexable pages: canonicalise to the clean URL, or `noindex` the variant. Do not robots-block them if you rely on their canonical.
- Only filter combinations listed as indexable in `PROJECT.md` may be indexable, each with its own static-style URL and registry entry.
- Internal search result pages are `noindex`.

## 12. Internationalisation (only if `PROJECT.md` §4 lists more than one locale)

- Each locale version is self-canonical. Never canonicalise all locales to one language.
- Reciprocal `alternates.languages` on every localised page, including `x-default`.
- `<html lang>` matches the page locale.
- Hreflang goes in page metadata **or** the sitemap, not conflicting sets in both.
- Never force-redirect by IP or `Accept-Language` without crawlable links to every locale.

## 13. Semantic HTML and images

- Landmarks, heading hierarchy and alt text are owned by `05-ACCESSIBILITY.md` §1–§3.
- Image loading is owned by `02-PERFORMANCE.md` §6.
- SEO addition: important images use descriptive, stable file names and are referenced with `<img>` (via `next/image`), not CSS backgrounds, so they can appear in image search.

## 14. AI search features

- Google's AI features (AI Overviews, AI Mode) require no special markup or files. Standard technical SEO applies.
- Do not add `llms.txt` or "AI schema" by default. Add them only if `PROJECT.md` asks.
- AI crawler access follows `PROJECT.md` §6 (§7 above).

## 15. JavaScript and crawlers

Google renders JavaScript, but social-preview bots and most AI crawlers do not. Therefore titles, metadata, main copy, links and JSON-LD MUST exist in the server HTML. Rendering rules are in `03-RENDERING.md`.

## 16. QA (release gate)

Automated where possible:

1. Every registry entry: `GET` returns the expected status (200, or 404/410 for removed).
2. Every sitemap URL: 200, self-canonical, no `noindex`, production host, matches trailing-slash policy.
3. Every `indexable: false` entry: absent from sitemap, has `noindex`.
4. No duplicate titles or descriptions across indexable pages.
5. Redirect table: no chains, no loops, destinations return 200.
6. `curl -I` a nonexistent URL and a nonexistent dynamic slug → 404.
7. Internal link crawl (e.g. Screaming Frog or a CI crawler): no broken links, no links to redirects, no orphan indexable pages.
8. Post-deploy smoke test (§6).
9. Lighthouse SEO = 100 on every indexable template.
10. Google Search Console: property verified, sitemap submitted, URL Inspection on key templates shows the rendered HTML with the main content.
