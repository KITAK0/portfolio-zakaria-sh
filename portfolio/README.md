# Zakaria Souhar — Portfolio

A bilingual (English/French) portfolio for Zakaria Souhar, a strategic and digital marketer based in El Jadida, Morocco. Built with React Router 8 in framework mode and statically prerendered for fast, crawlable pages.

Live site: <https://portfolio-zakaria-sh-3z1z.vercel.app/>

## Stack

| Area      | Choice                                                            |
| --------- | ----------------------------------------------------------------- |
| Runtime   | Node 26, pnpm 12.28.0                                             |
| Framework | React 19 + React Router 8 (framework mode, SSR + prerender)       |
| Build     | Vite 8, TypeScript 6 (strict)                                     |
| Styling   | Tailwind CSS 4, Instrument Serif / Instrument Sans via Fontsource |
| Motion    | Motion (accessible, reduced-motion aware)                         |
| Forms     | React Hook Form + Zod                                             |
| Mail      | Resend behind `/api/contact`                                      |
| Tests     | Vitest + Testing Library, Playwright + axe-core, Lighthouse CI    |
| Images    | Sharp pipeline → AVIF/WebP at 480/800/1080 + blur placeholders    |

## Getting started

```bash
pnpm install
pnpm dev
```

`predev` optimises images and generates the SEO files automatically.

### Environment

Create `.env.local` for the contact form:

```dotenv
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=sh.kzakaria98@gmail.com
CONTACT_FROM_EMAIL=contact@your-verified-domain.com
```

The form reports a real error when these are absent; it never shows a fake success state.

### Scripts

| Command                | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `pnpm dev`             | Optimise assets, generate SEO files, start the dev server            |
| `pnpm build`           | Optimise images, generate SEO/OG assets, build, check bundle budgets |
| `pnpm start`           | Serve the Vercel build output locally                                |
| `pnpm validate`        | Typecheck, lint, unit tests and production build                     |
| `pnpm test:e2e`        | Playwright suite (responsiveness, lightbox, axe, CLS, 404)           |
| `pnpm lighthouse`      | Lighthouse CI against `127.0.0.1:4173`                               |
| `pnpm optimize:images` | Regenerate derivative images and blur manifests                      |
| `pnpm generate:seo`    | Regenerate `robots.txt`, `sitemap.xml`, `site.webmanifest`           |
| `pnpm generate:og`     | Regenerate `public/og-image.png`                                     |

`pnpm build` writes to `build/client` and `build/server`. Set `PORT=4173 pnpm start` before e2e or Lighthouse runs.

## Content

All copy, case-study data, image metadata and every unverified claim live in `src/content/site.ts`.

Use `confirmed(value)` for verified facts and `pending("question")` for anything awaiting owner confirmation. Pending claims render as muted `TODO:` notes and are never shown as facts. Do not invent metrics, clients, testimonials, tools or job titles.

The seven MorHolidays creatives are typed in `creatives`, with EN/FR alt text and explicit categories. Originals stay untouched in `design-sources/creatives/`.

## Project structure

```
src/
  content/site.ts        # typed content source of truth
  components/
    layout/              # header, footer, shell
    sections/            # hero, work, gallery, services, process, about, contact
    pages/               # case-study layout
    ui/                  # small primitives
  routes/                # `/`, `/fr`, case studies, 404, `/api/contact`
  lib/                   # SEO, helpers
scripts/                 # image pipeline, SEO/OG generation, local server, bundle check
tests/e2e/               # Playwright specs
docs/                    # baseline audit and Lighthouse reports
```

## Deployment

The site deploys to the existing Vercel project so the production URL stays unchanged. `@vercel/react-router` handles build output. Do not rename or recreate the Vercel project.

## Known placeholders

See `DECISIONS.md` and the final handoff report for the full TODO list: CV refresh, project roles, verified results, testimonials, GA4 ID, WhatsApp, LinkedIn and confirmed public email. The Dubai creative (`morholidays-dubai-8-jours.jpg`) contains a visible Canva watermark and is intentionally displayed uncropped and unedited.
