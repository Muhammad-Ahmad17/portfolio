# Muhammad Ahmad — portfolio

A single-page academic homepage for a junior software engineering search, plus a short notes section. The previous design is preserved on the branch `archive/portfolio-v1`.

## Stack

Vite, React 18, TypeScript. Styling is one stylesheet (`src/index.css`). Notes are Markdown files rendered with `react-markdown`.

Tailwind CSS and framer-motion were removed with the old animated layout. They are not required for this page.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint
```

Deployed on Vercel as a single-page app (`vercel.json` rewrites every path to `index.html`).

## Layout

- `src/pages/Home.tsx` — the homepage
- `src/pages/Notes.tsx`, `src/pages/Note.tsx` — notes index and a single note
- `src/data` — person, academic, and freelance source data, composed in `portfolio.ts`
- `src/content/blogs` — Markdown notes
- `public/cv` — resume PDFs

Older addresses (`/about`, `/work`, `/services`, `/contact`, `/academic/*`, `/freelance/*`) redirect to the matching section.
