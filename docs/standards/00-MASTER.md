# 00 — Master Instructions

> Global Next.js Website Standards · Version 1.0
> Verified against: Next.js 16.x (16.3 Active LTS at verification), Tailwind CSS 4, WCAG 2.2, Google Search Central documentation — 2026-09-23.
> Re-verify every 6 months and whenever a new Next.js major version is released.

## 1. Purpose

These files define **how** a website is engineered. They never contain project facts (brand, domain, copy, colours, fonts, addresses, prices, schema values). Project facts come only from `PROJECT.md`, `DESIGN.md` and page MD files.

Keywords: **MUST** = required; **MUST NOT** = forbidden; **SHOULD** = default unless a documented reason exists; **MAY** = optional.

## 2. Files

| File | Owns |
|---|---|
| `00-MASTER.md` | Precedence, version contract, missing-information rule, ownership map, release gate |
| `PROJECT.template.md` | The inputs every project must supply (copy to `PROJECT.md`) |
| `DESIGN.template.md` | The visual system every project must define (copy to `DESIGN.md`) |
| `PAGE.template.md` | Format for every page content file (copy to `content/pages/<page>.md`) |
| `AGENTS.md` | Entry point for AI tools; place at the project root |
| `01-SEO-TECHNICAL.md` | URLs, metadata, indexation, robots.txt, sitemaps, status codes, redirects, internal linking, i18n |
| `02-PERFORMANCE.md` | Core Web Vitals, measurement, LCP, resource priority, images, fonts, JS cost, third-party loading, caching |
| `03-RENDERING.md` | Server/Client Components, static vs dynamic, caching model, streaming, dynamic routes, hydration |
| `04-SCHEMA.md` | Structured data (JSON-LD) |
| `05-ACCESSIBILITY.md` | WCAG 2.2 AA, semantics, headings, alt text, keyboard, forms, motion |
| `06-BUILD-STANDARDS.md` | Stack, structure, TypeScript, dependencies, security, privacy/consent, forms, errors, CI |

Always reference these files by their exact filenames.

## 3. Precedence

When instructions disagree, apply in this order:

1. Law, security and access control.
2. Deliberate, documented exceptions in `PROJECT.md` (section "Exceptions").
3. Global standards `01`–`06`.
4. `DESIGN.md` for visual decisions.
5. Page MD files for content.

Page MD files are authoritative for **words** (copy, titles, descriptions, claims). Standards are authoritative for **engineering**. An agent MUST NOT rewrite approved content to satisfy a standard; it reports the conflict instead (for example, a title that will be truncated, or two pages with the same title).

## 4. Version contract

Unless `PROJECT.md` overrides:

- Next.js **16.x**: the latest supported, security-patched release. Security fixes are published only for currently supported release lines (e.g. the latest minor of the Active LTS line), so an older minor with its latest patch may still be vulnerable. Check the supported lines on the Next.js blog / support policy when the project starts and before every release.
- React and React DOM: the versions officially supported by the selected Next.js release. Do not upgrade React independently beyond the compatibility documented by Next.js.
- Node.js **20.9 or later**; prefer the current Active LTS.
- TypeScript in `strict` mode.
- Tailwind CSS **4.x** (CSS-first configuration with `@theme`).
- App Router only. Turbopack (default bundler in Next.js 16).
- Linting via the ESLint CLI (`eslint .`) or Biome. `next lint` no longer exists.
- Caching model: **Classic** (`cacheComponents` not enabled) unless `PROJECT.md` selects **Cache Components**. Rules for each model are in `03-RENDERING.md` §3. An agent MUST NOT mix the two models in one project.

Agents MUST NOT generate these outdated patterns:

| Outdated | Use instead |
|---|---|
| `priority` prop on `next/image` | `fetchPriority="high"` + `loading="eager"`, or `preload` (see `02-PERFORMANCE.md` §5) |
| `middleware.ts` / `export function middleware` | `proxy.ts` with `export default function proxy` |
| Synchronous `cookies()`, `headers()`, `params`, `searchParams` | `await` them |
| `revalidateTag('tag')` with one argument | `revalidateTag('tag', profile)` |
| `next/legacy/image`, `pages/` router, `getStaticProps`, `getServerSideProps` | App Router equivalents |
| `experimental_ppr`, `experimental.dynamicIO` | Cache Components (only if selected) |
| `themeColor` / `viewport` inside `metadata` | `export const viewport` |
| Direct `next/image` usage without `SiteImage` | Always use `SiteImage` with a variant (`hero`, `card`, `split`, `thumb`), never `next/image` directly |

If a newer Next.js major exists when a project starts, the agent MUST flag it and ask. It MUST NOT silently upgrade or downgrade.

## 5. Reading order

Always read: `00-MASTER.md`, `PROJECT.md`, `DESIGN.md`, and the page MD file(s) for the task.

Then read by task:

| Task touches | Also read |
|---|---|
| Routes, metadata, links, redirects, 404s | `01`, `03` |
| Any visual component, image, font, script, embed | `02`, `05` |
| Data fetching, caching, `"use client"`, loading states | `03`, `02` |
| JSON-LD | `04` |
| Forms, APIs, Server Actions, env vars, headers, analytics, consent | `06`, `05` |

Before the first production build of a project and before every release: read all files.

## 6. Missing information

**Blocking** — the agent MUST stop and ask:
production origin, business facts, legal/medical/financial claims, prices, addresses, phone numbers, schema values, locales, indexing exceptions, target user jurisdictions and confirmed privacy/consent requirements (when tracking or personal-data collection is used), hosting platform.

The agent implements confirmed privacy requirements; it never decides which laws apply.

**Non-blocking** — the agent MAY continue using this exact marker:

```
TODO(PROJECT): <what is missing>
```

The production build MUST fail if any `TODO(PROJECT)` marker remains (see `06-BUILD-STANDARDS.md` §15). The agent MUST NOT invent facts, lorem ipsum, fake reviews or placeholder contact details.

## 7. Conflict handling

When a project instruction conflicts with a standard:

1. Name the conflict and both instructions.
2. Preserve correctness, security and legal compliance first.
3. Follow `PROJECT.md` only when it is a deliberate, valid exception.
4. Record the exception in `PROJECT.md` → "Exceptions" with the reason.

Never silently ignore either instruction.

## 8. Topic ownership

Each topic has one owner. Other files point to it and MUST NOT restate it.

| Topic | Owner |
|---|---|
| Alt text, headings, landmarks | `05-ACCESSIBILITY.md` |
| Crawlable links and navigation | `01-SEO-TECHNICAL.md` §10 |
| JSON-LD serialisation and security | `04-SCHEMA.md` §7 |
| Image loading and priority | `02-PERFORMANCE.md` §4–§6 |
| Font loading and font CLS | `02-PERFORMANCE.md` §7 |
| Status codes and streaming 404s | `03-RENDERING.md` §7 |
| Animation and interactivity layer | `03-RENDERING.md` §11 |
| Security headers and CSP | `06-BUILD-STANDARDS.md` §9 |
| Consent and privacy law | `06-BUILD-STANDARDS.md` §10 |
| Third-party loading performance | `02-PERFORMANCE.md` §10 |

## 9. Quality targets

Field (real users, 75th percentile, mobile and desktop): **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**. These outrank lab scores.

The following are internal release gates, not claims of complete SEO, accessibility or ranking eligibility. Passing Lighthouse does not replace the manual, field, technical SEO, accessibility, security and production checks defined in these standards.

Lab (protocol in `02-PERFORMANCE.md` §2), on every indexable template:

| Category | Target | Minimum to ship |
|---|---|---|
| SEO | 100 | 100 on every indexable 200-status page |
| Accessibility | 100 | 100, plus manual checks in `05` §15 |
| Best Practices | 100 | 100, or documented third-party exception |
| Performance (desktop) | 100 | 95 |
| Performance (mobile) | 100 | 90 |

Pages that are intentionally `noindex` or return an error status are exempt from the Lighthouse "indexable" and "status code" audits only. An agent MUST NOT remove `noindex` or change a status code to raise a score.

Lighthouse scores do not guarantee rankings or real-world speed. Never degrade real users, accessibility, security or required business functionality to raise a synthetic score.

## 10. Workflow

Before coding:

1. Understand the requested page or feature.
2. Read the files in §5.
3. List missing information (§6).
4. Identify for each new template: its rendering strategy (`03` §4), its likely LCP element (`02` §4), and its schema types (`04` §3).
5. Plan the implementation.

After coding:

1. `next build` with zero errors and zero unexplained warnings.
2. Run the QA sections of every applicable file.
3. Fix controllable issues and re-test.
4. Produce the verification report (§12).

A successful compile is never "done".

## 11. Release gate

A release is blocked until all items pass:

1. `06-BUILD-STANDARDS.md` §15 — CI checks pass (types, lint, build, audit, no `TODO(PROJECT)`).
2. `03-RENDERING.md` §13 — route table, no-JS and animation checks.
3. `01-SEO-TECHNICAL.md` §16 — indexation, canonicals, robots, sitemap, redirects, status codes.
4. `04-SCHEMA.md` §8 — Rich Results Test and schema-vs-visible-content check.
5. `05-ACCESSIBILITY.md` §15 — automated and manual checks.
6. `02-PERFORMANCE.md` §17 — lab protocol, budgets, RUM installed.
7. `06-BUILD-STANDARDS.md` §9–§10 — security headers, dependency advisories, consent behaviour.
8. Post-deploy smoke test (`01-SEO-TECHNICAL.md` §6) on the production domain.

## 12. Verification report

At the end of each task the agent MUST report:

- Routes added or changed, with their rendering result from the `next build` route table.
- LCP element per changed template (mobile and desktop) and how it is loaded.
- Any image given elevated priority, and why.
- Client Components added, and why each needs the client.
- Metadata: title, description, canonical and robots for each new route.
- Schema types emitted per route.
- Sitemap inclusion/exclusion result for new routes.
- Lighthouse results (median of runs) for changed templates.
- Open `TODO(PROJECT)` items and documented exceptions.

## 13. PageSpeed & Performance Architecture Rules

- **Always use `SiteImage` with a variant, never `next/image` directly:** Use `<SiteImage variant="..." />` from `@/components/ui/SiteImage` across all pages and sections (`hero`, `card`, `split`, `thumb`).
- **Only the hero image is priority:** Only the first image on a page (the hero) may be priority (`variant="hero"`). Every other image across all pages must be lazy.
- **Server components by default; interactive parts stay small:** All pages, layouts, content sections, FAQ accordions, and test lists must be server components (FAQ accordions and test panels use native `<details>/<summary>`). Small interactive components (tabs, drawers, modals) are loaded dynamically or isolated.

