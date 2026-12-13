# DESIGN.md — Lakshmi Sarees

> Project design specification for the Lakshmi Sarees website. Page files choose layouts by name (`Layout: …`); section 6 defines the visual treatment and responsive behaviour for each layout.
> Brand colours are sampled from the supplied Lakshmi Sarees logo. Layout and visual-style observations are derived from the supplied seven-page Vastranand reference PDF only. The Airbnb-style `getdesign.md` sample is used only as a benchmark for documentation depth, not as a source of brand styling.

## 1. Brand direction

- **Personality:** traditional, graceful, elegant, welcoming, trustworthy.
- **Imagery style:** product-first saree photography with clear fabric, weave, border, pallu and blouse-detail visibility. Use real, high-resolution product images with consistent lighting and faithful colour reproduction. Lifestyle images may show a model wearing the saree in a restrained setting, but the garment must remain the visual focus. Use occasional documentary images of weaving, craftsmanship, fabric selection or the store to communicate provenance and personal service. Avoid generic stock imagery, artificial-looking fabric textures and heavy filters.
- **Visual direction:** an editorial saree-shopping experience. Give each major collection a clear heading and generous breathing room, then use compact, image-led product rows to make browsing efficient. Use subtle textile-inspired ornamental separators sparingly; do not let decoration compete with product photography. Use large promotional image panels for selected collections and occasions.
- **Motion:** minimal — subtle hover/focus feedback and restrained fades below the fold only. Product carousels may be swipeable, but must not auto-advance unexpectedly. Respect reduced-motion preferences. The hero image must not depend on an entrance animation.
- **Brand mark:** use the supplied Lakshmi Sarees logo artwork without recolouring, distorting or rebuilding it. Maintain clear space around the logo. On light backgrounds use the original logo asset; if a dark surface is introduced, use a separately approved logo variant rather than applying an unapproved filter.
- **Reference interpretation:** the supplied Vastranand screenshot shows a full-width split hero, compact multi-row product merchandising, alternating editorial collection bands, craft/occasion category tiles, image-led promotional panels, trust information, customer testimonials and a multi-column footer. Reuse these broad layout patterns, not its exact artwork, copy, branding or colour palette.

## 2. Colours

The supplied logo's principal wordmark colour is a deep burgundy, sampled at approximately `#810C1B`. The secondary ornamental colour is a warm antique gold, sampled at approximately `#BB7625`. The logo also contains lighter gold highlights; these are not promoted to separate interface tokens.

| Token | Value | Use |
|---|---|---|
| `primary` | `#810C1B` | Primary buttons, links, selected states, key brand accents and important headings |
| `primary-dark` | `#5A0713` | Button hover/pressed state, strong emphasis and optional dark brand panels |
| `accent` | `#BB7625` | Decorative rules, small ornamental details, non-text icons and restrained highlights; do not use for normal-size text on light backgrounds |
| `surface` | `#FFF9F2` | Warm, very light section surface for alternating editorial bands |
| `text` | `#292526` | Main body copy, headings and navigation on light surfaces |
| `muted` | `#625B5B` | Secondary copy, captions, product metadata and helper text |
| `border` | `#D8D3D0` | Card outlines, form borders and section dividers |
| `background` | `#FFFFFF` | Default page background and card surface |

### Contrast checks

Contrast ratios below use the WCAG relative-luminance calculation. All listed text combinations meet WCAG AA for normal text (minimum 4.5:1). The gold token is deliberately restricted to decorative/non-text use on light backgrounds because it does not meet the normal-text threshold.

| Foreground | Background | Contrast ratio | Result / intended use |
|---|---|---:|---|
| `text` `#292526` | `background` `#FFFFFF` | 15.14:1 | Pass — body and heading text |
| `muted` `#625B5B` | `background` `#FFFFFF` | 6.63:1 | Pass — secondary text |
| `primary` `#810C1B` | `background` `#FFFFFF` | 10.49:1 | Pass — links, text accents |
| `primary-dark` `#5A0713` | `background` `#FFFFFF` | 14.24:1 | Pass — strong text and dark button state |
| `text` `#292526` | `surface` `#FFF9F2` | 14.48:1 | Pass — text on warm section surface |
| `muted` `#625B5B` | `surface` `#FFF9F2` | 6.34:1 | Pass — metadata and secondary text |
| `primary` `#810C1B` | `surface` `#FFF9F2` | 10.03:1 | Pass — links and primary accents |
| White `#FFFFFF` | `primary` `#810C1B` | 10.49:1 | Pass — primary button label |
| White `#FFFFFF` | `primary-dark` `#5A0713` | 14.24:1 | Pass — hover/pressed button label |
| `accent` `#BB7625` | `background` `#FFFFFF` | 3.66:1 | Fail for normal text — decorative use only |
| `accent` `#BB7625` | `surface` `#FFF9F2` | 3.50:1 | Fail for normal text — decorative use only |

- Use white text on `primary` and `primary-dark` buttons. Do not place white text on the gold accent.
- Use `primary` or `text` instead of gold for text, prices, links or button labels.
- `border` is a structural token, not a text colour. Keep meaningful form boundaries visible and provide a stronger focus indicator than the resting border.
- If text is ever placed over photography, add a solid or sufficiently opaque light/dark text panel and verify the actual rendered contrast. Do not assume the image itself provides a compliant background.
- The logo's light cream canvas is not the default website background token; the page background remains white, with `surface` used as a restrained warm alternate band.

## 3. Typography

- **Heading font and weights:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), weights 500, 600 and 700. Use for H1–H3, collection titles, editorial statements and selected promotional headings. Its refined serif character complements the traditional saree category and the logo's formal lettering.
- **Body font and weights:** [Lato](https://fonts.google.com/specimen/Lato), weights 400, 500 and 700. Use for paragraphs, navigation, product names, prices, buttons, labels, forms and utility text. Keep body copy clear and practical.
- **Sizes (mobile → desktop):** H1 32 → 48 px · H2 26 → 36 px · H3 20 → 22 px · body 16 → 18 px · line height 1.6. Product titles 14–16 px; product prices 14–16 px; captions 12–13 px.
- **Hierarchy:** headings should feel editorial rather than oversized or heavy. Use Cormorant Garamond with moderate weights and comfortable line-height. Use Lato for dense product information so prices, variants and product names remain easy to scan.
- **Loaded with `next/font`** (`02-PERFORMANCE.md` §7). Maximum 2 families. Load only the required weights and use `font-display: swap`.
- **Fallbacks:** `Georgia, serif` for headings; `Arial, sans-serif` for body. Ensure layout remains stable when web fonts have not loaded.

## 4. Layout and spacing

- **Content max width:** 1200 px for standard content and product sections. Wide promotional/hero bands may span the viewport while their inner content aligns to the 1200 px container. Side padding 16 px mobile, 24 px tablet, 32 px desktop.
- **Section spacing:** target 56–64 px mobile and 80–96 px desktop for major editorial sections. Product collection rows may use 40–48 px mobile and 56–72 px desktop to maintain browsing density. Use consistent vertical rhythm; do not add a large gap between every product row.
- **Corner radius:** product images/cards 6–10 px; editorial promotional panels 4–8 px; buttons 4–6 px. Keep the geometry softly rounded but not pill-shaped. Circular icon controls may use 50% radius.
- **Grid gap:** 12–16 px mobile, 16–20 px tablet, 20–24 px desktop. Product-card gaps should be compact enough to show several products at once.
- **Hero proportions:** desktop split layout, approximately 50/50 or 48/52 between text and image. The image should be large and crop intentionally. Mobile stacks text first and image second; use a concise heading and one primary action.
- **Section bands:** alternate `background` white and `surface` warm off-white. Use decorative textile-inspired divider strips only at selected transitions, not after every section.
- **Product grid:** 2 columns on narrow mobile, 2–3 on larger mobile/tablet and 4–5 on desktop depending on card width and image aspect ratio. Keep image dimensions consistent within each row.
- **Image proportions:** product/model cards generally portrait 3:4 or 4:5. Wide campaign panels use landscape ratios around 16:7 to 16:9. Craft/category tiles may use square or custom ornamental crops, provided the image remains legible on mobile.

## 5. Components

- **Primary button:** `primary` background, white text, 48 px minimum height, 4–6 px radius, Lato 14–16 px at weight 700. Use concise action labels. Hover/pressed state uses `primary-dark`; provide a visible keyboard focus ring. Avoid oversized pill buttons.
- **Secondary button:** transparent or white background, `primary` text and 1 px `primary` outline, same minimum height and radius as the primary button. On hover, use a very light `surface` fill.
- **Text link:** `primary` colour with a clear underline on hover and visible keyboard focus. Do not use gold as a text-link colour.
- **Card:** white background, 1 px `border`, 6–10 px radius, minimal or no resting shadow. Product cards are image-first; product title, optional rating/variant detail and price sit below the image. Keep card padding compact (8–12 px around product metadata). Align action controls consistently.
- **Section header:** H2 + optional intro text, left-aligned for product/collection rows as in the reference. Editorial story sections may use a centred heading. Keep intro width around 640–720 px. Include a text-style “View all” link or a compact secondary button where needed.
- **Product image controls:** optional wishlist/favourite icon positioned over the image with a clear hit area; badges such as “New” or “Bestseller” use small high-contrast labels and must not obscure the garment.
- **Price treatment:** price in `text` or `primary`, with sale/compare-at price secondary and clearly distinguished. Do not use `accent` for small text unless contrast is rechecked against its exact surface.
- **Decorative dividers:** thin rules or restrained textile-inspired ornamental patterns using the logo's gold as a non-text graphic accent. Use sparingly and never as a substitute for semantic section spacing.
- **Forms:** visible labels, 48 px minimum control height, white field background, 1 px `border`, 4–6 px radius. Focus state uses a 2 px `primary` outline or equivalent high-contrast indicator. Error text must use a tested dark red and be paired with a textual error message, not colour alone.
- **Other components this site needs:** product filters and sort controls; collection/category tiles; review cards; FAQ accordion; quantity/variant selectors; wishlist control; delivery/return reassurance items; WhatsApp/contact CTA if confirmed by the business; image gallery with thumbnails; cart and checkout feedback. Use clear labels and keyboard-operable controls. TODO(PROJECT): confirm whether wishlist, customer accounts, product ratings, WhatsApp ordering and online checkout are in the actual build scope.

## 6. Section layouts

Page files reference these names exactly. Keep only the layouts used by the website. The supplied reference is a homepage screenshot set, not a complete page inventory; the layouts below cover the sections visible in that reference and the standard layouts in this project template. Confirm the final page-by-page section inventory before implementation.

### Hero
- Desktop: full-width split composition. Place the main H1, one short supporting sentence and primary CTA in one half; place a large campaign, saree or craftsmanship image in the other half. Align content vertically to the image centre. Use a calm, uncluttered text area and avoid placing text directly over a busy image.
- Image position: image on the right and text on the left as the default. Reverse only when a specific campaign image composition requires it.
- Mobile: stack text first, then image. Keep the H1 to a few lines, use a full-width or comfortably sized CTA, and avoid excessive hero height.
- The hero heading is the page's only H1. The image is the likely LCP element: no entrance animation, not lazy-loaded. Supply responsive image sizes and explicit dimensions.

### Image + content
- Two columns: image and content (heading, text, optional list and button). Use a balanced split, with image occupying approximately 50–55% of the row. The reference uses both documentary craft photography and store/customer imagery.
- Alternate image placement across successive editorial blocks only when it improves rhythm; keep text alignment and content width consistent.
- Mobile: stack image first, then content. Use a full-width image with a controlled aspect ratio; maintain a clear gap before the heading and copy.

### Card grid — N cards
- Section header, product/category cards, optional “View all” action aligned to the opposite side of the heading or placed below on mobile.
- Product grid: portrait image first, then product name, optional rating/short descriptor and price. Keep all cards in a row aligned; do not force long names into fixed-height clipping.
- Category grid: image-led tiles with short category labels. Use consistent crops and avoid placing essential labels in low-contrast areas of photography.
- Columns: 2 mobile, 2–3 tablet and 4–5 desktop depending on available width. Horizontal swipe may be used for a curated product rail, with visible affordance and accessible previous/next controls. Do not hide all products behind an inaccessible carousel.

### Review carousel
- Use genuine customer reviews only. Each card contains the review text, reviewer name (where permission is available), optional customer image and rating only when verified.
- Desktop: show 3–4 review cards in a row. Mobile: show 1 card at a time with swipe and labelled previous/next controls.
- No automatic advance. If there are no genuine reviews, hide the section rather than inventing testimonials or ratings.

### Contact + map + CTA
- Contact details and primary contact actions on one side, map on the other only if a verified physical business address and map destination are supplied.
- The provided reference shows contact information in the footer but does not show a map in the captured pages. Do not fabricate a map, address, phone number or opening hours.
- Mobile: contact details and CTA first; map below as a click-to-load placeholder with a fixed aspect ratio.
- TODO(PROJECT): provide the approved store address, phone/WhatsApp number, email, opening hours and map link if this section is required.

### FAQ
- Use a clean accordion list with question text in Lato 500/700 and answers in Lato 400. Separate rows with a 1 px `border` divider. Use a clear expand/collapse icon and generous touch spacing.
- The reference includes a long-form SEO/content accordion near the lower part of the homepage. Reuse the restrained, full-width accordion treatment for genuine FAQs or useful saree-care/shopping information; do not use it to hide essential product or policy information.
- Mobile: one column, full-width tap targets, readable answer line length. One question open at a time is optional; preserve keyboard and screen-reader semantics.

### CTA band
- Full-width `primary` background, white heading and button centred. Use `primary-dark` for hover/pressed button state and ensure any secondary action remains distinguishable.
- Keep copy short and action-oriented. Use the gold token only for a small decorative line or ornament, not for text.
- Mobile: stack heading and button, with 16–24 px inner padding and a full-width CTA if appropriate.

### Promotional image panels
- Wide campaign banners for featured collections or brand stories. Use original campaign photography/illustration with a clear focal point and concise embedded text only when that text is part of the supplied campaign artwork.
- Desktop: two panels may sit side-by-side with equal visual weight; a single featured campaign may span the content width. Use consistent crop and restrained framing.
- Mobile: stack panels vertically or use a swipeable panel rail. Ensure text and CTA are available as HTML rather than only baked into the image.

### Watch & shop / video shopping
- A horizontal rail of video thumbnails with a portrait-first frame, concise product/video title and optional product reference. The reference uses video cards as a distinct shopping discovery section.
- Desktop: show several cards across with a visible next control. Mobile: swipe horizontally with an obvious partial next card. Do not autoplay sound; provide captions or text context and accessible playback controls.
- TODO(PROJECT): confirm whether shoppable video content will be supplied and whether video playback is in scope.

### Shop by craft / category tiles
- A row or grid of distinct craft/category image tiles. Use consistent image treatment and short labels. A decorative arch or framed crop may be used as a visual motif, but avoid overly ornate borders that reduce the usable image area.
- Desktop: 4–6 tiles across depending on label length. Mobile: 2 columns or a horizontal swipe rail; labels remain readable without hover.

### Shop by occasion
- Use a campaign tile grid for occasion-based collections. The reference uses a multi-tile editorial mosaic; retain the principle of varied but aligned image panels, not its exact artwork.
- Desktop: 3 columns for primary occasions, with additional tiles in a second row as needed. Mobile: 1–2 columns depending on image legibility; maintain consistent gutters and make the full tile tappable.

### House edit / curated collection
- A row of curated collection tiles with strong lifestyle photography and a short category title. Use the same image ratio and label placement throughout the row.
- Desktop: 4–5 items visible. Mobile: 2 columns or horizontal scrolling with a clear next-item cue. Avoid clipping important garment details.

### Trust / service benefits strip
- A restrained band of 3–4 service benefits such as delivery, payment, returns or quality assurance only when those policies are confirmed.
- Use small line icons, concise labels and optional supporting text. Separate items with spacing or subtle dividers rather than heavy cards.
- Mobile: stack into 2 columns or a vertical list. Do not claim “free delivery”, “easy returns”, guarantees or delivery timelines without approved policy details.
- TODO(PROJECT): confirm the actual shipping, payment, return/exchange and quality-assurance promises.

### Stats band
- Use a simple editorial strip for verified business metrics only. Large serif numerals may sit above short Lato labels, with thin dividers between metrics.
- Do not invent customer counts, reseller counts, years in business or geographic coverage. If verified statistics are unavailable, omit this section.
- Mobile: stack metrics in 2 columns or vertically, preserving clear reading order.
- TODO(PROJECT): supply verified metrics if a statistics section is wanted.

### Other layouts
- TODO(PROJECT): confirm the full page section inventory. The supplied Vastranand PDF shows a homepage-style sequence; it does not establish which of these sections belong on the Lakshmi Sarees homepage, category pages, product detail pages, About page or contact page.
- Potential additional layout for product detail pages: image gallery on one side and product title, price, available variants, quantity, delivery information and add-to-cart/contact action on the other. Mobile should place the gallery first and keep the purchase action easy to reach. Confirm the actual commerce functionality before implementation.

## 7. Header and footer

- **Header:** clean light background, logo on the left or centred depending on available desktop width, primary navigation across the middle and utility actions (search, account, wishlist, cart/contact) on the right only if those features exist. Keep the logo at a legible size and do not crowd it with navigation.
- **Navigation:** use Lato 500/700, 13–15 px, with clear active and hover states. Use `text` for default navigation and `primary` for active emphasis. A thin `border` divider may separate the header from the page.
- **Sticky:** not specified by the supplied reference as a confirmed requirement. Recommended: non-sticky by default; if a sticky header is implemented, keep it compact and ensure it does not obscure anchor targets. TODO(PROJECT): confirm sticky-header preference.
- **Mobile header:** logo, menu button and one priority action (search or contact) visible. Place remaining navigation and utilities in an accessible menu/drawer. Menu controls must have accessible names and at least 44×44 px hit areas.
- **Footer background:** `surface` (`#FFF9F2`) or white. Use `text` for headings and `muted` for secondary links; maintain the same contrast rules as the rest of the site.
- **Footer columns:** suggested groups are Shop/Collections, Customer Help, About Lakshmi Sarees and Contact. Include only real destinations and verified contact information. Add social links only for active official accounts.
- **Bottom row:** copyright, privacy policy, terms and any required legal links. Payment/shipping badges only if they reflect supported services. On mobile, stack columns and legal links into a single readable flow.
- TODO(PROJECT): confirm final navigation labels, page URLs, social profiles, legal pages and business contact details.

## 8. References

- **Visual reference:** uploaded `screencapture-vastranand-in-2026-12-11-14_37_53.pdf` (7 pages). The captured pages were viewable and reviewed; no inaccessible reference link was supplied.
- **Pages 1–2:** split hero with text and large image; product collection rows; paired promotional panels; video-shopping rail; alternating collection bands; craft/category tiles.
- **Pages 3–5:** occasion-led campaign grid; curated collection tiles; image-led video-call promotion; more product rails; service-benefit strip; alternating image-and-copy brand story; store/craft imagery.
- **Pages 6–7:** customer review cards, metric strip, long-form accordion content, product recommendations and a multi-column footer with contact and store information.
- **Reference consistency:** the supplied PDF presents one coherent visual system across its pages. Use its section sequencing, product merchandising density, photography-led cards, editorial bands, split-content blocks and responsive-friendly carousel concepts as style guidance.
- **Colour boundary:** do not copy the reference website's palette. All project colour tokens are derived from the Lakshmi Sarees logo and the neutral palette specified in §2.
- **Sample boundary:** `Pasted text.txt` / `getdesign.md` is treated only as a writing-depth example. None of its Airbnb brand colours, fonts, components or identity are used.
- **Logo source:** uploaded `Lakshmi Sarees logo.webp`. The dominant burgundy is sampled at approximately `#810C1B`; the secondary antique gold is sampled at approximately `#BB7625`. These are representative sampled logo colours; image antialiasing and gradients naturally create nearby shades.
- **TODO(PROJECT) summary:**
  1. Confirm the complete page-by-page section inventory and which optional layouts are actually used.
  2. Confirm whether wishlist, customer accounts, product ratings, WhatsApp ordering and online checkout are in scope.
  3. Supply approved store address, phone/WhatsApp, email, opening hours and map URL if contact/map content is required.
  4. Confirm shoppable video availability and playback requirements.
  5. Confirm shipping, payment, return/exchange and quality-assurance policies before publishing trust claims.
  6. Supply verified business statistics if a stats band is required.
  7. Confirm sticky-header preference, final navigation labels, page URLs, social profiles and legal-page destinations.
