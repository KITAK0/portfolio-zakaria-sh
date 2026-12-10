# Decisions

A running log. New decisions are appended with a date and a one-line reason.

## 2026-12-10

| # | Decision | Reason |
| ---: | --- | --- |
| 1 | Keep the existing Vercel project and URL. | The production URL is a hard requirement, so no replacement project will be created. |
| 2 | Work on `redesign/pro-portfolio` before implementation rather than only at Phase 8. | Keeping `main` clean from the start avoids an unsafe late migration and accidental pushes. |
| 3 | Use React Router 8 framework mode with Vite 8 and prerender every public route. | It is React Router's official SSG path, keeps the existing Vite/React setup, provides route-level metadata and is supported on Vercel. |
| 4 | Do not migrate to Next.js. | A full framework migration adds risk without a product benefit for this static-first portfolio. |
| 5 | Do not use `vite-react-ssg`. | Its maintainers now recommend React Router 7+ built-in SSG for React Router projects. |
| 6 | Use TypeScript 6.0.3, not the latest TypeScript 7.0.2. | The latest `typescript-eslint` declares support below 6.1; TS 7 would leave the required lint stack unsupported. |
| 7 | Use Node 26 LTS and pnpm 12.28.0. | Both are current stable releases and Node 26 is available on Vercel. |
| 8 | Use `ssr: true` plus prerender rather than a pure static export. | Prerendering still produces real HTML, while the small runtime is needed for the contact action and non-prerendered 404 handling. |
| 9 | Use Resend behind a server-side resource route for contact mail. | It keeps the API key off the client and gives real success/error states; no fake `setSubmitted` confirmation. |
| 10 | Keep copy and data in one typed `src/content/site.ts`. | One auditable source of truth makes TODO tracking and EN/FR consistency possible. |
| 11 | Hide or clearly mark unverified proof points, KPIs, roles and testimonials. | The brief forbids invented metrics, clients, tools and job titles. |
| 12 | Use the warm “Strategist’s Desk” editorial direction with a single vermilion accent. | It differentiates the site from default dark/purple AI portfolios and fits a premium strategy studio. |
| 13 | Self-host Instrument Serif and Instrument Sans through Fontsource. | Removes a render-blocking third-party font request and gives control over subsetting and preload. |
| 14 | Implement separate English (`/`) and French (`/fr`) routes. | It allows real per-language metadata, canonical URLs and hreflang rather than a client-only translation toggle. |
| 15 | Use Resend with an environment key rather than a public form endpoint. | Secrets stay server-side and the API can validate the payload independently of the browser. |
| 16 | Preserve the existing real content and archive the old campaign work. | The brief requires reuse, not replacement, and the old work is real evidence. |
| 17 | Do not loosen Lighthouse or test thresholds to make a phase pass. | The requested budgets are acceptance criteria, not suggestions. |
| 18 | Show creative categories in card metadata instead of an overlay badge. | The badge covered campaign artwork, including real text and the documented Canva watermark, and duplicated the accessible name. |
| 19 | Hide lightbox arrow buttons on small screens while keeping swipe, keyboard and counter controls. | The arrows crowded the mobile image; swipe and keyboard remain fully functional and tested. |
| 20 | Gate Vercel Analytics and Speed Insights behind a build-time `__VERCEL__` flag. | They are only meaningful on Vercel; locally they produced console 404s and hurt Best Practices. |
| 21 | Preload the two self-hosted Latin font subsets. | Removes the last render-blocking font chain while keeping text stable during load. |
| 22 | Provide `llms.txt` and `Person` JSON-LD. | Lighthouse's newer agentic checks and richer search results both benefit from explicit, machine-readable identity data. |
| 23 | Keep the real 404 status via a loader-thrown response plus `ErrorBoundary`. | A rendered "not found" page must not return HTTP 200 for crawlers or users. |

## Pending decisions requiring owner input

- Final photo, CV PDF, real KPI definitions/values, project roles, results, testimonials.
- GA4 measurement ID and Resend key/addresses.
- WhatsApp and LinkedIn destinations.
- Permission to publish any additional website-list projects.
- Privacy/legal copy and business details.
- Disconnect the stale `portfolio-zakaria-sh` Vercel project from this repository; the production project is `portfolio-zakaria-sh-3z1z`.
