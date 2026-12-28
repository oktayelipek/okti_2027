# DESIGN.md (okti.design)

Design specification and agent ruleset for Oktay Elipek's personal portfolio.
Written so both human contributors and AI coding agents produce consistent, restrained UI.

---

## 1. Design Thesis

Calm editorial minimalism. Typography, spacing, and real product screenshots carry the page.
Every element must earn its place; anything decorative or redundant is removed.

## 2. Color Tokens

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#FAFAF9` | Page canvas (warm off-white paper) |
| `--ink` | `#171717` | Primary text, headings, primary links, brand mark |
| `--muted` | `#6E6D6A` | Secondary copy, role subtitles, descriptions |
| `--faint` | `#A3A29E` | Dates, metadata, subtle notes |
| `--line` | `#E7E5E4` | 1px hairline section and row dividers |
| `--hover` | `#F3F2EF` | Subtle hover surface |

Rule: Do not introduce accent gradients, glowing shadows, or colored pill badges. Color comes from real product screenshots.

## 3. Brand Mark & Typography

- Monochrome geometric `OK` monogram (`51x34 px` in header, `viewBox="0 0 575 384"`, `#171717` fill) and matching `/favicon.svg`.
- Body and UI copy use `DM Sans` (`15.5px`, line-height `1.68`).
- Editorial headlines and case titles use `Newsreader` (`clamp(27px, 3.6vw, 34px)` on homepage lead, `clamp(28px, 4vw, 38px)` on case titles).
- Dates and numeric metadata use tabular numerals (`font-variant-numeric: tabular-nums`).

## 4. Layout & Rhythm

- Unified container width: `max-width: 920px` across the homepage and all 5 case study pages, sharing `SiteHeader.astro` so navigation never shifts between routes.
- Page padding: `72px 24px 96px` on desktop, `36px 20px 64px` below `640px`.
- Homepage case studies stack in a single full-width column (`height: auto`, zero image cropping).
- Case study sections use a 2-column editorial grid (`240px` left heading, `1fr` body text, full-width `920px` media), collapsing to 1 column below `760px`.
- Case navigation uses breadcrumbs (`Work / Project`) at the top and a Prev/Next project pager at the bottom.

## 5. Interaction Principles

- Clicking email in the header or footer copies `oktayelipek@gmail.com` directly to clipboard with a bottom toast confirmation.
- Work screenshots open in a native `<dialog>` lightbox on click.
- Hover states stay restrained: `1px` darker border and at most `0 2px 8px rgba(23, 23, 23, 0.08)` shadow. No card scale or bounce transforms on hover.
- Scroll reveals use Motion (`4.56 kB` gzipped), respect `prefers-reduced-motion`, and keep all content visible without JavaScript.
- Long pages surface a floating back-to-top button after `420px` scroll.

## 6. Anti-Patterns (Do Not Generate)

- No glassmorphism, decorative gradients, or colored glows.
- No fake live widgets, abstract wireframe SVGs, or decorative animations.
- No marketing superlatives, em dashes, or generic AI copy (see `SKILL.md`).
