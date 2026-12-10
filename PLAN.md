# Redesign plan — Zakaria Souhar portfolio

Status: **implementation complete on `redesign/pro-portfolio`; final deployment and owner confirmations pending.** Validation, Playwright, axe and Lighthouse gates pass locally.

Production target: <https://portfolio-zakaria-sh-3z1z.vercel.app/> (existing URL, existing Vercel project)
Repo: <https://github.com/KITAK0/portfolio-zakaria-sh> — app in `/portfolio`
Baseline evidence: [`docs/baseline/README.md`](./docs/baseline/README.md)

---

## 1. Audit summary

### What exists

A small Vite 6 + React 19 + Tailwind 4 single-page app in plain JavaScript. It has one route, a fixed dark visual style, no static rendering, no tests, no typecheck and no SEO infrastructure. The live site is deployed from this repository. The local working tree also contains uncommitted Hero, Projects and Skills edits that are not live yet.

The existing real content is usable and will be preserved: positioning, bio, education, languages, experience, campaign imagery, website list, contact details and CV. No title, client, metric, testimonial or tool will be invented.

### What is broken or risky

- **Crawler-visible HTML:** production HTML is a 925-byte shell; `#root` is empty. All text exists only after JavaScript.
- **LCP:** 7.4 s on mobile. Images alone contribute about 2 MB; one JPEG is 7.3 MB.
- **Content visibility:** `whileInView` hides every section until scrolled into view. Full-page captures and non-interactive clients see blank sections.
- **SEO:** invalid `robots.txt` because the catch-all rewrite returns HTML; no canonical, sitemap, JSON-LD, OG/Twitter cards, manifest or hreflang.
- **Tooling:** `package-lock.json`, no pnpm lockfile, no TypeScript, no tests, no CI; `pnpm lint` currently fails with 7 errors.
- **Dead weight:** unused `App.css`, shadcn-like UI files, `lib/utils.js`, React/Vite demo assets, duplicate images, an unused 41 MB PDF and eleven unused WhatsApp screenshots.
- **Resilience:** no security headers, no consent handling, no analytics, no form backend, no route-level 404.

### Baseline Lighthouse (production, mobile)

| Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 74 | 100 | 100 | 92 | 7.4 s | 0 | 80 ms |

The target is 95+ in all four categories, LCP < 2.0 s, CLS < 0.05 and INP < 200 ms.

---

## 2. Product direction

Positioning: **“Strategic & Digital Marketer”** — content strategy, brand development and digital advertising for Morocco, MENA and Europe.

Primary audience: recruiters, agency leads and clients who decide in under 30 seconds.

The site must answer, in order:

1. Who is this?
2. What does he do?
3. Can he prove it?
4. How do I start a conversation?

The site is also a live proof of marketing competence: fast initial HTML, strong SEO, clean analytics, persuasive copy and measurable CTAs. No vanity animation and no unverified claims.

---

## 3. Art direction — “The Strategist’s Desk”

A warm editorial system inspired by a high-end strategy studio, not a generic dark SaaS template.

**Visual language**

- Warm limestone/paper base, near-black ink and a single vermilion signal accent. No purple gradients.
- Editorial serif display paired with a precise sans. Huge, confident headline typography; small technical labels; hairline rules; index numbers; generous negative space.
- Asymmetric 12-column layout with deliberate offsets and wide margins.
- Work shown inside custom CSS laptop/phone frames, not stock mockup images.
- Fine grain/grid texture used sparingly, never as a tiled background that fights content.
- Case studies read like campaign field notes: context → challenge → strategy → execution → outcome.
- Dark mode is an “after hours” mode: near-black olive, warm off-white and the same signal accent.

**Typography**

- Display: Instrument Serif (self-hosted through `@fontsource`, Latin subset).
- Sans: Instrument Sans variable (self-hosted through `@fontsource-variable`, Latin subset).
- Fluid type scale built with `clamp()`, not fixed breakpoint jumps.

**Tokens**

- Palette: paper, surface, ink, muted, line, signal, signal-ink; semantic CSS variables for light and dark.
- One accent only: vermilion. It is used for focus, key CTAs, annotations and active states.
- Spacing: 4 px fine step with the main 8-point scale: 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128.
- Radius: 2 / 8 / 18 / pill.
- Shadows: three warm-tinted levels, plus a flat border treatment.
- Motion: short, purposeful; 160–600 ms; transform and opacity only.

**Quality rules**

- System theme by default; theme toggle persists; no flash of wrong theme.
- Every interactive target is at least 44 × 44 px.
- One primary CTA per viewport.
- Visible focus ring on all interactive elements.
- No layout shift from fonts, images or animations.
- Reduced motion disables Lenis, split text, parallax, cursor and non-essential transitions.
- Custom cursor only for `(pointer: fine)` and never for reduced-motion users.

---

## 4. Architecture decisions

### Framework and rendering

Use **React Router 8.5.4 framework mode on Vite 8.4.2**, with `ssr: true` and `prerender` for every public route. This is React Router’s official SSG path and produces full HTML at build time while keeping a small runtime only for the contact resource route and non-prerendered 404 responses.

Why not Next.js: the existing app is Vite/React and the required work is a redesign, not a framework migration. React Router keeps the migration smaller, gives official per-route `meta` and loaders, and is supported by Vercel’s React Router preset. Why not `vite-react-ssg`: its own README now recommends React Router 7+’s built-in SSG for React Router 7/8 projects.

The production HTML must contain the real page content, metadata and links before hydration. This will be verified with JavaScript disabled.

### TypeScript

TypeScript **6.0.3**, strict mode. TypeScript 7.0.2 is the current latest, but `typescript-eslint` 8.75.0 (latest) declares peer support `<6.1.0`; using TS 7 would make lint tooling unsupported. This is a deliberate compatibility pin, logged in `DECISIONS.md`. Revisit when `typescript-eslint` supports TS 7.

### Other stack

- Node **26 LTS** (`engines.node: 26.x`, `.nvmrc`), supported by Vercel.
- pnpm **12.28.0**, `packageManager` pinned; remove npm/yarn lockfiles.
- Tailwind CSS **4.3.5** with CSS-first tokens.
- shadcn/ui-style local components built on Radix primitives; only components actually used.
- lucide-react for icons.
- react-hook-form + Zod 4 for the contact form, with server-side validation.
- react-i18next 18 / i18next 27, EN default and FR routes.
- Motion 15 for UI/layout animation; GSAP 3.15.1 + ScrollTrigger + SplitText loaded lazily for scroll storytelling; Lenis 1.3.30 for smooth scrolling.
- Vercel Analytics + Speed Insights; GA4 behind consent.
- Resend through a React Router resource-route action for contact mail.
- Vitest + Testing Library, Playwright, axe-core, Lighthouse CI.

### Routes

| Route | Purpose |
| --- | --- |
| `/` | English home |
| `/fr` | French home |
| `/work/italset` | English Italset case study |
| `/work/chez-massimo` | English Chez Massimo case study |
| `/work/kh-global-tax-advisory` | English KH Global Tax Advisory case study |
| `/fr/work/italset` | French Italset case study |
| `/fr/work/chez-massimo` | French Chez Massimo case study |
| `/fr/work/kh-global-tax-advisory` | French KH case study |
| `/api/contact` | POST contact resource route |
| `*` | 404 |

Canonical/hreflang pairs are generated from the route table. The language toggle navigates between equivalent routes rather than mixing languages in one URL. All public pages are prerendered, including both languages.

### Content model

All editable copy and data lives in **`src/content/site.ts`** with explicit types:

- profile, positioning, bio, contact, social links, CV
- services, process steps, skills/tools, experience, education, languages
- proof points and KPIs with `confirmed` flags
- three case studies, each with client/industry/location/role/challenge/strategy/execution/results/live URL and localized EN/FR fields
- testimonials with an empty default
- analytics/legal configuration placeholders

Unverified values are `TODO:` strings and are either hidden or visibly labelled; they are never rendered as if real. A single `docs/TODO.md` generated from these markers will be included in the final report.

### Contact

- Client: react-hook-form + Zod, accessible errors, honeypot field and submit timing check.
- Server: `/api/contact` validates the same schema, rejects honeypot/bot traffic, sends via Resend when `RESEND_API_KEY` is configured.
- Success and failure states are explicit. With no key, the API returns a real configuration error; the UI never fakes a successful send.
- No secret is committed. `.env.example` documents all keys.

### Analytics and consent

- Vercel Analytics and Speed Insights are always available as privacy-friendly platform metrics.
- GA4 loads only after explicit consent, with Consent Mode defaults denied.
- Events: `cta_click`, `form_submit`, `case_study_view`, `cv_download`.
- Cookie banner stored in localStorage; preferences can be changed from the footer.
- If `VITE_GA4_ID` is absent, GA4 remains disabled without breaking the site.

### Deployment

- Existing Vercel project and URL are kept.
- Root Directory: `portfolio`; build: `pnpm build`; install: `pnpm install --frozen-lockfile`; Node 26.
- Vercel React Router preset, static prerender plus the contact function.
- Security headers and long-lived hashed-asset caching via `vercel.json`.
- No force-push to `main`. Work happens on `redesign/pro-portfolio`; PR and merge only after checks pass.

---

## 5. Page and funnel structure

1. **Header** — minimal sticky nav, active-section indicator, theme toggle, language toggle, “Let’s talk” CTA, accessible mobile sheet.
2. **Hero** — positioning line, one-sentence value proposition, primary “View my work”, secondary “Book a call” (WhatsApp only if confirmed), three factual proof markers plus optional verified numeric proof points.
3. **Selected work** — three large case-study cards with laptop/phone frames, client/industry/scope, one-line outcome, hover micro-interaction and case-study link.
4. **Services** — content strategy, brand development, digital advertising in an asymmetric bento grid.
5. **Results/KPI strip** — animated counters **only when real values are confirmed**; otherwise the section is omitted rather than filled with invented numbers.
6. **Process** — four steps: Diagnose, Position, Build, Measure.
7. **Tools and capabilities** — only tools and skills currently evidenced in the source content.
8. **About** — short story, education/languages, editorial portrait plate (photo optional), CV download.
9. **Testimonials** — hidden unless real quotes exist.
10. **Contact** — validated form, email, phone, location, WhatsApp/LinkedIn when confirmed.
11. **Footer** — navigation, legal/privacy, consent preferences, large closing CTA.
12. **404** — on-brand, useful links.
13. **Campaign archive / more web work** — preserve SANLAM, NOODY, MorHolidays, furniture and the existing website list without inventing outcomes.

---

## 6. Animation plan

- Preloader: under 1.2 s, skippable, once per session, reduced-motion bypass.
- Hero: split-text reveal after fonts are ready; content remains in the DOM and visible without JS.
- Sections: staggered reveals triggered once.
- Buttons: magnetic pull on fine pointers; no magnetic behavior on touch.
- Case-study images: subtle scroll parallax; no layout-triggering properties.
- Navigation: scroll-progress bar; active section via IntersectionObserver.
- Counters: animate only verified values.
- Route transitions: quick opacity/transform transition, with focus reset.
- Custom cursor: desktop fine pointer only.
- Lenis: smooth scrolling integrated with GSAP ScrollTrigger; entirely disabled for reduced motion.
- GSAP/, Lenis and custom-cursor code lazy-loaded after the critical path.
- Performance guardrails: transform/opacity only; no animation on LCP text before first paint; test on a throttled mobile profile.

---

## 7. Phase plan and gates

Each phase ends with `pnpm lint`, `pnpm typecheck`, `pnpm build`, relevant tests, and a conventional commit.

### Phase 0 — Audit and baseline (complete)

- Repo, stack, content and dead-code audit.
- Production + local screenshots at 375/768/1280/1920.
- Production Lighthouse report.
- Baseline report at `docs/baseline/README.md`.

**Gate:** baseline captured, plan written. Waiting for approval before implementation.

### Phase 1 — Tooling and foundation

- Create `redesign/pro-portfolio` before implementation so `main` stays clean.
- Remove npm lockfile, generate `pnpm-lock.yaml`, pin pnpm and Node.
- Upgrade React, Vite, Tailwind and supporting packages in small groups.
- Scaffold React Router framework mode, strict TypeScript, Tailwind 4 tokens.
- ESLint flat config, Prettier, `tsc --noEmit`, `.nvmrc`, `engines`, `.env.example`, `.gitignore`.
- Add scripts: lint, typecheck, build, test, test:e2e, lighthouse.
- Remove dead code and duplicate assets; keep originals until migration is verified.

**Gate:** app builds and lints; prerendered HTML contains real text with JS disabled; no regressions.

### Phase 2 — Architecture and content

- `src/components/{ui,sections,layout}`, `src/pages`, `src/content`, `src/lib`, `src/hooks`, `src/styles`.
- Typed `site.ts` as the single source of truth for all copy/data.
- Reusable primitives: button, link, input, label, select/field, sheet/dialog, accordion, tag, section heading, image/frame.
- Localized route helpers and metadata helpers.
- Remove unused UI files and duplicated imports.

**Gate:** no giant files, no inline-style soup, no duplicated content, no unused exports.

### Phase 3 — Design and UX

- Implement full light/dark token system and fluid type scale.
- Build the 10-section home page, case-study layout, 404, header/footer, mobile menu, theme/language controls.
- Self-host fonts with preload; no external font request.
- Build the contact form UI and all empty/hidden states.
- Add skip link, landmarks, focus management and 44 px targets.
- Verify at iPhone SE width through 4K.

**Gate:** full visual QA in both themes/languages, keyboard pass, no horizontal overflow, no placeholder value presented as fact.

### Phase 4 — Motion

- Implement Motion, GSAP/ScrollTrigger/SplitText and Lenis per the animation plan.
- Lazy-load all heavy animation code.
- Respect reduced motion everywhere.
- Measure LCP/INP before and after; remove anything that harms the budgets.

**Gate:** 60 fps target on a mid-range mobile profile; no CLS; reduced-motion path is fully usable.

### Phase 5 — Case studies and real screenshots

- Re-read each live site directly before writing content.
- Use headless Chromium at `deviceScaleFactor: 2`; dismiss cookie banners; capture desktop hero, mobile hero and full-page scroll.
- Optimize to AVIF/WebP with sharp at responsive widths; store in `public/work/`.
- Build laptop and phone CSS frames.
- Build `/work/:slug` for Italset, Chez Massimo and KH Global Tax Advisory with all required sections, live-site link and next-project link.
- Roles: explicit TODO checkboxes in `site.ts`; no claim is shown as confirmed until checked.
- Results: explicit TODO values; omitted or visibly marked unless confirmed.
- Verify all external links return 200.

**Gate:** three complete, accurate case studies in both languages; assets optimized; no invented facts.

### Phase 6 — SEO, analytics, performance, accessibility

- Static HTML with per-route title/description/canonical.
- OG/Twitter cards, generated 1200×630 OG image, favicons, manifest, sitemap, robots.
- JSON-LD: Person, WebSite, ProfessionalService.
- hreflang EN/FR and localized sitemap entries.
- Vercel Analytics/Speed Insights and consent-gated GA4 events.
- Responsive AVIF/WebP images, srcset, lazy loading, font preload, hero preload.
- Code splitting and a bundle-size check.
- CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, asset caching.
- WCAG 2.2 AA audit and fixes.

**Gate:** Lighthouse mobile 95+ in all four categories; LCP < 2.0 s, CLS < 0.05, INP < 200 ms; zero serious/critical axe issues.

### Phase 7 — Testing

- Vitest + Testing Library: content model, i18n, theme, nav, form validation, case-study helpers, SEO metadata.
- Playwright (Chromium, Firefox, WebKit): navigation, anchors, theme, language, mobile menu, contact validation/success, case routes, 404, external links, console/request errors.
- axe checks on every route.
- Visual regression at the four requested widths.
- Lighthouse CI assertions matching the budgets.
- `pnpm test`, `pnpm test:e2e`, `pnpm lighthouse` all green; thresholds are not loosened.

**Gate:** complete test suite green locally; no console errors; no failed requests.

### Phase 8 — Git, CI, Vercel, README

- Push `redesign/pro-portfolio`; open PR with screenshots.
- GitHub Actions: pnpm setup, frozen-lockfile install, lint, typecheck, build, unit, Playwright.
- Verify Vercel preview and run smoke/Lighthouse against it.
- Merge only when green; verify production at the unchanged URL.
- Rewrite README with pitch, screenshots, stack, setup, structure, scripts and real Lighthouse scores.

**Gate:** production URL serves the new site; all checks green in CI and against production.

---

## 8. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| React Router 8 is new; SSG + Vercel preset edge cases | Pin versions, verify prerendered HTML locally before content work, test preview deployment early. |
| Vercel currently has no authenticated CLI / `gh` is missing | Use dashboard settings and report exact commands; do not fabricate deployments or PRs. |
| No real KPIs/roles/testimonials provided | Build conditional sections; hide or clearly mark TODO; never invent. |
| Photo, CV, WhatsApp/LinkedIn, GA4, Resend key missing | Centralise TODO, use honest fallbacks, ask only at the blocking point. |
| External websites block headless capture or change | Capture with a real browser context, retry, use full-page fallback, document any failure. |
| Heavy GSAP/Lenis code hurts mobile performance | Lazy-load, split chunks, reduced-motion path, Lighthouse gate. |
| Fonts cause FOIT/CLS | Self-host subset WOFF2, preload only the needed weights, `font-display: swap`, metric fallbacks. |
| i18n hydration mismatch with prerendered pages | Separate `/` and `/fr` routes; deterministic locale from URL; provider per render; e2e checks both. |
| Contact form without a key | Real error state; test with intercepted/mocked provider; final deployment blocked on key if not supplied. |
| Lighthouse variance | Run multiple times, use mobile preset, compare median, keep budgets fixed. |
| Existing uncommitted user edits | Preserve content in `site.ts`; do not discard without migration verification. |
| External campaign screenshots may be large/low quality | Re-encode AVIF/WebP, responsive sizes, explicit dimensions and fallback JPEG/WebP. |

---

## 9. Known TODOs for the owner

These will all live in `src/content/site.ts` and be listed in `docs/TODO.md`:

- Professional portrait/photo.
- Latest CV PDF (the existing one dates from January 2025).
- Real numeric proof points and KPI values, with definitions and period.
- Confirmed role/scope checkboxes for each of the three projects.
- Verified results for each case study.
- Real testimonials (name, role, company, quote, permission).
- GA4 measurement ID.
- Resend API key and verified sender/recipient addresses.
- WhatsApp number/link.
- LinkedIn profile URL.
- Confirm whether the existing email and phone should remain public.
- Confirm which extra website-list projects may be publicly claimed.
- Legal/privacy copy and company details, if required.

---

## 10. Approval checkpoint

Implementation will not start until this plan is approved. On approval, work begins with the branch and Phase 1, then proceeds phase by phase with the gates above.

**Stack recommendation:** React Router 8 framework mode + Vite 8 + strict TypeScript 6 + Tailwind 4.3 + Radix/shadcn-style primitives + react-i18next, prerendered on Vercel with Resend contact mail.

**Design recommendation:** warm editorial “Strategist’s Desk” direction — Instrument Serif/Instrument Sans, paper/ink/vermilion, asymmetric grids and case studies in bespoke device frames.

**Blocker outside my control:** `gh` is not installed. I can prepare the branch, PR description and CI, but I will stop for `gh auth login` (or the exact equivalent) before opening the PR. Vercel CLI authentication will be checked at the deployment phase.
