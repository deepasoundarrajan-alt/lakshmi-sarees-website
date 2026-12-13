# 05 — Accessibility Standard

> Version 1.0 · Verified against WCAG 2.2 (W3C Recommendation) — 2026-09-23.
> Conformance target: **WCAG 2.2 Level AA** unless `PROJECT.md` §12 sets a higher target.
> Legal requirements vary by market (e.g. EU European Accessibility Act, US ADA, India RPwD Act); `PROJECT.md` §12 lists which apply.

## 1. Semantic structure and landmarks

- Use native HTML before ARIA.
- Every page has exactly one `<main id="main">`, plus `<header>`, `<nav>` (with `aria-label` when there are several), and `<footer>`.
- DOM order matches visual reading order. Do not reorder with CSS in ways that change meaning.
- First focusable element: a **skip link** ("Skip to main content") pointing to `#main`, visible on focus.
- `<html lang>` is set from `PROJECT.md` §4. Content in another language uses a `lang` attribute on its element.

## 2. Headings (owner of heading rules)

- Library convention (not a WCAG requirement): one clear, visible `<h1>` for the page's primary topic.
- Organise subsequent headings according to the document hierarchy. Avoid skipped heading ranks (`h2` → `h4`) where practical; the heading structure MUST remain semantically understandable to assistive technologies (WCAG 1.3.1, 2.4.6).
- Heading level reflects structure, never visual size. Style with classes.
- No empty headings. Do not use headings for decorative text, taglines or card labels that do not start a section.

## 3. Images and non-text content (owner of alt-text rules)

- Meaningful image: `alt` describes what the image communicates in context, concisely.
- Decorative image: `alt=""`. Decorative inline SVG: `aria-hidden="true"` and `focusable="false"`.
- Image inside a link with no other text: `alt` describes the link destination.
- Do not repeat adjacent visible text in `alt`. Do not start with "image of". Never keyword-stuff.
- Complex images (charts, infographics) have a text alternative nearby.
- Icons that convey meaning without visible text get an accessible name on their control (§4).

## 4. Links and buttons

- Links navigate (`<a href>` via `next/link`). Buttons act (`<button type="button">`). Never a `<div>` or `<span>` with `onClick`.
- Every control has an accessible name. **Icon-only links and buttons** (social icons, hamburger, close, carousel arrows, search) MUST have an `aria-label` or visually hidden text.
- Link text makes sense in context. Repeated "Read more" links carry a unique accessible name (e.g. visually hidden article title).
- Links in body text are distinguishable by more than colour (underline by default).
- Current page in navigation: `aria-current="page"`.
- Links that open a new tab indicate it (visible icon with text alternative).

## 5. Keyboard

- Every interactive function works with the keyboard alone.
- Focus order is logical. No positive `tabindex`.
- No keyboard traps (except within an open modal, where focus is intentionally contained).
- Menus, dropdowns and dialogs close with Escape and return focus to their trigger.

## 6. Focus

- Every keyboard-focusable element MUST have a clearly visible focus indicator (WCAG 2.4.7), styled with `:focus-visible`.
- The focus indicator MUST have at least 3:1 contrast against adjacent colours. W3C's Understanding document for 1.4.11 Non-text Contrast applies this to author-styled focus indicators; this library requires it for every indicator. (The size requirements of 2.4.13 Focus Appearance are AAA and optional; a solid outline at least 2 CSS px thick satisfies them and is the recommended default.)
- Never remove outlines without an equally visible replacement.
- **Focus not obscured (2.4.11):** sticky headers, cookie banners and chat widgets must not cover the focused element. Set `scroll-padding-top` equal to the sticky header height.

## 7. Forms

- Every input has a visible `<label>` associated by `for`/`id`. Placeholder text is not a label.
- Related controls (radio groups, checkbox sets) use `<fieldset>` and `<legend>`.
- Correct `type` (`email`, `tel`, `url`, `number`) and `autocomplete` attributes for personal data (`name`, `email`, `tel`, `street-address`, …).
- Required fields: `required` attribute plus a visible indicator explained once.
- Errors: text message next to the field, linked with `aria-describedby`; field marked `aria-invalid="true"`; not communicated by colour alone. On submit with errors, move focus to the first invalid field or an error summary.
- Success and error status messages are announced (`role="status"` or `aria-live="polite"`).
- **Redundant entry (3.3.7):** do not ask for the same information twice in one process unless necessary.
- **Accessible authentication (3.3.8):** no cognitive tests (puzzles, image selection CAPTCHAs) without an accessible alternative. Prefer invisible bot protection (honeypot, Cloudflare Turnstile).

## 8. ARIA

- Prefer native elements (`<button>`, `<details>`, `<dialog>`, `<nav>`).
- Only valid roles and attributes. No ARIA on elements where native semantics already apply.
- ARIA state matches reality: `aria-expanded` on disclosure/menu triggers, `aria-controls` where helpful, `aria-selected` on tabs, `aria-pressed` on toggles.
- An accessible name contains the visible label text (2.5.3).

## 9. Colour and contrast

- Text: at least 4.5:1; large text (≥ 24 px, or ≥ 18.66 px bold): at least 3:1.
- UI components and meaningful graphics: at least 3:1.
- Check default, hover, focus, active, disabled (where the text must be read), error and placeholder states, and text over images (use an overlay if needed).
- Never use colour alone to convey meaning.
- If `DESIGN.md` colours fail, report the conflict (`00-MASTER.md` §7); do not silently change brand colours.

## 10. Touch targets, zoom and reflow

- **Target size (2.5.8):** interactive targets at least 24×24 CSS px, or spaced so a 24 px circle around each does not overlap another. Primary mobile controls SHOULD be at least 44×44 px.
- Never set `maximum-scale=1` or `user-scalable=no`. (Next.js's default viewport is correct; do not override it.)
- Content reflows without horizontal scrolling at 320 px width and at 400 % zoom (except data tables, maps and code blocks, which scroll inside their own container).
- Text spacing can be increased (line height 1.5, paragraph spacing 2×) without content loss.
- **Dragging (2.5.7):** any drag interaction (sliders, carousels, reorderable lists) has a single-pointer alternative (buttons).

## 11. Motion

- Respect `prefers-reduced-motion: reduce`: disable non-essential animation, parallax and auto-advancing carousels.
- Anything that moves automatically for more than 5 seconds (carousels, marquees, background video) has a visible pause/stop control.
- Nothing flashes more than 3 times per second.
- Essential information never depends on animation.

## 12. Media

- Pre-recorded video with speech: captions. Audio-only content: transcript.
- No autoplaying audio.
- Media players have keyboard-accessible, labelled controls.

## 13. Dynamic UI and navigation

- Modals: use `<dialog>` (with `showModal()`) or an equivalent that sets `aria-modal`, moves focus in, contains focus, closes with Escape and returns focus to the trigger. Background is inert.
- Mobile menu toggles expose `aria-expanded` and `aria-controls`.
- Tabs follow the ARIA tabs pattern (arrow-key navigation) or are built as simple links/sections.
- Accordions: `<details>`/`<summary>` or buttons with `aria-expanded`.
- Client-side route changes: Next.js announces the new page title; ensure every page has a unique `<title>` and that focus is not lost (e.g. after a menu closes).
- **Consistent help (3.2.6):** help mechanisms (contact link, phone, chat) appear in the same relative place on every page.
- Cookie/consent banners are keyboard accessible, labelled, and do not trap focus or hide focused content.

## 14. Document

- Unique, descriptive `<title>` per page (`01-SEO-TECHNICAL.md` §4).
- Sensible reading order without CSS.
- Data tables use `<table>`, `<th>` with `scope`, and `<caption>` where helpful. No tables for layout.

## 15. QA (release gate)

Automated (every template):

1. Lighthouse Accessibility = 100.
2. axe DevTools (or `@axe-core/playwright` in CI): zero violations.

Manual (every template, every release):

3. Keyboard only: skip link, full navigation, menus, forms, dialogs; visible focus throughout; focus never hidden behind sticky elements.
4. Zoom to 200 % and 400 %; 320 px width: no horizontal scrolling, no lost content.
5. Forms: submit empty and invalid data; errors are announced, described and focus moves correctly.
6. Contrast of all states checked.
7. `prefers-reduced-motion` enabled: motion reduced, carousels stop.
8. Screen reader spot check (VoiceOver on Safari or NVDA on Chrome/Firefox): landmarks, headings list, link names, form labels, dialog behaviour.

An automated 100 does not prove accessibility; the manual checks are required.
