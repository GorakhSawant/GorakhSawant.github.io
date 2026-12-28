# Gorakh Sawant — Portfolio

Personal portfolio site for a SDET, built with **React 19, TypeScript, Vite, Tailwind CSS 4 and Motion**, and covered by **Playwright** end-to-end tests on desktop and mobile.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4173
npm run test:e2e   # Playwright tests (desktop + mobile)
```

## Edit content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): experience, projects, skills, education and contact links. Components read from it, so most updates never touch JSX.

## Structure

```
src/
  data/profile.ts       content
  components/           one file per section (Hero, Experience, Projects, ...)
  hooks/                active-section tracking, card spotlight
  index.css             palette (light + dark) and Tailwind theme
tests/
  portfolio.spec.ts     end-to-end tests
  screens.mjs           full-page screenshots for visual review
```

## Deploy

Push to `main` on GitHub and enable **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` runs the Playwright suite first and deploys only if it passes.

The build uses relative asset paths, so `dist/` also works on Netlify, Vercel or any static host as is.
