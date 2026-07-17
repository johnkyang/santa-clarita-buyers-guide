# SEO Master Plan — santaclaritabuyersguide.com

Owner: Kailei Media · Stack: Next.js 14.2 App Router / TypeScript / Tailwind · Content: hardcoded `data/*.ts` (no CMS) · Leads: Brevo + n8n → Airtable · Host: Vercel

This plan is derived from a full Phase 0 code audit. **P0 (technical foundation) is implemented on branch `seo/p0-technical-foundation`;** P1/P2 are scoped for follow-up. Guardrails: never fabricate stats/prices/testimonials/credentials (see TODO(DATA)); legal disclosures change only via reviewed diff; every URL change carries a 301.

## Why this matters (headline findings)

- **Indexing-fatal:** every one of ~34 routes canonicalized to the homepage (a hardcoded `<link rel="canonical">` in `app/layout.tsx` + a default `alternates.canonical` in `config/seo.ts`). Google would treat all non-home pages as duplicates and drop them. **← fixed in P0.**
- **Measurement:** GA4/Pixel components exist but have no IDs and zero conversion events — no lead, call, or tool completion is trackable today.
- **E-E-A-T:** YMYL mortgage content ships with no named author, credentials, or reviewer.
- **Trust/consistency:** three conflicting phone numbers; a `RealEstateAgent` schema that contradicts the "NOT a licensed agent" disclosure; expired "Grand Opening March 28, 2026" in 9+ places; neighborhood prices frozen "as of January 2025"; stat counters that server-render as `0`.

## Phase 0 defect ledger (verified in code)

| # | Defect | Evidence | Status |
|---|---|---|---|
| 1 | Sitewide homepage canonical | `config/seo.ts` default `alternates.canonical`; `app/layout.tsx:53` hardcoded `<link>` | **Fixed (P0)** |
| 2 | 4 pages ship no metadata (dup default title+desc) | `/contact`, `/neighborhoods`, `/santa-clarita-home-buying-guide`, `/guides/first-time-buyer` | **Fixed (P0)** — 3 via route `layout.tsx`; 4th redirected |
| 3 | Placeholder Google verification | `config/seo.ts` `google:'verification_token_here'` | **Fixed (P0)** — env `NEXT_PUBLIC_GSC_VERIFICATION` |
| 4 | Cannibalization: 2 duplicate pairs | `/guides/first-time-buyer`↔`/first-time-buyer-guide`; `/down-payment-assistance-programs`↔`/down-payment-assistance` | **Fixed (P0)** — 301s + internal links repointed |
| 5 | OG image MIME mismatch + missing asset | `type:image/png` vs `.jpg`; `public/images/` empty | **Partially (P0)** — MIME derived from extension; asset is TODO(DATA) |
| 6 | Dead `keywords` meta + unused `next-seo` dep | `config/seo.ts` | **Fixed (P0)** keywords removed; dep removal → P1 |
| 7 | Sitemap: fake `lastmod`, missing routes | `app/sitemap.ts` | **Partially (P0)** — added subdivision/category/resource/blog/resources/pelona routes + dropped redirected URLs; real `lastmod` → P1 |
| 8 | Stat counters SSR as `0`; 4-vs-7 mismatch | `components/home/trust-signals.tsx`, `components/home/hero.tsx` | P1 |
| 9 | Expired "Grand Opening" / stale prices; no freshness field | 9+ files; all `data/neighborhoods/*` | P1 |
| 10 | Blog category nav dead-ends at `/blog` | `data/navigation.ts:111-126` | P1 |
| 11 | No real authorship/credentials; no `/about` | all 36 blog posts; `lib/schema.ts` | P2 |
| 12 | 3 conflicting phone numbers (incl. placeholder) | `config/site.ts:12`, footer, neighborhood/Pelona pages | P1 |
| 13 | Schema contradictions: `RealEstateAgent` vs disclosure; invalid school `AggregateRating` | `lib/schema.ts:20,293-312` | P1 |
| 14 | Analytics: no IDs, zero conversion events | `components/analytics/*`, `app/api/leads` | P1 |
| 15 | CWV: CSS-bg images, duplicated hero, render-blocking icon font, ~65 client components | `components/home/*`, `app/layout.tsx:55` | P2 |
| 16 | Conversion: no sticky mobile CTA; bypassable PDF gate; placeholder PDFs; calculators capture nothing | `components/resources/*`, tool pages | P2 |

**Refuted brief claim:** neighborhood pages (all 6) have unique `metaDescription` — not the homepage's. The real duplicate was defect #2.

## Redirect map (301, implemented in `next.config.mjs`)

| From | To | Rationale |
|---|---|---|
| `/guides/first-time-buyer` | `/first-time-buyer-guide` | Survivor has unique title + 2026 copy; loser had no title + stale 2025 |
| `/down-payment-assistance-programs` | `/down-payment-assistance` | Keep nav-linked URL; port the "$110,000+" copy into survivor (content TODO) |

`/santa-clarita-home-buying-guide` is kept and **differentiated** (broad buying-process pillar) from `/first-time-buyer-guide` (first-timer-specific) via distinct titles — not redirected.

## Backlog

### P0 — technical foundation (implemented on `seo/p0-technical-foundation`)
1. `pageMetadata()` helper + per-page self-canonicals across all static and dynamic routes; removed both homepage-canonical sources.
2. Metadata `layout.tsx` for the 3 surviving client-component pages.
3. Google verification via env.
4. 301s for both cannibalization pairs + repointed all internal links.
5. OG image MIME derived from file extension (asset still TODO).
6. Sitemap completeness (added subdivisions, blog categories, resource details, `/blog`, `/resources`, `/pelona-hills`; removed redirected URLs).

### P1 — high impact (next)
Stat counters SSR real values + reconcile 4/7 · content-freshness field (`lastVerified`) + kill expired "Grand Opening" + drive sitemap `lastmod`/Article `dateModified` · blog category nav → real category pages · structured-data cleanup (`WebSite`+`SearchAction`, clean `Organization`, resolve `RealEstateAgent` contradiction, remove invalid `AggregateRating`, add `Article`/`FAQPage`/`Product` where missing) · phone consolidation · GA4/Pixel IDs + conversion events (`generate_lead`, `tool_complete`, `tel_click`, `file_download`) · remove `next-seo` dep.

### P2 — growth/trust/perf
Internal-linking + breadcrumbs pass · E-E-A-T author/reviewer system + `/about` + `Person` schema + citations · CWV (next/image, dedupe hero, defer icon font, server-render homepage shell) · conversion path (sticky mobile CTA, calculator capture, real gated PDFs) · content matrix expansion · disclosure/claims reconciliation (diff for approval).

## Content matrix (plan only — no content written yet)

Coverage is already substantial (6 neighborhoods, 12 subdivisions, 4 guides + 2 first-time pages, 2 DPA pages → 1 after redirect, 36 blog posts, comparisons, buyer-types, 4 tools). Focus on gaps:
- **Neighborhood × topic** as sections + FAQ blocks within existing pages (first-time-in-X, new-construction-in-X, schools-in-X, property-tax/Mello-Roos-in-X). No thin doorway URLs.
- **DPA per-program pages** promoted from `data/dpa/programs.ts` (MyHome, ZIP/AccessZero, GSFA Gold, Dream For All) with income limits, terms, and a "last verified" date. Highest-intent, lowest-competition.
- **Monthly Market Pulse template** (auto-datestamped) so updates are fill-in, not blank pages; retire the stale Jan-2025 market report.

## TODO(DATA) — real data required before publishing

GSC verification token · GA4 + Meta Pixel IDs · canonical brand phone (resolve 3 numbers) · reviewer identity + credentials + NMLS/DRE · current neighborhood prices/market stats · current mortgage-rate source · Pelona Hills current status/pricing · DPA program current terms/limits (verify vs CalHFA/GSFA/HUD) · 1200×630 OG image asset · real lead-magnet PDF content · GreatSchools rating source+date · disclosure wording decision · testimonials real/attributable confirmation.

## Verification

`npm run build` passes; rendered HTML of home + a neighborhood + a guide each shows exactly one **self-referencing** canonical, no `verification_token_here`; `curl -I` each redirect → 301; `/sitemap.xml` includes new routes; structured data validates (Rich Results Test); GA4 DebugView shows conversion events (after P1); Lighthouse mobile LCP<2.5s / CLS<0.1 / INP<200ms (after P2).
