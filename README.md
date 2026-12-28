# okti.design

Personal portfolio and case studies of **Oktay Elipek**, Senior Product Designer based in Amsterdam.

Live site: [okti.design](https://okti.design)

## Case Studies

- **[Flowla](https://okti.design/work/flowla):** Building design foundations, Deal Pulse analytics, AutoPilot workflows, and REX AI for a B2B revenue platform.
- **[BtcTurk · Origon UI](https://okti.design/work/origon):** Multi-brand design system (37 components, 19 modules, 6 runtime modes) with scoped AI agent skills and Figma Code Connect.
- **[Tinyman](https://okti.design/work/tinyman):** Shared Figma component library built so a 5-person design team could work consistently across the Algorand DEX.
- **[Meld Gold](https://okti.design/work/meld-gold):** 6-role B2B web platform and native iOS retail trading app for tokenized gold, silver, and crypto.
- **[Originals Only](https://okti.design/work/originals-only):** NFT marketplace storefront, scheduled drops, and collection filtering for the Algorand ecosystem.

## AI-Readable Site Specs

This site is built to be clear for both people and AI agents:

- [`/DESIGN.md`](https://okti.design/DESIGN.md): Visual tokens, typography rules, spacing, and layout constraints.
- [`/SKILL.md`](https://okti.design/SKILL.md): Structured instructions for coding agents working in this repo.
- [`/llms.txt`](https://okti.design/llms.txt): Concise machine-readable index of experience, case studies, and links.

## Tech Stack

- **Framework:** [Astro 5](https://astro.build) (static output to `dist/`)
- **Styling:** Plain CSS with custom properties (`src/styles/global.css`), DM Sans + Newsreader typography
- **Motion:** [Motion](https://motion.dev) for subtle scroll reveals (respects `prefers-reduced-motion`)
- **Hosting:** Vercel

## Project Structure

```text
├── public/
│   ├── DESIGN.md           # Design system specification
│   ├── SKILL.md            # Agent skill guide
│   ├── llms.txt            # LLM-friendly site summary
│   ├── favicon.svg         # Monochrome OK monogram
│   └── work/               # Case study screenshots and assets
├── src/
│   ├── components/
│   │   └── SiteHeader.astro # Shared header, brand mark, and email copy toast
│   ├── data/
│   │   └── profile.ts      # Structured bio, case list, and experience timeline
│   ├── layouts/
│   │   └── Layout.astro    # Meta tags, Open Graph, JSON-LD, and fonts
│   ├── pages/
│   │   ├── index.astro     # Homepage
│   │   └── work/           # 5 dedicated case study pages
│   └── styles/
│       └── global.css      # Editorial layout, 2-column case grid, and components
└── package.json
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Build & Preview

```bash
npm run build
npm run preview
```

## Other Open Source

- **[SupaBack](https://github.com/oktayelipek/supaback):** Self-hosted automated backup tool built for Supabase free-tier users (Go, React, SQLite, Docker).

## Contact

- Email: `oktayelipek@gmail.com`
- LinkedIn: [linkedin.com/in/oktayelipek](https://www.linkedin.com/in/oktayelipek/)
- GitHub: [github.com/oktayelipek](https://github.com/oktayelipek)
- Medium: [medium.com/@oktayelipek](https://medium.com/@oktayelipek)
