# Kaden Lee — Portfolio

A personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS. The site uses a dark, editorial visual style, with responsive layouts and scroll-reveal motion that respects reduced-motion preferences.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

- `src/app/(site)/page.tsx` — portfolio content and resume-based sections
- `src/components/Header` and `src/components/Footer` — shared site navigation
- `src/components/Common/ScrollRevealProvider.tsx` — accessible reveal-on-scroll behavior
- `src/styles/portfolio.css` — portfolio layout, gothic-inspired typography, and motion
- `src/styles/tailwind.css` — shared color tokens and utility styles

The public routes for the former AI-tool template redirect to the portfolio. The existing API and authentication code are retained but are not part of the portfolio experience.
