# PROJECT.md — Lakshmi Sarees

> Completed using the supplied PROJECT.md template. Items not supplied or verified are marked `To be confirmed` rather than guessed.

## 1. Identity

- Business / site name **(blocking)**: Lakshmi Sarees
- Legal entity name (if different): To be confirmed
- Short description (1–2 sentences, used for defaults only): Online saree retail and wholesale store offering handloom, cotton, georgette and designer sarees.
- Primary audience and country/region: Women aged 20–45 across India (PAN India), including brides, boutique owners, resellers and customers seeking sarees for functions and occasions.

## 2. Production origin and URL policy

- Production origin, e.g. `https://www.example.com` **(blocking)**: https://www.lakshmisarees.com
- Host policy: To be confirmed (confirm whether the canonical domain uses `www` or apex)
- Trailing slash policy: To be confirmed (`always` or `never`)
- Hosting platform: To be confirmed
- Staging/preview hosts (never indexed): To be confirmed

## 3. Versions and caching

- Next.js release line (default: latest supported, security-patched 16.x release; React per Next.js compatibility): Use the project template default unless the implementation already specifies a compatible version; confirm before changing an existing setup.
- Caching model: `classic` (default), unless the implementation specifies otherwise
- Tailwind version (default: 4.x): Use the project template default unless the implementation already specifies a version; confirm before changing an existing setup.

## 4. Locales

- Default locale and `<html lang>` value, e.g. `en-IN` **(blocking)**: English (`en-IN`) — confirm before launch
- Additional locales (or `none`): To be confirmed
- Locale URL pattern, e.g. `/hi/...` (if multiple locales): Not applicable unless additional locales are added; otherwise `none`

## 5. Site architecture

- Route groups / sections (become sitemap groups), e.g. pages, services, blog, locations, products: Home; product/category pages for handloom sarees, cotton sarees, georgette sarees and designer sarees; About; Contact; and any supporting pages approved for the store.
- Content source per section: To be confirmed
- How each source exposes a real "last modified" time (or `none`): To be confirmed
- CMS webhook available for on-demand revalidation: To be confirmed
- Image library folders (one per page, services/<service-name>/ for each service, shared/ for images used on 2+ pages — see `06-BUILD-STANDARDS.md` §7.1): Follow the project standard; exact image folders and product-image assets are to be confirmed.

## 6. Indexing policy

- Sections or routes that must be `noindex` (e.g. thank-you pages, internal search): To be confirmed; apply the global project standards until specified.
- URL parameters that exist (filters, sorting, pagination, tracking) and how each is handled: To be confirmed; do not create parameter rules without confirming the site's functionality.
- Human-readable HTML sitemap page wanted: To be confirmed
- AI crawler policy (e.g. GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot): To be confirmed

## 7. Redirects

- Old URL → new URL table (or link to file). Only permanent moves: No redirect list supplied; `none` until existing URLs and any permanent moves are verified.

## 8. Business and entity data (for schema and contact pages)

Use only verified facts.

- Entity type: Organization (online retail and wholesale business); confirm the most appropriate schema type before implementation. **(blocking for schema)**
- Logo file path (square-friendly, at least 112×112 px): Supplied logo file: `Lakshmi Sarees logo.webp` (uploaded reference). Proposed project asset path: `/public/images/lakshmi-sarees-logo.webp` — copy the supplied logo there if this path is adopted. Confirm that a square-friendly logo asset is available for structured data.
- Phone, email: +91-8095274571; deepasoundarrajan@gmail.com
- Address(es) (exactly as displayed on the site): To be confirmed; no business address supplied
- Opening hours (only if reliable): To be confirmed
- Geo coordinates (only if verified): none supplied
- Official profiles for `sameAs` (only accounts owned by this entity): To be confirmed
- Founders / authors to model as `Person` (with profile URLs): To be confirmed; no founder name or profile URL supplied in this brief

## 9. Analytics, tracking and privacy

- Tools required by the business (GA4, GTM, Meta Pixel, Clarity, chat widget, etc.): To be confirmed
- Personal data collected (forms, accounts, newsletters) or `none`: To be confirmed based on the final forms, checkout and customer-account functionality
- Target user jurisdictions / markets **(blocking if tracking or personal-data collection is used)**: India (PAN India); confirm any additional markets before enabling tracking or personal-data collection.
- Applicable privacy/consent requirements, and how they were confirmed **(blocking if tracking or personal-data collection is used)**:
  - Confirmed by: To be confirmed by the business owner or an approved legal/privacy source
  - Requirements to implement (e.g. prior consent for analytics and advertising, Google Consent Mode v2, reject-all option, data-retention limits): To be confirmed; the AI agent must not decide which laws apply.
- Consent Management Platform (name) or `custom`: To be confirmed
- Privacy policy and cookie policy URLs: To be created/confirmed before launch if applicable

The AI agent implements these confirmed requirements. It does not decide which laws apply.

## 10. Security

- Authentication required anywhere: To be confirmed (e.g. customer accounts or admin access)
- Strict nonce-based CSP required: To be confirmed
- Bot protection for forms: To be confirmed; choose only after confirming the forms and deployment platform
- Rate limiting provider: To be confirmed

## 11. Forms and integrations

- Forms and where submissions go (email, CRM, sheet, webhook): Contact details supplied: deepasoundarrajan@gmail.com and +91-8095274571. Contact form requirements and submission destination are to be confirmed; do not assume that a form is already connected.
- Third-party embeds (YouTube, Maps, booking, payment): To be confirmed. Payment provider and checkout integration must be selected and verified before accepting online payments.

## 12. Accessibility and legal

- Accessibility conformance target (default: WCAG 2.2 AA): WCAG 2.2 AA (template default)
- Legal accessibility requirements that apply (e.g. EU European Accessibility Act, ADA, India RPwD Act): To be confirmed for the business and markets; do not make a legal determination by assumption.

## 13. Performance budgets (overrides of `02-PERFORMANCE.md` §16 defaults)

- Any overrides, with reason: None supplied; use the global project defaults.

## 14. Exceptions

Record every deliberate deviation from a global standard:

| Standard + section | Exception | Reason | Approved by |
|---|---|---|---|
| | | | |

---

## Business details supplied for this project

- Business name: Lakshmi Sarees
- Business model: Online saree retail and wholesale store
- Target location: PAN India
- Target customers: Women aged 20–45; brides; boutique owners; resellers; customers looking for function-wear sarees
- Product categories: Handloom sarees; cotton sarees; georgette sarees; designer sarees
- Contact phone: +91-8095274571
- Contact email: deepasoundarrajan@gmail.com
- Brand tagline shown in supplied logo: “Tradition Meets Elegance”

## Important implementation note

Do not invent prices, stock levels, fabric compositions, origin claims, delivery timelines, return policies, payment methods, customer reviews, business address, opening hours, founder details or social-media profiles. Ask the business owner for confirmation before publishing these details or using them in structured data.
