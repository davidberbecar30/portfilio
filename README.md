# David Berbecar — Portfolio

Personal portfolio site: projects, experience and contact info, styled as an
amber-on-black "LED departure board" — an interactive pixel-canvas background,
dot-matrix accents and cascading type.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · shadcn (componentry
`letter-cascade` + `pixel-canvas`, dotmatrix `dotm-square-4`) · framer-motion

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Where things live

- `src/data/content.ts` — all copy: projects, experience, skills, links. Edit here first.
- `src/components/site/` — page sections (nav, hero, ticker, projects, experience, skills, footer).
- `src/components/ui/` — the shadcn-installed visual components.
- `src/index.css` — theme tokens (colors, fonts, radius) and custom utilities.
- `public/David_Berbecar_Resume.pdf` — the downloadable résumé.
