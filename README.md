# Igor Dummer — Portfolio

One-page CV / portfolio site for **Igor Dummer**, Fullstack Developer.

🔗 Live: https://igordummer.vercel.app

## Features

- **One-pager** with anchor navigation and smooth scroll
- **PT / EN** language toggle — all content is bilingual and persisted in `localStorage`
- **Dark / light** theme toggle, also persisted
- **Live project preview** — a real, scaled-down `<iframe>` of the deployed project
- Fully **responsive**, mobile-first
- SEO metadata + Open Graph
- Zero backend — contact is links only

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- `next/font` — Space Grotesk (display), Inter (body), JetBrains Mono (accents)
- Deployed on [Vercel](https://vercel.com/)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build
```

## Editing content

All text and data live in [`src/content/content.ts`](src/content/content.ts),
typed and localized as `{ pt, en }`. Editing the CV means editing that file —
no component changes needed.

- **Experience / education / skills** — arrays of typed entries
- **Projects** — each links to a live site rendered as an inline preview
- **Profile / contact** — name, title, location, email, GitHub, LinkedIn

## Project structure

```
src/
  app/           # layout, page, global styles + metadata
  components/    # Nav, Hero, Section, Experience, Skills, Projects, ...
  content/       # content.ts — single source of all copy/data
  i18n/          # LanguageContext (PT/EN)
  theme/         # ThemeContext (dark/light)
```

## License

Personal project. All rights reserved.
