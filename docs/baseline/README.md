# Baseline audit — 10 December 2026

Production URL: <https://portfolio-zakaria-sh-3z1z.vercel.app/>
Local app: `http://localhost:5173` (from `/portfolio`)

## Lighthouse (production, mobile)

Raw reports: [`lighthouse-live.report.html`](./lighthouse-live.report.html) and [`lighthouse-live.report.json`](./lighthouse-live.report.json).

| Category | Score |
| --- | ---: |
| Performance | **74** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **92** |
| Agentic browsing (informational only) | 50 |

| Metric | Value |
| --- | ---: |
| First Contentful Paint | 2.0 s |
| Largest Contentful Paint | **7.4 s** |
| Total Blocking Time | 80 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.0 s |
| Time to Interactive | 7.5 s |
| Total page weight | 2,251 KiB |

Important Lighthouse findings:

- `robots.txt` is invalid because the SPA rewrite returns `index.html` (18 syntax errors).
- No canonical link and no structured data.
- LCP is 7.4 s. Image delivery is estimated at 1,956 KiB of savings.
- Render-blocking requests are estimated at 1,050 ms.
- Images have no explicit dimensions (`unsized-images`).
- The initial HTML is a 925-byte shell with an empty `#root`; no text is available without JavaScript.

## Screenshots

Full-page captures at 375, 768, 1280 and 1920 px:

- Production: `live-375.png`, `live-768.png`, `live-1280.png`, `live-1920.png`
- Local working tree: `local-375.png`, `local-768.png`, `local-1280.png`, `local-1920.png`

Additional scrolled captures for visual reference:

- `live-375-scrolled.png`
- `live-1280-scrolled.png`

The full-page captures expose a second issue: every section below the hero is initially invisible because content is hidden until a Framer Motion `whileInView` observer fires. Full-page screenshots and non-interactive crawlers therefore see large blank areas. The production site's first viewport is the only reliably visible content.

Captures are 1x at the requested viewport width. Playwright used headless Chromium 1223 with the existing local browser cache.

## DOM and runtime audit

Raw reports: [`audit-report.json`](./audit-report.json) (production) and [`audit-report-local.json`](./audit-report-local.json) (working tree).

| Viewport | Source | HTTP | Text chars after JS | Console errors | Failed requests | Horizontal overflow |
| ---: | --- | ---: | ---: | ---: | ---: | --- |
| 375 | production | 200 | 2,134 | 0 | 0 | No |
| 768 | production | 200 | 2,178 | 0 | 0 | No |
| 1280 | production | 200 | 2,178 | 0 | 0 | No |
| 1920 | production | 200 | 2,178 | 0 | 0 | No |
| 375 | local | 200 | 2,919 | 0 | 0 | No |
| 768 | local | 200 | 2,963 | 0 | 0 | No |
| 1280 | local | 200 | 2,963 | 0 | 0 | No |
| 1920 | local | 200 | 2,963 | 0 | 0 | No |

The local working tree is ahead of production: it contains uncommitted Hero, Projects and Skills changes. Those changes are treated as existing user content and will be preserved during the redesign.

## Current stack

- Vite 6.4.1 (not Create React App)
- React 19.2.4 / React DOM 19.2.4
- React Router DOM 7.13.1, with only one route (`/`)
- Tailwind CSS 4.2.1 via `@tailwindcss/vite`
- Framer Motion 12.36.0
- Plain JavaScript/JSX; no TypeScript
- Google Fonts (Inter), network fetch at runtime
- `npm` / `package-lock.json`; no pnpm lockfile
- ESLint 9 flat config; 7 errors at baseline
- `vercel.json` rewrites every path, including `/robots.txt` and asset-like paths, to `index.html`

## Content inventory to preserve

- Name and positioning: Zakaria Souhar, Strategic & Digital Marketer
- Bio: strategic planning, content production and campaign execution for Moroccan and international brands
- Education: Master in Strategic and Digital Marketing, Université Internationale de Rabat (2022–2024); Licence in Business Management, FSJES El Jadida (2018–2020); preparatory classes PCSI, Errazi El Jadida (2016–2017)
- Languages: Arabic (native), French (fluent), English (fluent)
- Experience: Digital Marketing Intern at Omniscient Agency (2024); Founder of SOUHAR.AGENCY (2022); Financial Intern at FATHI MESSAGERIE (2021)
- Real campaign work currently shown: SANLAM Maroc, NOODY Maroc, MorHolidays, furniture e-commerce
- Real website list currently shown: ecristonhymne.com, nextshift.ai, italset.ma, chezmassimo.com, soleyoutdoor.com, excel-clean.ma, archibs.ma, nomad.surf, mabelka.com, dcarbonize.com
- Contact: `sh.kzakaria98@gmail.com`, `0613031413`, 79 Rue 1 Hay Erryad, El Jadida
- Existing CV: `public/zakaria-souhar.pdf`

## Dead code, duplication and dependency findings

- `src/App.css`, `src/components/ui/{badge,button,card}.jsx`, `src/lib/utils.js` and `src/assets/react.svg` are unused.
- `react-router-dom` is installed for a single-page app with one route; `lucide-react` and `clsx`/`tailwind-merge` are effectively unused.
- Duplicate assets exist in both `src/assets` and `public/assets`.
- Unused raw files include eleven WhatsApp screenshots, `hero.png`, `vite.svg`, and a 41 MB `v2_2.pdf`.
- All seven campaign images are 0.7–7.3 MB. `travel-promo.jpg` alone is 7.3 MB.
- Production JavaScript is 376.71 kB raw / 119.74 kB gzip; CSS is 33.42 kB / 6.28 kB gzip before image weight.
- `index.html` loads Google Fonts with render-blocking CSS and no preloaded font file.
- There is no test suite, typecheck step, title/description per route, sitemap, OG image, favicon set, manifest, consent handling or analytics setup.
- No `security headers`; current `vercel.json` only rewrites.

## Baseline gate result

The current site fails the requested production bar on initial HTML, LCP, image delivery, canonical/structured data, robots, type safety, tests and deployment hardening. It passes basic contrast and has no console errors in a clean load.
