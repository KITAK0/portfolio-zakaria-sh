# Handoff report — portfolio redesign

Date: 10 December 2026
Branch: `redesign/pro-portfolio`
App: `/portfolio`
Live URL (unchanged): <https://portfolio-zakaria-sh-3z1z.vercel.app/>

## 1. What changed, phase by phase

### Phase 0 — Audit and plan

- Captured the pre-redesign site, Lighthouse baseline, screenshots and content inventory in `docs/baseline/`.
- Wrote `PLAN.md` and `DECISIONS.md`.
- Established the “Strategist’s Desk” direction: warm paper, ink, one vermilion accent, Instrument Serif/Sans.

### Phase 1 — Foundation and migration

- Moved from npm to pnpm 12.28.0 with a committed `pnpm-lock.yaml` and `packageManager`.
- Upgraded to React 19, React Router 8 framework mode, Vite 8 and strict TypeScript 6.
- Added lint, format, typecheck, unit-test and bundle-budget gates.
- Configured the Vercel preset without renaming or recreating the project.
- Preserved all real content in one typed source: `src/content/site.ts`.

### Phase 2 — Design and content system

- Rebuilt the home page: hero, selected work, creative gallery, services, process, about, campaign archive, websites and contact.
- Built the bilingual `/` and `/fr` routes with real per-language copy, canonical URLs and `hreflang`.
- Added the confirmed/pending claim model so unverified facts never render as facts.
- Added the MorHolidays case study (EN/FR) with the Rio/São Paulo creative as cover.
- Added a real 404 route with a true 404 status.
- Published the seven MorHolidays destination creatives for Spain, Brazil and Dubai.

### Phase 3 — Creative gallery and interaction

- Built an editorial masonry/bento gallery with category filters.
- Fixed aspect ratios, responsive `sizes`, AVIF/WebP `srcset`, lazy loading, blur placeholders and explicit dimensions.
- Added an accessible Motion lightbox: focus trap, `Esc`, arrow keys, swipe on touch, caption, counter, `layoutId` transition and reduced-motion-safe hover.
- Removed decorative overlays that covered artwork (including the documented watermark).

### Phase 4 — SEO, mail and delivery

- Added prerendered HTML, metadata, Open Graph/Twitter image (`/og-image.png`, 1200×630), JSON-LD `Person`, sitemap, robots, webmanifest and `llms.txt`.
- Added Resend behind `/api/contact` with Zod validation and honest error states.
- Added GitHub Actions CI (lint, typecheck, unit, build, Playwright on Chromium/Firefox/WebKit).
- Added `scripts/serve.ts` for local production runs against the nested Vercel server bundle.
- Added OG generation and Lighthouse CI configuration with enforced thresholds.

## 2. Lighthouse

Baseline (production, mobile, 10 Dec 2026):

| Category | Score |
| --- | ---: |
| Performance | 74 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 92 |

| Metric | Baseline |
| --- | ---: |
| FCP | 2.0 s |
| LCP | 7.4 s |
| TBT | 80 ms |
| CLS | 0 |
| Total weight | 2,251 KiB |

After (local production build, Lighthouse CI, mobile, median of 3 runs per URL):

| Category | `/` | `/fr` |
| --- | ---: | ---: |
| Performance | **100** | **100** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |

| Metric | `/` | `/fr` |
| --- | ---: | ---: |
| FCP | 0.9 s | 1.1 s |
| LCP | 0.9 s | 1.1 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Total weight | 508 KiB | 509 KiB |

Reports: `docs/lighthouse-after/` (representative run per URL). Earlier runs measured up to 20–30 ms TBT and 0.043 CLS on `/fr`, still inside every gate.

## 3. Tests and gates

- `pnpm typecheck` — pass.
- `pnpm lint` — pass (`--max-warnings=0`).
- `pnpm test` — 7/7 unit tests pass (content integrity, image rendering, lightbox open/close/filter).
- `pnpm build` — pass; JS **254.3 kB gzip**, CSS **7.1 kB gzip** (budget 300 kB / 30 kB).
- Playwright Chromium + mobile Chromium — 16/16 pass locally: all seven images, keyboard lightbox open/navigate/close, close button, EN/FR axe, CLS < 0.05, both case studies, real 404.
- GitHub Actions CI — **passes** on the branch. The workflow now lives at the repository root (GitHub ignores `.github/workflows` inside `portfolio/`) and runs lint, typecheck, unit tests, build and Playwright on Chromium, Firefox, WebKit and mobile Chromium.
- Lighthouse CI — all assertions pass on `/` and `/fr`.

## 4. TODOs requiring owner confirmation

All of these render as muted `TODO:` notes, never as facts. Source: `src/content/site.ts`.

1. Latest CV PDF (a 545 KB `public/zakaria-souhar.pdf` exists but may be outdated).
2. Confirmed role on each creative.
3. Platform(s) and production year for each creative.
4. Verified results and measurement periods for the MorHolidays case study.
5. Live MorHolidays URL (the `.com` domain did not resolve during the audit).
6. Campaign period for MorHolidays.
7. Roles, periods and verified results for Italset, Chez Massimo and KH Global Tax Advisory case studies.
8. Published testimonials.
9. GA4 measurement ID.
10. WhatsApp number/link.
11. LinkedIn profile URL.
12. Confirmed public contact email (currently `sh.kzakaria98@gmail.com`).
13. Resend env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
14. Photo and any additional verified clients/tools.

## 5. Image watermark note

`design-sources/creatives/morholidays-dubai-8-jours.jpg` contains a visible Canva watermark. It is displayed uncropped, unblurred and unedited, as required.

No other creative in the set shows a watermark.

## 6. Deployment status and the failed check

- Branch `redesign/pro-portfolio` is pushed to `origin`; GitHub Actions CI passes on the latest commit, including Chromium, Firefox, WebKit and mobile Chromium.
- Create the PR here: <https://github.com/KITAK0/portfolio-zakaria-sh/pull/new/redesign/pro-portfolio>.
- The production Vercel project is **`portfolio-zakaria-sh-3z1z`**. It has built this branch successfully several times, e.g.:
  <https://portfolio-zakaria-sh-3z1z-h3ifainhz-kitak0s-projects.vercel.app>
  Previews are protected by Vercel SSO.
- Some later builds of the same project failed. A clean local Vercel simulation passes (Node 26, `pnpm install --frozen-lockfile`, `VERCEL=1 pnpm build`), and CI passes, so the source is deployable. The exact Vercel build error is not accessible without dashboard authentication.
- A second, stale Vercel project named `portfolio-zakaria-sh` is also connected to this repository. Its alias returns 404 and it fails every build. Disconnect or delete it in Vercel so it stops adding a failed check and consuming a build slot.
- **Fix steps:** open the production project’s failed deployment in the Vercel dashboard, read the build log, then disconnect the stale project and redeploy. If the log shows a build error, patch it from there.
- Production is still serving the previous build: <https://portfolio-zakaria-sh-3z1z.vercel.app/>. It updates when the branch is merged into `main`.

## 7. Blockers

- **Vercel build error not visible locally:** dashboard authentication is required to read the log. Provide the log excerpt or authorize the Vercel CLI.
- **Stale duplicate Vercel project:** source of an extra failing check. Disconnect it.
- **PR not opened:** `gh` CLI is not installed and no GitHub token is available locally. The branch is pushed and the pull-request URL above is ready.
- **Preview not visually verified:** the successful Vercel preview requires SSO login.
- **Contact mail inactive:** requires `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.

## 8. Production URL guarantee

The existing Vercel project and URL <https://portfolio-zakaria-sh-3z1z.vercel.app/> are preserved. No project was renamed or recreated. The production project built the latest branch commit successfully; merging `redesign/pro-portfolio` into `main` should redeploy the same project and URL.
