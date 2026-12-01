# Oktay Elipek (`okti.design`)

Minimal static portfolio built with **Astro** (zero client JS bundle).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Project Files

- `src/data/profile.ts`: Work, experience, bio, links, and contact details.
- `src/pages/index.astro`: Page markup.
- `src/styles/global.css`: Typography, spacing, and print stylesheet.
- `public/DESIGN.md` and `public/SKILL.md`: Machine-readable design spec and agent skill file.
- `docs/`: CV and cover letter files (Markdown and PDF).

## Build & Deploy

```bash
npm run build
```

Deploys as a static site to Vercel (`dist/`).
