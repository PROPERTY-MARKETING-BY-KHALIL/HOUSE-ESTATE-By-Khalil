# QA Report — Next.js / Vercel build (House & Estate)

Generator: `build_vercel.py` · Date: 2026-12-04 · Result: **61/61 PASS**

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
- [PASS] Filter bar is a slim sticky bar (sticky, offset under the mobile header)
- [PASS] One-click chips: purpose segmented control + type chips (aria-pressed)
- [PASS] One Filters button opens a single panel (desktop popover / mobile bottom sheet)
- [PASS] Panel confirm button shows the live result count (Show N properties)
- [PASS] Active-filter pills with per-pill remove + Clear all
- [PASS] Live result count above the grid (aria-live polite)
- [PASS] Empty state offers one-tap recovery (Clear all filters)
- [PASS] Old bulky dropdown filter grid removed (no f-purpose/f-budget selects, <=2 selects remain)
- [PASS] Size filter data-driven: sizeSqft parsed into listings data
- [PASS] Bedroom filter derived from listing data (bedOptions with 5+ collapse)

## npm build

**PASS** — `npm install && npm run build` (Next.js 14.2.35): compiled successfully, type-check valid, 28/28 static pages generated (16 listing detail pages + 12 routes).
