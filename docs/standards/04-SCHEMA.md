# 04 — Structured Data Standard (JSON-LD)

> Version 1.0 · Verified against Google Search Central structured-data documentation and Schema.org — 2026-09-23.
> Google's supported features change often. Before adding any type **for a rich result**, check the current Google Search Gallery page for that type.

## 1. Principles

- Use JSON-LD only.
- Markup MUST describe content that is visible on the same page, or verified entity facts from `PROJECT.md` §8.
- Never fabricate or infer: reviews, ratings, prices, availability, credentials, authors, dates, addresses, opening hours, coordinates, awards or relationships.
- Schema.org validity ≠ Google rich-result eligibility. Valid markup may produce no visible result.
- Add a type only when it accurately describes the page's main entity. More schema is not better.
- Structured data does not improve rankings by itself. Its purpose is accurate entity understanding and eligibility for supported features.

## 2. Current eligibility reality

Agents MUST NOT add markup for these Google features, which no longer exist or never applied:

| Markup | Status |
|---|---|
| `FAQPage` for rich results | FAQ rich results removed from Google Search (May 2026). The type is still valid Schema.org; add it only if the project explicitly wants it for non-Google consumers, and only for visible Q&A. |
| `HowTo` | No Google rich result on any device. |
| `WebSite` + `SearchAction` (sitelinks search box) | Retired by Google. Do not add `potentialAction`. |
| Practice problem, Course info, Claim review, Estimated salary, Learning video, Special announcement, Book actions, Vehicle listing | Deprecated/retired by Google. Do not add for rich results. |
| `Review` / `AggregateRating` about the business itself on its own site (LocalBusiness/Organization) | Self-serving reviews are not eligible for review stars. Do not add. |

Types with **no standalone Google rich result** (use only for entity clarity, never to chase a SERP feature): `Service`, `WebPage`, `Person` (outside `ProfilePage`), `Organization` beyond logo/knowledge-panel signals.

Google's AI features (AI Overviews, AI Mode) require no special markup.

## 3. Page type → default schema

| Page | Emit | Notes |
|---|---|---|
| Homepage | `Organization` (or the accurate `LocalBusiness` subtype) + `WebSite` | `WebSite` with `name` (and `alternateName` if needed) helps Google show the correct site name. |
| Service page | `WebPage` + `BreadcrumbList`; `Service` optional | `Service.provider` references the Organization `@id`. No invented offers or prices. |
| Blog post / article | `BlogPosting` or `Article` + `BreadcrumbList` | See §5. |
| Product page (real purchasable product) | `Product` with `Offer` + `BreadcrumbList` | Follow current Google merchant listing / product snippet requirements. |
| Location page (physical branch) | `LocalBusiness` subtype for that branch + `BreadcrumbList` | One entity per real location, with its own `@id`. |
| Author / team member profile | `ProfilePage` with `mainEntity: Person` | Only verified facts. |
| Event page | `Event` | Only real, dated events. |
| Video-led page | `VideoObject` | Only for a video that is the main content. |
| Contact, about, legal, listing pages | `WebPage` + `BreadcrumbList` (optional) | Nothing else by default. |

Organization/LocalBusiness appears in full on the homepage. Other pages reference it by `@id` instead of repeating it.

## 4. Entity identity (`@id`)

Use stable, absolute IDs built from the production origin:

| Entity | `@id` |
|---|---|
| Organization / LocalBusiness | `{origin}/#organization` |
| WebSite | `{origin}/#website` |
| Web page | `{canonicalURL}#webpage` |
| Breadcrumb | `{canonicalURL}#breadcrumb` |
| Person | `{profileURL}#person` |
| Location (multi-branch) | `{locationURL}#localbusiness` |

- The same entity uses the same `@id` on every page.
- Relationships use references: `publisher: { "@id": "{origin}/#organization" }`, `isPartOf: { "@id": "{origin}/#website" }`.
- `url` fields use canonical URLs.

## 5. Type rules

**Organization / LocalBusiness**
- `name` exactly as the business name in `PROJECT.md`. No keywords added.
- `logo`: crawlable image, at least 112×112 px.
- `telephone`, `email`, `address` exactly as displayed on the site.
- `openingHoursSpecification`, `geo`, `priceRange` only when verified in `PROJECT.md`.
- `sameAs`: only official profiles owned by this entity (e.g. its LinkedIn company page, verified social accounts, Wikipedia/Wikidata entry). Never directories, citations or unrelated pages.
- Use the most specific accurate LocalBusiness subtype. Use `Organization` when there is no physical location customers visit.

**Article / BlogPosting**
- `headline` matches the visible title.
- `author`: `Person` with `name` and `url` (author profile page), or `Organization`.
- `datePublished` and `dateModified` in ISO 8601 with timezone, matching visible dates. `dateModified` changes only when content materially changes.
- `image`: the article's main image, meeting Google's current article image requirements.
- `publisher`: reference to the Organization `@id`.

**Product**
- Only on pages where the product can actually be bought or enquired about with a real price.
- `offers.price`, `priceCurrency`, `availability` must match the visible page at all times (render them from the same data).
- `aggregateRating` / `review` only from genuine customer reviews shown on the page, following Google's review snippet policies.

**BreadcrumbList**
- Mirrors the visible breadcrumb exactly: same names, same order, canonical URLs, `position` starting at 1.
- Omit it if the page shows no breadcrumb and has no clear hierarchy.

**Person**
- Only verified facts from `PROJECT.md`. No invented job titles, credentials or awards.

## 6. What not to do

- Do not emit Organization + LocalBusiness + Person + Service + Product + Article on every page.
- Do not mark up content hidden from users.
- Do not duplicate the same entity from two components (e.g. layout and page both emitting Organization).
- Do not add review or rating markup to chase stars.
- Do not add schema for content that is only in an image or only after a user interaction.

## 7. Implementation

- One helper module builds all schema from `PROJECT.md` data and the page registry (`01-SEO-TECHNICAL.md` §3). Components do not hand-write JSON-LD objects.
- One `<script type="application/ld+json">` per page containing a single `@graph` array.
- Render it in a **Server Component** (page or layout), so it is in the initial HTML.
- Serialise safely to prevent script injection:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
  }}
/>
```

- Values rendered on the page and in schema come from the same variable, so they cannot drift.
- Use TypeScript types for schema objects (e.g. the `schema-dts` package) where practical.

## 8. QA (release gate)

1. Google Rich Results Test on one URL per template: no errors; warnings reviewed.
2. Schema.org Markup Validator: valid syntax.
3. Every schema value compared with the visible page: names, prices, dates, addresses, breadcrumbs match.
4. No duplicate entities; every `@id` reference resolves to an entity defined on the page or the homepage.
5. JSON-LD present in `curl` output (server HTML).
6. After launch: Search Console enhancement reports show no errors.
7. Re-run after any template or data-model change.
