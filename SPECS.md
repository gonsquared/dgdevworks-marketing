# Lakbay Kaagapay Site Specifications

**Version:** 2.2
**Date:** 2026-12-21
**Status:** Active. The site was pivoted from the DG DevWorks consultancy site to the Lakbay Kaagapay travel brand on branch `feat/lakbay-kaagapay-travel` (PR #18).
**Author/Agent:** docs-agent

Versions 1.x of this document specified the DG DevWorks consultancy site (services, case studies, pricing). That site has been retired. Its routes now redirect (see REQ-3.4.1), and its requirements are kept only in git history.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [User Personas](#3-user-personas)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Tech Stack & Architecture](#6-tech-stack--architecture)
7. [Constraints & Assumptions](#7-constraints--assumptions)
8. [Out of Scope](#8-out-of-scope)
9. [Glossary](#9-glossary)
10. [Revision History](#10-revision-history)

---

## 1. Project Overview

**Description.** Lakbay Kaagapay ("journey companion") is a fictional Philippine travel and tours brand, built as a portfolio project. The site is a fully static, frontend-only Next.js site with:

- ten destination guides
- nine sample tours priced in pesos
- a month-by-month travel guide
- an about page
- a photo credits page
- a trip-enquiry form

**Problem Statement.** The site has to read as a credible, fast, accessible travel brand. A portfolio reviewer should be able to judge real product and engineering craft from it. It must also be honest that it is a portfolio piece: it takes no bookings and sends no enquiries anywhere.

**Solution Summary.** The project is a Next.js App Router app with `output: 'export'`, deployed to Vercel as static files. All content lives in typed `src/data/*.ts` modules and is rendered at build time: destinations, tours, seasons, travel guide, photos, business facts and FAQ. There is no backend, database, API route or external form integration. The enquiry form validates input and confirms locally. Around that core, the site has:

- light and dark themes
- full SEO/AEO/GEO metadata, JSON-LD and per-route Open Graph images
- licensed Wikimedia Commons photography, served as responsive AVIF and WebP
- a sitewide portfolio-disclosure modal, a privacy policy modal, and a notice on the sample email address
- anonymized, cookieless visit measurement with Vercel Web Analytics

---

## 2. Goals & Success Metrics

| Goal | Success Metric | Target |
|---|---|---|
| Showcase a production-quality travel site | Automated accessibility scan (axe) across all routes | 0 critical/serious violations |
| Be discoverable by search and answer engines | Unique metadata, valid sitemap/robots, valid JSON-LD on every route | 0 duplicate titles or descriptions; default description ≤160 characters |
| Load fast on phones | Photo weight on a phone-width viewport | Photos served from 640px variants (about 0.45 MB AVIF or 0.7 MB WebP for all 16, compared with 4.7 MB of source JPEGs) |
| Be transparent that this is a portfolio | One-time disclosure modal; the enquiry form states nothing was sent | 1 disclosure per browsing session; 0 network requests from the form |
| Demonstrate engineering discipline | Unit and E2E suites against the static export | All tests passing, none skipped |

---

## 3. User Personas

### Persona 1: Prospective traveller (in-fiction primary)

- **Goals:** Choose a Philippine destination, see what a tour costs in pesos with fees included, know the best months to go, and ask about dates.
- **Key actions:** Home → destination guide → related tour → "Ask about dates" → enquiry form, with the tour preselected.

### Persona 2: Portfolio reviewer (real primary)

- **Goals:** Assess design, frontend and engineering quality, and understand quickly that this is a portfolio artifact.
- **Key actions:** Reads the disclosure modal, browses the site, submits the demo form, and inspects the code and tests.

---

## 4. Functional Requirements

IDs use `REQ-<epic>.<feature>.<seq>`. Priority uses MoSCoW.

### Epic 1: Foundation & Design System

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-1.1.1 | The project SHALL be a Next.js App Router app with TypeScript `strict`, static export, and a zero-error `next build`. | Must Have | Done. |
| REQ-1.1.2 | Environment variables SHALL be documented in `.env.example` and read only through `src/lib/env.ts`. The only required var, `NEXT_PUBLIC_SITE_URL`, SHALL have a safe placeholder default. | Must Have | Done. The Discord webhook and booking URL vars were removed in v2.0. |
| REQ-1.2.1 | The site SHALL offer a light-default, dark-toggle theme through CSS custom properties and `data-theme`, set by a blocking inline script with no flash of the wrong theme, and SHALL persist the choice in `localStorage`. | Must Have | Done. `tests/e2e/theme.spec.ts`. |
| REQ-1.2.2 | The site SHALL load Figtree (body) and Big Shoulders (condensed display, optical-size axis) through `next/font/google`. | Must Have | Done. `tests/unit/typography/fonts.test.ts`. |
| REQ-1.3.1 | The Nav, MobileNavPanel and Footer SHALL share one link list: Destinations, Tours, Travel guide, About, Contact. The nav SHALL show a "Get in touch" CTA that opens the portfolio author's contact section (`PORTFOLIO_CONTACT_URL`) in a new tab, an active-route indicator, and an accessible mobile dialog. | Must Have | Done. `src/lib/navLinks.ts`. |
| REQ-1.4.1 | A sitewide `PortfolioDisclosureModal` SHALL open about 300ms after first load, once per browser session (`sessionStorage` key `lakbay-portfolio-disclosure-dismissed`, fail-open). It SHALL trap focus, inert the background, close on Esc, the close button or a backdrop click, and respect reduced motion. | Should Have | Done. `tests/e2e/portfolio-disclosure-modal.spec.ts`. |
| REQ-1.4.2 | A `PrivacyPolicyModal`, with content from `src/data/privacy.ts`, SHALL open from the footer "Privacy" link on every page, from the link under the contact form, and from a `#privacy` URL hash. It SHALL describe only what the site does: the demo form sends nothing, the site's email address is a sample with no inbox behind it (questions go to the portfolio author's own website), there are no cookies, visits are measured with Vercel Web Analytics (anonymized and cookieless), and the site is hosted on Vercel. It SHALL use the same accessible dialog mechanics as the disclosure modal. | Should Have | Done. `tests/unit/components/PrivacyPolicyModal.test.tsx`, `tests/unit/data/privacy.test.ts`, `tests/e2e/privacy.spec.ts`. |
| REQ-1.4.3 | Every link to the sample contact email (`ContactEmailLink`: footer, `/contact`, the closing band on most pages, privacy policy) SHALL stay a real `mailto:` anchor but, on click or middle-click, open a notice saying the address is a portfolio sample and what a live site would do. Back, Esc and a backdrop click SHALL close it; opened inside the privacy policy, Esc SHALL close only the notice. It SHALL use the shared `useModalDialog` mechanics. | Should Have | Done. `tests/unit/components/ContactEmailLink.test.tsx`, `tests/e2e/contact-email-notice.spec.ts`. |

### Epic 2: Content Data Layer

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-2.1.1 | `src/data/destinations.ts` SHALL export 10 typed destinations (`el-nido`, `coron`, `siargao`, `bohol`, `cebu`, `boracay`, `cordillera`, `vigan`, `siquijor`, `batanes`). Each SHALL have intro copy, a local tip, best months and visitor fees. | Must Have | Done. Fees are labelled approximate (see §7). |
| REQ-2.1.2 | `src/data/tours.ts` SHALL export 9 typed tours with a `priceFromPhp`, includes and excludes, and `destinationSlugs` typed as `DestinationSlug[]`, which must resolve. Every destination SHALL have at least one tour. | Must Have | Done. `tests/unit/data/tours.test.ts`. |
| REQ-2.1.3 | `src/data/photos.ts` SHALL credit every photo (title, author, license, source URL), and `/credits` SHALL render those credits. | Must Have | Done. |
| REQ-2.1.4 | `src/data/business.ts` SHALL hold the brand name, tagline, positioning copy, a meta description of 160 characters or fewer, contact details and trust lines. | Must Have | Done. Contact details are placeholders. |

### Epic 3: Pages & Routing

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-3.1.1 | Home (`/`) SHALL render the hero, the route board, the destination mosaic, featured tours, promises, the season strip and a closing band. | Must Have | Done. |
| REQ-3.2.1 | `/destinations` and `/destinations/[slug]` SHALL be pre-rendered for every slug, with each destination's guide and its related tours. Unknown slugs SHALL return not-found. | Must Have | Done. |
| REQ-3.2.2 | `/tours` and `/tours/[slug]` SHALL be pre-rendered for every slug, with each tour's itinerary, facts, includes and excludes. The "Ask about dates" button SHALL link to `/contact?trip=<slug>`. | Must Have | Done. |
| REQ-3.3.1 | `/travel-guide`, `/about`, `/contact` and `/credits` SHALL render from typed data. | Must Have | Done. |
| REQ-3.4.1 | Retired DG DevWorks routes SHALL redirect permanently in `vercel.json`: `/services` and `/pricing` to `/tours`, `/work` to `/destinations`, including sub-paths. | Must Have | Done. `tests/unit/seo/redirects.test.ts`. |

### Epic 4: SEO, AEO & GEO

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-4.1.1 | Every route SHALL have a unique title, description and canonical URL. The sitemap and robots SHALL be built from the same slug lists as `generateStaticParams()`. | Should Have | Done. |
| REQ-4.2.1 | The root route, every destination and every tour SHALL have a 1200×630 Open Graph image built from its photo. | Should Have | Done. `src/lib/ogCard.tsx`. |
| REQ-4.3.1 | The site SHALL emit JSON-LD: `TravelAgency` sitewide, `TouristDestination` per destination, `TouristTrip` per tour (priced in PHP), and `FAQPage` on `/travel-guide` and `/contact`, matching the visible FAQ. | Should Have | Done. `tests/unit/seo/jsonld.test.ts`, `tests/e2e/seo.spec.ts`. |
| REQ-4.4.1 | The site SHALL be optimised for answer engines (AEO): visible, answer-first "Quick answers" on every destination and tour page and a brand FAQ on `/`, each mirrored in `FAQPage` JSON-LD; `WebPage` JSON-LD with `dateModified` (from `CONTENT_LAST_REVIEWED`) and `speakable`; `TravelAgency` with `knowsAbout`, `priceRange` and an `OfferCatalog`; a build-time `/llms.txt` brief that leads with the portfolio disclosure; and `robots.txt` naming the answer-engine crawlers it allows. All answers SHALL be generated from `src/data`, never written twice. | Should Have | Done. `src/lib/aeo.ts`, `src/data/brandBrief.ts`, `tests/unit/seo/aeo.test.ts`, `tests/e2e/seo.spec.ts`. |

### Epic 5: Enquiry Form (demo)

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-5.1.1 | The `/contact` form SHALL collect name, email and message (required), plus trip, travel window and travellers (optional). It SHALL validate on the client: required fields, email format, and length caps of name 100, email 200, message 3000 and travel window 100. Errors SHALL be shown per field and be accessible. | Must Have | Done. |
| REQ-5.1.2 | A valid enquiry SHALL NOT be sent anywhere. The form SHALL show a polite live-region confirmation saying this is a portfolio demo and nothing was sent, then reset. | Must Have | Done in v2.0, which replaced the Discord webhook. `tests/unit/security/security.test.ts` asserts no source file makes a network request. |
| REQ-5.1.3 | Opening `/contact?trip=<tour slug>` SHALL preselect that tour. The form SHALL read the query string with `useSearchParams` inside a `<Suspense>` boundary, so the static HTML is the unpreselected form. | Should Have | Done. |

### Epic 6: Quality & Deployment

| ID | Requirement | Priority | Notes |
|---|---|---|---|
| REQ-6.1.1 | Unit tests (Vitest) SHALL cover the data modules, components, `src/lib/*`, SEO, redirects, accessibility (`vitest-axe` on every page) and security checks. | Must Have | Done. |
| REQ-6.1.2 | E2E tests (Playwright, against the built `out/`) SHALL cover navigation, theme, mobile nav, the disclosure modal, the privacy policy modal, the sample email notice, the enquiry form (validation, demo confirmation, tour preselection), responsive images, SEO, axe, and the analytics script (requested from the site's own origin, no cookies set). | Must Have | Done. |
| REQ-6.2.1 | The site SHALL deploy to Vercel as a static export, and the README SHALL document setup, env vars, scripts and open items. | Must Have | Done. |
| REQ-6.2.2 | The site SHALL measure visits with Vercel Web Analytics only: `<Analytics />` from `@vercel/analytics/next`, rendered once in the root layout, with no env var. It SHALL set no cookies, and its script and beacon SHALL be served from the site's own domain (`/_vercel/insights/*`). The privacy policy SHALL disclose it, and any change to analytics SHALL update the policy and bump `PRIVACY_LAST_UPDATED`. | Should Have | Done. Analytics is enabled once in the Vercel dashboard. `tests/unit/data/privacy.test.ts`, `tests/e2e/privacy.spec.ts`. |

---

## 5. Non-Functional Requirements

| Category | Requirement | Verification |
|---|---|---|
| Performance | Photos SHALL be served through `next/image` with a custom loader (`src/lib/imageLoader.ts`) that points each `srcset` candidate at pre-rendered 640, 1024, 1280 and 1600px WebP variants; `src/components/ui/Photo.tsx` offers matching AVIF variants first through `<picture>`. `bun run images` (`scripts/optimize-images.mjs`) generates both formats. | `tests/unit/lib/imageLoader.test.ts` checks the mapping and that every variant exists. |
| Performance | All content SHALL be inlined at build time, with no client data fetching. | Static export; security test bans `fetch`, XHR and `sendBeacon` in `src/`. |
| Security / privacy | The site SHALL collect and transmit no visitor data beyond Vercel Web Analytics (anonymized, cookieless page views sent to the site's own domain), and SHALL set no cookies. External links SHALL use `rel="noopener noreferrer"`. There SHALL be no open-redirect parameters. | `tests/unit/security/security.test.ts`. |
| Accessibility | Every route SHALL have 0 critical or serious axe violations. Dialogs SHALL trap focus and restore it on close. Motion SHALL respect `prefers-reduced-motion`. | `tests/unit/accessibility/*`, `tests/e2e/accessibility.spec.ts`. |
| Reliability | Typecheck, lint, unit tests, build and E2E SHALL all pass before merge. | `bun run typecheck`, `lint`, `test`, `build`, `test:e2e`. |
| Data integrity | Cross-referenced slugs SHALL resolve. The sitemap SHALL never be maintained by hand. | `tests/unit/data/*`, `tests/unit/seo/sitemap-robots.test.ts`. |

---

## 6. Tech Stack & Architecture

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 16 App Router, `output: 'export'` | Static hosting with file routing, `generateStaticParams` and metadata/OG conventions. |
| Language | TypeScript `strict` | Typed content with slug unions (`DestinationSlug`, `TourSlug`) catches broken cross-links at compile time. |
| Styling | Tailwind CSS v4 with CSS custom-property tokens | Theme switching without restyling in JavaScript. |
| Animation | Framer Motion | Dialog transitions, gated by `useReducedMotion()`. |
| Fonts | Figtree and Big Shoulders through `next/font` | Self-hosted, with no layout shift. |
| Images | Wikimedia Commons JPEG sources; AVIF and WebP variants built with sharp; custom `next/image` loader and `<picture>` | Responsive images without a server-side optimizer. JPEGs stay the source for OG cards and JSON-LD. |
| Testing | Vitest, React Testing Library, vitest-axe; Playwright with axe-core | Unit and live-browser coverage against the production build. |
| Hosting | Vercel (static); redirects in `vercel.json` | No server runtime. |
| Analytics | Vercel Web Analytics (`@vercel/analytics`) | Cookieless and anonymized, served first-party by the host, so it adds no third party and needs no consent banner or env var. Matches the portfolio site. |

**Architecture summary.** There is no backend, no database and no `app/api/*` route. Every page is pre-rendered from `src/data/*.ts`. The only runtime integration is Vercel Web Analytics, which loads its script from the site's own domain, so a page load contacts no third party.

---

## 7. Constraints & Assumptions

**Hard constraints:**

- The site stays a fully static export, with no server runtime, backend or CMS.
- The enquiry form never transmits data. It is a front-end demo.
- Every photo keeps its license credit on `/credits`.

**Assumptions:**

- Tour prices are realistic samples benchmarked against 2026 operator listings, not live rates.
- Visitor fees in `src/data/destinations.ts` are labelled approximate as of 2026 and change often. The smaller fees (Chocolate Hills, the tarsier sanctuary, Sagada and Banaue, Siquijor, Batanes and Sabtang, Vigan) are estimates and should be checked against official sources if the site is ever presented as a live business.
- Contact details in `business.ts` and the production domain (`NEXT_PUBLIC_SITE_URL`) are placeholders.

---

## 8. Out of Scope

- Real enquiry delivery: email, webhook, CRM or any backend.
- Booking, payments or availability calendars.
- A CMS, user accounts or authentication.
- Multi-language support (copy is English with Filipino accents).
- Live chat.
- Cookies, ads, cross-site tracking, and any analytics other than Vercel Web Analytics.

---

## 9. Glossary

| Term | Definition |
|---|---|
| Static export | The Next.js build mode (`output: 'export'`) that pre-renders every route to HTML, so no server is needed. |
| Lakbay Kaagapay | Filipino for "journey companion", the fictional brand. |
| Portfolio disclosure modal | The once-per-session dialog that says the site is a portfolio project. |
| Image variant | A pre-rendered AVIF or WebP copy of a photo at 640, 1024, 1280 or 1600px wide, chosen by the custom image loader and `<picture>`. |
| AEO / GEO | Answer and Generative Engine Optimization: structuring content and JSON-LD so that answer engines and LLMs can cite the site. |
| Fail open | Defaulting to the more visible behaviour (showing the modal) when `sessionStorage` throws. |

---

## 10. Revision History

| Version | Date | Agent/Author | Changes |
|---|---|---|---|
| 1.0 | 2026-08-19 | docs-agent | Initial specification of the DG DevWorks consultancy site. |
| 1.1 | 2026-08-20 | docs-agent | Reconciled heading-font requirements with the shipped stack. |
| 2.0 | 2026-12-14 | docs-agent | Rewritten for the Lakbay Kaagapay travel pivot. The Discord webhook and booking URL are removed, and the enquiry form is now a demo that sends nothing. Added the responsive WebP image pipeline, tour preselection on `/contact`, the redirects for retired routes, and the 160-character default meta description. |
| 2.1 | 2026-12-18 | docs-agent | Sanity pass against the code. Added REQ-1.4.3 (sample email notice), the AVIF variants and 1280px width, the email length cap, and the newer E2E coverage. The privacy requirement now records that the email address has no inbox. |
| 2.2 | 2026-12-21 | Claude Code | Added Vercel Web Analytics (`@vercel/analytics`), matching the portfolio site, and removed the unused `NEXT_PUBLIC_GA_ID` Google Analytics placeholder. Added REQ-6.2.2 (analytics) and the Analytics tech-stack row. Updated REQ-1.4.2, REQ-6.1.2, the Security / privacy requirement, the architecture summary and Out of Scope. |
