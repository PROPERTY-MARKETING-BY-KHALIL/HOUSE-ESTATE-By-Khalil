# QA Report — Next.js / Vercel build (House & Estate)

Generator: `build_vercel.py` · Date: 2026-12-04 · Result: **28/28 PASS**

- [PASS] All required Next.js project files exist — 30 files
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

## npm build

**RUN — PASS** (this VM, 4 Dec 2026; Node v24.22.1, npm 10.9.4)

- `npm install` — added 104 packages, no errors.
- `npm run build` (Next.js 14.2.35) — **Compiled successfully**, TypeScript type
  check passed, **28/28 static pages generated**:
  `/`, `/_not-found`, `/about`, `/services`, `/privacy`, `/terms`, `/contact`,
  `/sell`, `/rate-list`, `/projects`, and all **16 listing detail pages**
  (`/projects/karachi/<slug>`, SSG via `generateStaticParams`).
- First Load JS: 87.3 kB shared; heaviest route `/projects` at 97.6 kB.
- The project was regenerated from `build_vercel.py` after bumping the Next.js
  pin from 14.2.30 (flagged by npm with a Dec 2025 security advisory) to
  **14.2.35**, then re-QA'd (28/28) and re-built — PASS again.
- Regression check: the SAMPLE demo profile (`demo-business.json`) was also
  generated with `build_vercel.py`, QA'd 28/28 and built successfully
  (20/20 pages), exercising the branches House & Estate does not use
  (stats counters, rate table, email rendering, certifications).
