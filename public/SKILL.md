---
name: okti-design-system
description: Design, UI, and human-writing standards for okti.design. Covers visual tokens, layout, no-slop-ui restraint, and Wikipedia Signs of AI writing rules.
---

# okti-design-system

Use this skill whenever editing pages, case studies, copy, or components in `okti.design`.

## Source of Truth

1. Read `public/DESIGN.md` for color tokens, typography, and spacing.
2. Keep shared profile and work metadata in `src/data/profile.ts`.
3. Keep the site static (`Astro 5`), fast, and free of unnecessary client JS.

## UI and Layout Rules (no-slop-ui)

- Unified `920px` page container across the homepage and all case study pages, using `SiteHeader.astro` so navigation never shifts between routes.
- Monochrome palette: warm paper (`#FAFAF9`) and charcoal ink (`#171717`). Do not add accent gradients, glassmorphism, glow effects, or decorative pills.
- Keep hover feedback restrained: subtle `1px` border darkening and at most `0 2px 8px rgba(23, 23, 23, 0.08)` shadow. Avoid card scale or bounce transforms on hover.
- Let real product screenshots carry the page. Always provide explicit `width`, `height`, and descriptive `alt` text (`CLS = 0`).
- Honor `prefers-reduced-motion` and keep all content readable without JavaScript.

## Writing Standard (Wikipedia: Signs of AI writing)

- Write in plain, direct, honest English. Prefer short sentences.
- Never use em dashes or en dashes.
- Avoid automatic rule-of-three lists ("A, B, and C").
- Do not use inline-header bold bullets ("- **Label:** explanation"). Write plain sentences or plain bullets.
- Avoid superficial "-ing" tails (", ensuring...", ", highlighting...", ", combining...").
- Avoid negative parallelisms ("It is not X, it is Y") and textbook filler.
- Never use AI buzzwords: seamless, robust, leverage, elevate, foster, holistic, pivotal, crucial, underscore, enhance, delve, landscape, testament, meaningful, compelling, align, resonate.

## Adding a Case Study

1. Save full-resolution screenshots under `public/work/<slug>/`.
2. Add the project entry in `src/data/profile.ts` and create `src/pages/work/<slug>.astro` using `SiteHeader`, breadcrumb (`Work / Project`), 2-column `.case-section` grid, and `.case-pager`.
3. Run `npm run build` and verify zero errors.
