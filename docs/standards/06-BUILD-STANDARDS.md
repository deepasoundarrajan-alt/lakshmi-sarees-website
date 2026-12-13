# 06 — Build, Security and Privacy Standard

> Version 1.0 · Verified against Next.js 16.x documentation and React/Next.js security advisories — 2026-09-23.

## 1. Stack

Versions and forbidden outdated patterns are defined once in `00-MASTER.md` §4. Use only stable framework features unless `PROJECT.md` documents an exception.

## 2. Project structure

Default layout (adapt only with reason):

```
src/
  app/                     # routes only: page, layout, not-found, error, route handlers, metadata files
  components/
    ui/                    # reusable primitives (Button, Container, Heading)
    sections/              # page sections composed from ui/
    client/                # "use client" leaves only
  content/                 # page MD files (if file-based content)
  lib/
    site.ts                # production origin, name, locales — from PROJECT.md
    seo/                   # registry, buildMetadata, sitemap generator
    schema/                # JSON-LD builders
    data/                  # server-only data access (imports 'server-only')
  styles/globals.css       # Tailwind @theme tokens from DESIGN.md
public/                    # static assets with stable, descriptive names
```

- Page files compose sections; they do not contain hundreds of lines of markup.
- Colocate feature-specific code with its route when it is not reused.
- Do not abstract one-off trivial markup.

## 3. Components

- Reusable components for repeated patterns (cards, section headers, CTAs).
- Typed props; no `any`.
- Server/Client boundaries follow `03-RENDERING.md` §2.
- Components render semantic HTML (`05-ACCESSIBILITY.md` §1).

## 4. TypeScript

- `strict: true`. Zero type errors. No `// @ts-ignore` without a comment explaining why.
- No `any` unless justified in a comment; prefer `unknown` + narrowing.
- Validate untrusted runtime data (forms, CMS responses, API responses, env vars) with a schema library (e.g. Zod or Valibot) at the boundary.

## 5. Dependencies

Before adding a package, confirm the platform, React or Next.js cannot already do it. Then:

- Prefer maintained, widely used packages. Check bundle size before adding client-side packages.
- One library per purpose (one form library, one validation library, one date library).
- Commit the lockfile. Install with `npm ci` / `pnpm install --frozen-lockfile` in CI.
- Remove unused packages (`npx knip` or equivalent) before release.

## 6. Styling

- `DESIGN.md` is the source of truth for colours, typography, spacing, radii and shadows. Map them to Tailwind 4 `@theme` tokens in `globals.css`.
- Use tokens, not arbitrary values, when a token exists.
- Responsive behaviour is designed for 360 px upward.
- Styling must not break `02-PERFORMANCE.md` or `05-ACCESSIBILITY.md` (contrast, focus, motion).

## 7. Assets

### 7.1 Folder convention

All images live in **one flat folder**. The same image can be used on any number of pages.

```
public/
  images/              # every image: photos, illustrations, logos, social previews
  docs/                # downloadable PDFs (if any)
src/app/
  icon.png             # favicon (square, ≥ 48×48)
  apple-icon.png       # 180×180
  opengraph-image.jpg  # default social preview for the whole site
```

- Do not create per-page subfolders. An image's name describes **what it shows**, not which page uses it.
- Page MD files reference images by path, e.g. `/images/students-practising-aptitude-test.jpg`, together with their alt text. Alt text is written per use, in the page MD file, because the same image may need different alt text in different contexts.
- File names: lowercase, hyphen-separated, descriptive, unique across the folder; no spaces, dates, camera numbers, page names or words like "final"/"new".
- Social preview images (1200×630) use the suffix `-og`, e.g. `/images/about-us-og.jpg`.
- Source files: JPG for photos, PNG only for images needing transparency, SVG for logos and icons. Longest side ≤ 2,000 px and ≤ 500 KB before committing. `next/image` handles resizing, AVIF/WebP conversion and compression (`02-PERFORMANCE.md` §6).
- Width and height are read automatically at build time by a small server-side helper (e.g. using the `image-size` package) from the file in `public/images/`. Content authors never type image dimensions.
- Images uploaded through a CMS are stored by the CMS, not in `public/images/`.

### 7.2 Replacing an image

1. Check which page MD files use the image (search the content folder for its file name). Replacing it changes every page that uses it.
2. Add the new file with a new descriptive name.
3. Update the path (and alt text, if the image content changed) in every page MD file that should show the new image.
4. Delete the old file only when no page references it any more.
5. Rebuild and deploy.

Do not overwrite a live image with a different picture under the same name: browsers, CDNs and the image optimiser may keep serving the cached old version. Exception: placeholder images that have never been deployed to production may be replaced under the same name.

### 7.3 Other rules

- No unused demo assets, starter logos or template images.
- No hot-linked temporary external URLs (e.g. placeholder image services, staging CDNs).
- CI fails if a page MD file references an image path that does not exist.
- CI warns about images in `public/images/` that no page references (unused files).

## 8. Environment variables

- Secrets never use the `NEXT_PUBLIC_` prefix. `NEXT_PUBLIC_` values are inlined into the client bundle **at build time**.
- Because of build-time inlining, a build is environment-specific. Never promote a build that inlined staging values to production.
- Validate required variables at build/start with a schema; fail fast with a clear message.
- `.env*.local` files are git-ignored. Provide `.env.example` with names only.
- Required variables at minimum: `SITE_ENV` (`01-SEO-TECHNICAL.md` §6).

## 9. Security

### 9.1 Patch policy (mandatory)

This standard deliberately contains no list of vulnerable versions. The current official advisories are the source of truth.

- The project MUST use a currently supported Next.js release line with all applicable security patches (`00-MASTER.md` §4). React and React DOM follow the versions supported by that release.
- Before **every** production release, check the official sources directly:
  - the Next.js blog security posts (nextjs.org/blog),
  - the Next.js GitHub security advisories (github.com/vercel/next.js/security/advisories),
  - the React blog security posts (react.dev/blog).
- Automated scanners (`npm audit`, Dependabot, Renovate, OSV) are required but are **not sufficient on their own**: repository advisories can take days to reach the databases these tools read.
- A framework version affected by a known Critical or High advisory MUST block deployment.
- Next.js pre-announces scheduled security releases. A named owner tracks them and applies Critical fixes to every live site within 48 hours of the patched release (sooner if the advisory reports active exploitation).
- Apply security updates to preview/staging deployments too, or delete them; exposed old deployments remain vulnerable.

Example of why this matters: App Router sites run React Server Components on the server, and past advisories (e.g. CVE-2025-55182, December 2025) allowed unauthenticated remote code execution.

### 9.2 Server Actions and route handlers

- Every Server Action is a **public HTTP endpoint**, even if no page links to it.
- Inside every action and route handler: validate input with a schema, check authentication and authorisation, and rate-limit abuse-prone operations (forms, login, search).
- Never rely on `proxy.ts` as the only authorisation layer. Check access again where data is read or written.
- Return correct HTTP status codes from route handlers.
- Limit request body size to what the feature needs.

### 9.3 Security headers

Set in `next.config.ts` `headers()` for all routes (static-compatible):

| Header | Value |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` (add `preload` only after confirming all subdomains serve HTTPS) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | disable unused features, e.g. `camera=(), microphone=(), geolocation=()` |
| `X-Frame-Options` | `SAMEORIGIN` (or CSP `frame-ancestors 'self'`) |

Also set `poweredByHeader: false`.

### 9.4 Content Security Policy

- **Default:** a static CSP header without nonces that restricts `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'self'`, and allowlists the third-party origins in `PROJECT.md` §9 and §11. Test it in `Content-Security-Policy-Report-Only` mode first.
- **Strict nonce-based CSP** only when `PROJECT.md` §10 requires it. Nonces require **dynamic rendering of every page**, which conflicts with static rendering (`03-RENDERING.md` §4). Record it as an exception with the performance cost accepted.

### 9.5 Other rules

- Treat all external and user input as untrusted. Escape according to context.
- No `dangerouslySetInnerHTML` except JSON-LD (`04-SCHEMA.md` §7) and sanitised CMS rich text (sanitise with a maintained library such as DOMPurify on the server).
- External links opening new tabs use `rel="noopener noreferrer"`.
- Private functionality requires authentication; robots rules are not security.

## 10. Privacy and consent (owner)

- Implement the privacy/consent requirements **confirmed** in `PROJECT.md` §9 (by legal counsel, approved CMP configuration or documented project policy). The agent never decides which laws apply. Typical sources of such requirements include EU/EEA GDPR and ePrivacy rules, UK GDPR/PECR, India's Digital Personal Data Protection Act 2023 and its Rules, and US state privacy laws.
- If tracking or personal-data collection is planned and `PROJECT.md` §9 has no confirmed requirements, stop and ask (`00-MASTER.md` §6).
- Where consent is required, non-essential cookies and tags (analytics, advertising, heatmaps, pixels) MUST NOT load or set identifiers before consent.
- Where the confirmed requirements include it, Google tags use **Google Consent Mode v2**: set default consent state (denied) before tags load, update it from the consent banner.
- Consent banner: equal prominence for accept and reject, a way to change the choice later (footer link), accessible (`05-ACCESSIBILITY.md` §13), no layout shift (`02-PERFORMANCE.md` §12).
- Forms collect only the fields needed, state the purpose, and link to the privacy policy.
- Do not send personal data (names, emails, phone numbers) to analytics in URLs, events or page titles.
- Privacy policy and cookie policy pages exist and are linked from the footer when any personal data or tracking is involved.

## 11. Forms

- Server-side validation for all processing; client-side validation only improves UX.
- States: idle, submitting (button disabled to prevent duplicate submission), success, error — all accessible (`05-ACCESSIBILITY.md` §7).
- Bot protection: honeypot field and/or Cloudflare Turnstile. No inaccessible CAPTCHAs.
- Rate limiting per IP for submissions.
- Credentials for email/CRM services live only on the server.
- After a successful submission, do not redirect to an indexable thank-you page; if a thank-you page exists, it is `noindex`.

## 12. Error handling

- `app/not-found.tsx`: helpful 404 page with navigation and links (status rules in `03-RENDERING.md` §7).
- `app/error.tsx` (and `global-error.tsx`): user-friendly message and retry; no stack traces or secrets.
- Log server errors with enough context to act on, without personal data or secrets.

## 13. Links and navigation

- Crawlability rules: `01-SEO-TECHNICAL.md` §10. Accessibility rules: `05-ACCESSIBILITY.md` §4.
- No broken internal links. External links are intentional and checked before release.

## 14. Content integrity

- Page MD content is authoritative (`00-MASTER.md` §3). Do not rewrite approved copy, claims, prices, addresses, credentials, legal or medical text.
- No lorem ipsum, demo content, fake testimonials, fake reviews, placeholder contacts or invented statistics.
- Missing content follows `00-MASTER.md` §6.

## 15. CI pipeline and production hygiene (release gate)

Every pull request and release build runs:

1. Clean install from lockfile.
2. `tsc --noEmit` — zero errors.
3. `eslint .` (with `eslint-config-next`) or Biome — zero errors.
4. `next build` — zero errors; warnings reviewed.
5. `npm audit --omit=dev` — no unresolved critical/high advisories, **and** the manual official-advisory check in §9.1 is recorded for the release.
6. Fail if the codebase contains `TODO(PROJECT)`, merge conflict markers, `console.log` in production code, or staging/preview hostnames.
7. Automated SEO checks (`01-SEO-TECHNICAL.md` §16) and accessibility checks (`05-ACCESSIBILITY.md` §15, automated part).
8. Lighthouse CI on representative templates against the budgets in `02-PERFORMANCE.md` §16 (recommended).

Production MUST NOT contain: debug UI, test credentials, placeholder content, unused demo pages, avoidable console errors, exposed secrets, or staging URLs.

## 16. Release checklist

Run `00-MASTER.md` §11 (release gate) in order. Deploy only when every item passes or has a documented exception in `PROJECT.md` §14.
