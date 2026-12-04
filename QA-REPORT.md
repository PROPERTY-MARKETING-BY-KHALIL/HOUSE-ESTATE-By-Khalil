# QA Report — House & Estate

Date: 04 Dec 2026
Profile: house-and-estate.json · Output: output/house-and-estate · Listings: 16

| # | Check | Result | Detail |
|---|-------|--------|--------|
| 1 | Core files exist (11) | **PASS** |  |
| 2 | Detail pages = listings | **PASS** | 16 pages / 16 listings |
| 3 | No placeholder/template text left | **PASS** |  |
| 4 | Devanagari characters = 0 | **PASS** | count=0 |
| 5 | Filter data on all cards (type/city/status/budget/purpose) | **PASS** | cards=16 |
| 6 | Purpose filter present (f-purpose + options) | **PASS** |  |
| 7 | Animated counters present for every stat | **PASS** | no stats in intake — section correctly omitted |
| 8 | WhatsApp links valid wa.me format + intake number | **PASS** | 20 unique links |
| 9 | Forms present (contact/rate-list/sell + consent + localStorage) | **PASS** |  |
| 10 | All local src/href resolve at page depth (incl. app.js/style.css) | **PASS** |  |
| 11 | Detail pages use ../../app.js (no depth bug) | **PASS** |  |
| 12 | No empty mailto links (email omitted when empty) | **PASS** |  |
| 13 | No empty containers (ul / .tags / .stats / blockquote) | **PASS** |  |
| 14 | Footer copyright contains current 4-digit year | **PASS** |  |
| 15 | Card descriptions end at whole words (or …) | **PASS** |  |
| 16 | No 'Book Your Plot' CTA when zero plot listings | **PASS** |  |
| 17 | No AI-assistant text when module disabled | **PASS** |  |
| 18 | Representative-photo label on flagged listings only | **PASS** | flagged=10, card labels=16 |
| 19 | Rate table has data rows (or is hidden) | **PASS** | table hidden, request-rates message shown |
| 20 | No source/meta notes leaked into public copy | **PASS** |  |
| 21 | No blank Bedrooms/Bathrooms spec labels | **PASS** |  |
| 22 | Name / phone / address identical on every page | **PASS** |  |
| 23 | Listings ordered available-first (projects page) | **PASS** |  |

**Overall: 23/23 PASS**
