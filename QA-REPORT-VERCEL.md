# QA Report — Next.js / Vercel build (House & Estate)

Generator: `build_vercel.py` · Date: 2026-12-04 · Result: **51/51 PASS**

- [PASS] All required Next.js project files exist — 40 files
- [PASS] package.json parses and pins next/react/react-dom — next=14.2.35, react=18.3.1
- [PASS] devDependencies include typescript, tailwindcss, postcss, autoprefixer, @types/react, @types/node
- [PASS] vercel.json sets framework: nextjs
- [PASS] data/listings.ts embeds a parseable listings array
- [PASS] Listing count matches intake — generated 16 vs intake 16
- [PASS] Every generated listing has a purpose (For Sale / For Rent)
- [PASS] Representative flags (image_note) preserved — 10 flagged in data vs 10 in intake
- [PASS] Listing slugs are unique
- [PASS] Listings stored available-first (unavailable last) — order matches stable availability sort
- [PASS] Card excerpts end at whole words (no mid-word truncation)
- [PASS] Detail route uses generateStaticParams
- [PASS] Footer renders email only conditionally (site.email guard ... mailto:)
- [PASS] Contact page renders email only conditionally
- [PASS] Intake email state matches data/site.ts — intake email is empty — no mailto may render
- [PASS] Detail page omits empty spec labels (bedrooms/bathrooms guarded)
- [PASS] About page omits empty blocks (quote/values/certifications/CSR conditional)
- [PASS] No leaked source notes / placeholder text in generated source
- [PASS] Devanagari character count = 0
- [PASS] No 'Book Your Plot' CTA when the agency has no plot listings — CTA is inventory-driven
- [PASS] No AI-assistant legal text when the module is disabled
- [PASS] Representative-photo label wired in card + detail page with exact text
- [PASS] Footer copyright uses the current year (dynamic getFullYear)
- [PASS] Animated counters rendered only when stats exist — no stats in intake — counters section omitted
- [PASS] Rate table rendered only when rates exist
- [PASS] Agency WhatsApp number present in data/site.ts
- [PASS] LeadForm saves to localStorage and opens a WhatsApp handoff
- [PASS] Every local listing image exists under public/ — 2 local, 14 CDN
- [PASS] Sticky mobile bottom action bar (Call / WhatsApp / Listings, mobile-only, safe-area)
- [PASS] Header sticky on mobile only, non-sticky on desktop (design-brief conflict rule)
- [PASS] Mobile hamburger drawer present in header
- [PASS] Tap targets >= 44px in header + filters
- [PASS] Reveal scroll-animation component (IntersectionObserver) present and used on home
- [PASS] Areas marquee present with CSS animation
- [PASS] Hero entrance animation + animated gradient in CSS
- [PASS] prefers-reduced-motion respected in CSS
- [PASS] Hero search bar navigates to /projects with filters pre-applied
- [PASS] Favourites: localStorage hook + card heart toggle + header badge + favourites-only filter
- [PASS] Affordability calculator on home, clearly labelled an estimate
- [PASS] Back-to-top button present and included in layout
- [PASS] Listing images lazy-loaded inside aspect-ratio boxes (no layout jump)
- [PASS] Trust strip on home uses verified data only (purposes/areas/listings count)
- [PASS] Brief fonts loaded (Fraunces display serif + Inter sans via next/font)
- [PASS] No banned fonts anywhere (Montserrat/Barlow/Poppins/Roboto/Open Sans/Lato/Oswald)
- [PASS] FAQ accordion on home, questions built from verified data
- [PASS] Bento grid on home with exact tessellation (hero 2x2 + 4 small, omitted if <5 cards)
- [PASS] Atmospheric sections (pattern/gradient classes — never plain solid only)
- [PASS] No grid wider than 4 columns anywhere (brief max-columns rule)
- [PASS] No bracketed number markers ([01], [02]...) as section/card markers
- [PASS] Hero headline copy short enough for 2-3 lines (<= 110 chars) — 35 chars
- [PASS] Logo is icon + wordmark (SVG mark in header, no letter-in-circle)

## npm build

**PASS** — `npm install` clean, Next.js compiled + type-checked, **28/28 pages generated** (16 listing detail pages SSG; /projects dynamic). Re-run 4 Dec 2026 after the VERSION 4 palette revert (see below).

## Palette revert to Version 4 (4 Dec 2026)

The orange logo palette build ("version 5", GitHub commit `712bfe0`) was **rejected by the owner** the same day it was applied. This project was regenerated with the **VERSION 4 palette** (GitHub commit `5568d09`): primary `#0B3D66`, accent `#F5A623`, background `#F7F9FC`, text/ink `#1C2430` — verified in `data/site.ts` and `tailwind.config.ts`; **zero occurrences** of the rejected orange palette hexes anywhere in the generated output (the rejected hex values are recorded in WORKFLOW.md §6 only). All other v4 features unchanged (mobile-first, animations, Master Design Brief design, same 16 listings/content). QA 51/51 PASS + build PASS on this regenerated output.
