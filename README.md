# Hypnotherapy Demo

One-page Astro site for a hypnotherapy practice. Design: Concept 02 — Clinical Calm (white + navy + slate, Manrope).

## Run locally

```bash
cd hypnotherapy-demo
npm install
npm run dev
```

Open http://localhost:4321

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/pages/index.astro` — single page, imports all sections
- `src/components/` — Header, Hero, About, Approach, HelpWith, Process, Contact, Footer
- `src/layouts/Layout.astro` — base HTML, Manrope font, SEO meta
- `src/styles/global.css` — design tokens (CSS variables)
- `src/styles/[component].css` — per-component styling

## Editing content

All copy lives directly inside each component file in `src/components/`. Edit the markup, save, refresh. No CMS.

## Sections (anchors)

`#about` · `#approach` · `#help-with` · `#process` · `#contact`
