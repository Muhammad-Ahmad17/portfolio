# Muhammad Ahmad — portfolio

A one-page web résumé for a junior software engineering search, plus a feed of project posts. The previous animated site is preserved on `archive/portfolio-v1`. Empty placeholders stay in source behind `showPlaceholders` in `src/data/portfolio.ts` and are hidden on the live page.

## Stack

Vite, React 18, TypeScript. Styling is one stylesheet (`src/index.css`).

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
- `src/pages/Feed.tsx`, `src/data/feed.ts` — project posts
- `src/data` — person, academic, and freelance source data, composed in `portfolio.ts`
- `public/cv` — the main résumé (PDF)
- `old/` — retired résumés and the removed notes section, kept for reference

Older addresses (`/about`, `/work`, `/services`, `/contact`, `/academic/*`, `/freelance/*`) redirect to the matching section.
