# Lakbay Kaagapay: Philippine Travel & Tours Site

Portfolio build of a Philippine travel and tours brand, Lakbay Kaagapay ("journey companion") — a fully static, frontend-only Next.js site covering ten destination guides, nine sample tours, a month-by-month travel guide, and a trip-enquiry form. There is no backend service and no database. The enquiry form is a front-end demo: it validates input and confirms locally, but never sends anything. Visits are measured with Vercel Web Analytics (anonymized, no cookies).

## Tech Stack

- **Framework:** Next.js 16 (App Router), TypeScript (`strict: true`)
- **Runtime / package manager:** [Bun](https://bun.sh) (`bun.lock` present in the repo — this is the only lockfile; use Bun for all installs/scripts)
- **Styling:** Tailwind CSS v4, `@theme inline` design tokens in `src/app/globals.css`
- **Fonts:** Figtree (body/sans) and Big Shoulders (condensed display, with its optical-size axis), loaded via `next/font/google`; see [Typography](#typography) below
- **Photography:** 16 Wikimedia Commons photos (CC BY / CC BY-SA) in `public/images/`, license audit in [`docs/image-licenses.md`](docs/image-licenses.md), attributed on `/credits` from `src/data/photos.ts`, served as responsive AVIF and WebP variants (640/1024/1280/1600px) through a custom `next/image` loader (`src/lib/imageLoader.ts`) and a `<picture>` element in `src/components/ui/Photo.tsx`
- **Animation:** Framer Motion
- **Unit/component testing:** Vitest + React Testing Library + jsdom + `vitest-axe`
- **E2E testing:** Playwright + `@axe-core/playwright`
- **Linting:** ESLint (`eslint-config-next`)
- **Hosting:** Vercel, deployed from a static export (`output: 'export'`, see `next.config.ts` / `vercel.json`)
- **Analytics:** Vercel Web Analytics (`@vercel/analytics`, anonymized and cookieless), rendered globally in `src/app/layout.tsx`

## Package Manager

This project uses **Bun** (`bun.lock` is the lockfile committed to the repo; `package.json` also pins `"packageManager": "bun@1.3.14"`). Use `bun`/`bunx` for all commands below — do not use `npm`, `yarn`, or `pnpm`, and do not commit an alternate lockfile.

## Local Setup

```bash
# 1. Install dependencies
bun install

# 2. Copy the env template and fill in real values (see Environment Variables below)
cp .env.example .env.local

# 3. Run the dev server
bun run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

To produce a production static export:

```bash
bun run build
```

This runs `next build` with `output: 'export'` (see `next.config.ts`), producing the static site in `out/`. To preview the export locally, serve `out/` with any static file server, e.g.:

```bash
bunx serve out
```

## Folder Structure

```
src/
  app/                  App Router routes (pages, layouts, sitemap.ts, robots.ts, opengraph-image.tsx, llms.txt/route.ts)
    about/ contact/ credits/ destinations/ destinations/[slug]/ tours/ tours/[slug]/ travel-guide/
  components/           ContactForm, ContactEmailLink, PrivacyPolicyModal, QuickAnswers, JsonLd, TrustLine
    layout/             Nav, Footer, MobileNavPanel, PortfolioDisclosureModal, ThemeToggle, Logotype
    travel/             HomeHero, RouteBoard, DestinationMosaic, TourRow, SeasonStrip, ClosingBand
    ui/                 Reusable primitives: BackLink, Button, FAQAccordion, Photo, Section
  data/                 Typed content data (destinations, tours, seasons, travelGuide, photos, business, faq, brandBrief, privacy, portfolioDisclosure, types)
  lib/                  env.ts (env var accessors), aeo.ts, seo.ts, imageLoader.ts, ogCard.tsx, ogSize.ts, theme.ts, navLinks.ts, useModalDialog.ts
scripts/                optimize-images.mjs (AVIF/WebP photo variants), generate-icons.mjs (favicon.ico and apple-icon.png from src/app/icon.svg)
docs/                   Local-only planning notes (gitignored, not part of a fresh clone); only the `image-licenses.md` audit is tracked
tests/
  unit/                 Vitest + React Testing Library specs (components, data, lib, seo, accessibility, security)
  e2e/                  Playwright specs (run against the built static export, not the dev server)
public/                 Static assets
out/                    Build output (static export) — generated, not committed
```

## Typography

| Token | Variable | Font | Used for |
| --- | --- | --- | --- |
| `--font-sans` | `--font-figtree` | Figtree | Body copy, UI text, `.heading-h4` |
| `--font-heading` | `--font-big-shoulders` | Big Shoulders | `.heading-masthead`, `.heading-display`, `.heading-h2`, `.heading-h3`, and the jeepney route signboard (`.signboard-text`) |

Big Shoulders is a condensed signage face chosen to echo hand-painted jeepney route boards. `next/font` has no fallback metrics for it, so `layout.tsx` sets `adjustFontFallback: false` with a condensed system fallback stack.

## Environment Variables

All environment variables are `NEXT_PUBLIC_*` because this is a fully static export with no server runtime — nothing here is a genuine secret. Accessed via typed helpers in `src/lib/env.ts` rather than `process.env` ad hoc. Copy `.env.example` to `.env.local` and fill in real values before deploying to production.

| Variable | Required | Purpose | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (defaults to production domain) | Production domain used for canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph metadata | No trailing slash. Default: `https://marketing.dgdevworks.com` (production) |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | No | Google Search Console ownership verification meta tag value | Empty/unset is handled defensively (no crash) |

The one required var defaults to the production domain (see `src/lib/env.ts`) so `next build` never fails without a value. Override it only for a different deployment, such as a preview domain.

### Web Analytics

Vercel Web Analytics is rendered globally through `<Analytics />` from `@vercel/analytics/next`. It needs no environment variable, but it must be enabled once in **Vercel Dashboard → Project → Analytics**. After each production deployment, that page shows visitors, page views, referrers, top pages, and broad device and location trends. The script and its beacon are served from the site's own domain (`/_vercel/insights/*`), so local builds and `bun run test:e2e` don't send data: the local static server 404s that path, and the E2E console-error check in `tests/e2e/navigation.spec.ts` ignores only that 404. The privacy policy describes this collection; update it alongside any material change to analytics behaviour.

## Available Scripts

All scripts are run with `bun run <script>` (or `bun <script>` for scripts Bun executes natively):

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Start the Next.js dev server |
| `build` | `next build` | Production build / static export (writes to `out/`) |
| `start` | `next start` | Not used for this site. `next start` needs a server build, but this project is a static export; preview `out/` with `bunx serve out` instead. Kept only because it is the Next.js default |
| `lint` | `eslint` | Lint the codebase |
| `typecheck` | `tsc --noEmit` | TypeScript strict-mode type checking with no output |
| `images` | `node scripts/optimize-images.mjs` | Regenerate the 640/1024/1280/1600px AVIF and WebP variants of every photo in `public/images/`; run after adding or replacing a photo |
| `icons` | `node scripts/generate-icons.mjs` | Rebuild `src/app/favicon.ico` (16/32/48px) and `src/app/apple-icon.png` (180px) from `src/app/icon.svg`; run after editing the icon |
| `test` | `vitest run` | Run the Vitest unit/component test suite once |
| `test:watch` | `vitest` | Run the Vitest suite in watch mode |
| `test:coverage` | `vitest run --coverage` | Run the Vitest suite with v8 coverage reporting |
| `test:e2e` | `bun run build && playwright test` | Run the Playwright E2E suite against the actual static export build (not the dev server) |

## Testing

**Unit / component tests (Vitest):**

```bash
bun run test
```

Runs all specs under `tests/unit/**` (40 test files at last count) against jsdom, covering data-layer shape/cross-reference checks, components, `src/lib/*` accessors, SEO metadata/JSON-LD, and accessibility (`vitest-axe`) and security checks. Config: `vitest.config.ts`.

**End-to-end tests (Playwright):**

```bash
bun run test:e2e
```

This script first rebuilds the static export, serves `out/` as static files (`serve`), then runs Playwright (`tests/e2e/**`, 10 spec files at last count) against it — a production-equivalent build per the project's own testing convention (see `playwright.config.ts`).

To run Playwright directly against an already-built `out/` (skips the rebuild step):

```bash
bunx playwright test
```

**Type checking and linting:**

```bash
bun run typecheck
bun run lint
```

## Build / Deployment

This is a static-export Next.js site (`output: 'export'` in `next.config.ts`, `images.unoptimized: true` since there is no server-side image optimizer available). There is no `app/api/*` route handler and no server runtime in production.

Deployment target is **Vercel**, configured via `vercel.json`:

```json
{
  "framework": "nextjs",
  "buildCommand": "bun run build",
  "installCommand": "bun install --frozen-lockfile",
  "redirects": [ ... ],
  "headers": [ ... ]
}
```

`redirects` permanently forward the retired DG DevWorks routes (`/services`, `/pricing` → `/tours`; `/work` → `/destinations`). `headers` set `Content-Type` on the extensionless Open Graph image routes and `/llms.txt`, and a one-week `Cache-Control` on `/images/*`. There is no `outputDirectory`: with `framework: "nextjs"`, Vercel picks up the static export itself.

Steps to deploy:

1. Set environment variables (see [Environment Variables](#environment-variables)) in the Vercel project settings as **Config** (not Secret) variables. `NEXT_PUBLIC_SITE_URL` can be left unset: the code default is the production domain. Override it only for another deployment.
2. Make sure Web Analytics is enabled in **Vercel Dashboard → Project → Analytics** (a one-time switch; see [Web Analytics](#web-analytics)).
3. Push/merge to the branch connected to the Vercel project, or run `vercel --prod` from a machine with Vercel CLI access.
4. Vercel runs `bun install --frozen-lockfile` then `bun run build`, and serves the static export.

**Live deployment check (2026-12-21):** on `https://marketing.dgdevworks.com`, every page route returns 200; `sitemap.xml`, `robots.txt` and `llms.txt` are served; the extensionless Open Graph image routes return `Content-Type: image/png`; and `/services`, `/work/*` and `/pricing` return a 308 redirect. Repeat these checks after changing `vercel.json`.

## Architecture Summary

- **Next.js 16 App Router, static export.** Every route (home, 10 destination guides, 9 tours, travel guide, about, contact, credits) is pre-rendered at build time via `generateStaticParams()`. No server runtime, no API routes, no middleware.
- **No backend, no database, no API, no Docker.** All content (destinations, tours, seasons, travel guide, photos, business/contact info, FAQ, portfolio-disclosure copy) lives in typed TypeScript data files under `src/data/`, imported directly by pages and components. There is no CMS, no persistence layer, no `app/api/*` route handlers, and no containerization: the project builds to a static export and deploys directly to Vercel (see [Build / Deployment](#build--deployment)).
- **Demo enquiry form.** The `/contact` form validates input and shows a confirmation, but sends nothing: this is a portfolio build, so there is no submission endpoint and no external integration.
- **Theming.** Light-default / dark-toggle theme implemented via CSS custom properties and a `data-theme` attribute on `<html>`, set by a blocking inline script in the root layout before first paint (no flash of incorrect theme), with preference persisted via `localStorage`.
- **SEO/AEO/GEO.** Per-route `generateMetadata()`, `app/sitemap.ts` / `app/robots.ts` driven by the same data used for `generateStaticParams()`, per-route Open Graph images (`opengraph-image.tsx`, photo-backed, one per destination and tour), and JSON-LD structured data (`TravelAgency` sitewide, `TouristDestination` per destination, `TouristTrip` per tour, `FAQPage` on `/travel-guide` and `/contact`). AEO adds answer-first "Quick answers" on every destination and tour page, a press-kit-style brand FAQ and fact sheet on `/`, `WebPage` JSON-LD with `dateModified`/`speakable`, a build-time `/llms.txt`, and named answer-engine crawlers in `robots.txt` (`src/lib/aeo.ts`, copy in `src/data/brandBrief.ts`). Bump `CONTENT_LAST_REVIEWED` after each content review.
- **Portfolio disclosure modal.** A sitewide, session-scoped modal (`src/components/layout/PortfolioDisclosureModal.tsx`) shown once per browser session on first load, disclosing this is a portfolio project and linking to the portfolio author's contact page.
- **Sample email notice.** The brand email address is fictional, with no inbox behind it. Every link to it (`src/components/ContactEmailLink.tsx`) opens a short notice explaining what a live site would do, instead of the mail app.
- **Analytics.** Vercel Web Analytics only (`<Analytics />` in `src/app/layout.tsx`), cookieless and served from the site's own domain. It is the one runtime integration; see [Web Analytics](#web-analytics).
- **Privacy policy modal.** `src/components/PrivacyPolicyModal.tsx` renders the policy from `src/data/privacy.ts`. It opens from the footer "Privacy" link, the link under the contact form, or a `#privacy` URL hash, and discloses Vercel Web Analytics. Keep the policy in step with what the site does, and bump `PRIVACY_LAST_UPDATED` when it changes.
- **Dialogs.** All three modals share `src/lib/useModalDialog.ts` (focus trap, Esc, inert background, scroll lock, nesting).

Deeper rationale behind these decisions (why, not just how) lives in internal planning notes (`docs/`) that are gitignored and not part of a fresh clone.

## Troubleshooting

- **Build fails or hangs on `bun install`:** confirm you're using Bun (matching `bun.lock`), not `npm`/`yarn`/`pnpm`. Mixing package managers/lockfiles is a known setup risk — this repo currently has only `bun.lock` committed.
- **E2E tests fail locally with a missing browser/library error:** run `bunx playwright install --with-deps` once to install Playwright's browser binaries and OS dependencies.
- **Theme flashes the wrong value on load:** this should not happen — theme is set by a blocking inline script before first paint. If you see a flash, check that the script in the root layout (`src/app/layout.tsx`) hasn't been altered or moved after other blocking scripts/styles.
- **`bun run test:e2e` fails with "Process from config.webServer exited early":** the build finished, but Playwright's `npx serve out` couldn't start (seen in Git Bash on Windows, where `npx` exits silently). Start the server yourself with `node node_modules/serve/build/main.js out -l 4310`, then run `bunx playwright test` (or `node node_modules/@playwright/test/cli.js test` if `bunx` isn't on your PATH). Outside CI, Playwright reuses a server that is already listening on port 4310.
- Add new entries here as issues come up.

## Known Open Items

- **Tour prices** (`src/data/tours.ts`) are realistic samples benchmarked against 2026 operator listings, not live rates. **Visitor fees** in `src/data/destinations.ts` are indicative as of 2026 and change often.
- **Contact details** in `src/data/business.ts` (email, phone) are fictional, with no inbox behind the email address; this is a portfolio project with no social accounts.

## Contributing

- Run `bun run typecheck`, `bun run lint`, `bun run test`, and `bun run test:e2e` before opening a PR.
- Content changes (destinations, tours, seasons, business info) should go through the typed data files in `src/data/`, not hardcoded inline copy in components/pages.
- New environment variables must be added to `.env.example` and documented in this README's Environment Variables table, and read via a typed accessor in `src/lib/env.ts` rather than `process.env` ad hoc (enforced by `tests/unit/security/security.test.ts`).
- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `perf:`, `refactor:`, `test:`, `docs:`, `chore:`, with a short imperative summary. An optional scope names the area touched, e.g. `feat(seo):`, `test(privacy):`.
- **Branches** are named `<type>/<short-topic>` using the same types (e.g. `feat/aeo`, `docs/sanity-check`). Branch from `master` and merge back through a pull request.
