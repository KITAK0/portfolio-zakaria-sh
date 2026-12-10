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
- Playwright Chromium + mobile Chromium — 16/16 pass: all seven images, keyboard lightbox open/navigate/close, close button, EN/FR axe, CLS < 0.05, both case studies, real 404.
- Lighthouse CI — all assertions pass on `/` and `/fr`.

Firefox and WebKit are configured in Playwright and CI installs them, but were not installed in this local environment.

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

## 6. Deployment status

- Branch `redesign/pro-portfolio` is pushed to `origin`.
- Create the PR here: <https://github.com/KITAK0/portfolio-zakaria-sh/pull/new/redesign/pro-portfolio>.
- Vercel preview for the production project **built successfully at code commit `cd9b673`**:
  <https://portfolio-zakaria-sh-3z1z-hkpeqfrva-kitak0s-projects.vercel.app>
  It is protected by Vercel SSO, so the rendered pages could not be inspected without an account.
- Later docs-only and empty commits (`3d1234a`, `fe9d8d6`) failed to build on Vercel with no accessible logs. They do not change the application, so the successful `cd9b673` preview is the meaningful build; retry from the Vercel dashboard before merging.
- Production is still serving the previous build: <https://portfolio-zakaria-sh-3z1z.vercel.app/>.
- A second, stale Vercel project (`portfolio-zakaria-sh`) is also connected to this repository and fails every preview build. Its own alias returns 404 and it is not the production URL; disconnect it in Vercel to avoid duplicate failing checks.

## 7. Blockers

- **PR not opened:** `gh` CLI is not installed and no GitHub token is available locally. The branch is pushed and the pull-request URL above is ready.
- **Preview not visually verified:** the successful Vercel preview requires SSO login. Verify it in the Vercel dashboard, then merge to deploy the same production project.
- **Latest Vercel builds fail:** docs-only/empty commits fail on both connected projects while the code commit succeeded. No build logs are accessible without Vercel authentication; retry from the dashboard.
- **Stale duplicate Vercel project:** see above. Not the production project, but it produces a failing check on the branch.
- **Contact mail inactive:** requires `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
- **Local browser coverage:** Firefox/WebKit are not installed locally; CI installs and runs them.

## 8. Production URL guarantee

The existing Vercel project and URL <https://portfolio-zakaria-sh-3z1z.vercel.app/> are preserved. No project was renamed or recreated. The production project built this branch successfully at `cd9b673`; merging `redesign/pro-portfolio` into `main` should redeploy the same project and URL once the dashboard build issue is resolved.
