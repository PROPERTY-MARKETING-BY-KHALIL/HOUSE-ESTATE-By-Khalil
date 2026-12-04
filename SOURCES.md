# Image Sources — House & Estate website

All photos below are the agency's OWN listing photos, downloaded 4 Dec 2026 from
Zameen.com (media.zameen.com CDN). No stock photos were used and no images were
generated. The agency has no findable Facebook/Instagram photo presence; Zameen.com
is its only photo source found.

## Downloaded originals (in `assets/`)

| File | Zameen photo ID | Source listing (agency's own) | Source URL |
|---|---|---|---|
| showroom-chandni-chowk.jpg | 306716794 (800x600) | "Get In Touch Now To Get Rent Lease A Prime Location Showroom In Karachi", Chandni Chowk Society — Zameen ID 54687198 | https://media.zameen.com/thumbnails/306716794-800x600.jpeg (listing: https://www.zameen.com/Property/gulshan_e_iqbal_chandni_chowk_society_get_in_touch_now_to_get_rent_lease_a_prime_location_showroom_in_karachi-54687198-19982-4.html) |
| portion-dhoraji-1.jpg | 300220605 (800x600) | "3 Bed D/D Portion For Rent", Dhoraji Colony — agency's Upper Portions for Rent list on Zameen | https://media.zameen.com/thumbnails/300220605-800x600.jpeg |
| portion-hill-park.jpg | 301031751 (800x600) | "4 Bed D/D Portion For Rent Location: Share A Faisal", Hill Park — same agency list | https://media.zameen.com/thumbnails/301031751-800x600.jpeg |
| portion-bahadurabad.jpg | 307181619 (800x600) | "Beautiful Portion For Rent", Bahadurabad — same agency list | https://media.zameen.com/thumbnails/307181619-800x600.jpeg |
| portion-sharfabad.jpg | 307476174 (800x600) | "Beautiful Property Upper Portion", Sharfabad — same agency list | https://media.zameen.com/thumbnails/307476174-800x600.jpeg |
| portion-dhoraji-2.jpg | 309759221 (800x600) | "Very Good Portion", Dhoraji Colony — same agency list | https://media.zameen.com/thumbnails/309759221-800x600.jpeg |

Agency list page the portion photos came from:
https://zameen.com/Rentals_Upper_Portions/Karachi-2-1.html?agent_id=206560
(400x300 thumbnails were served there; the same photo IDs at 800x600 are the same
photos on the same Zameen CDN.)

## Which photo each listing card/detail page shows

- Listings 12–16 (the five Upper Portion rentals) and listing 2 (Chandni Chowk
  showroom) show **their own** Zameen photo.
- Listings 1 and 3 (Block 14 shop, Scheme 33 showroom) had no retrievable photo of
  their own; per the build instruction they show the agency's own Chandni Chowk
  showroom photo (an agency commercial listing in the same Stadium Road area).
- Listings 4–11 (houses/flats/portions for sale or rent) — Zameen detail pages did
  not expose their gallery photos to download; per the build instruction they show
  the nearest agency-area photo from the set above (Bahadurabad / Sharfabad /
  Dhoraji / Hill Park portion photos). These are area photos from the agency's own
  listings, **not** photos of those specific properties.

## Agency / listing sources (data)

- Agency profile: https://www.zameen.com/agents/Karachi/HOUSE_%26_ESTATE_Real_Estate-206560/
  (About text, agent Muhammad Hanzala, "Member since 2026")
- Listing data (title, price, size, description) copied from the agency's Zameen
  listing pages; Zameen IDs are shown in each listing's features on this site.
- Office address and primary phone 0332-3244021: provided by the owner-side user
  from the agency's Zameen listing card.
- NOT used on the site: directory number 0321-2441848 (agency.com.pk /
  branches.pk only; not on the agency's Zameen profile) — recorded in the intake
  JSON notes only.

## Update — 4 Dec 2026 (post-review fixes)

- `portion-dhoraji-2.jpg` was a portrait phone screenshot (360x800) with thick
  black letterbox bars. The bars were detected programmatically (near-black
  rows: 82 px top + 82 px bottom) and cropped off with PIL; the file is now
  360x636. No other photo was altered.
- Zameen.com watermarks on the 6 photos are the agency's own listing marks and
  were left exactly as downloaded — no watermark removal was attempted.
- Listings 1, 3 and 4–11 now carry a visible on-site label: "Representative
  area photo — actual property photos available on WhatsApp" (intake field
  `image_note: "representative"`). Listings 2 and 12–16 (own photo) carry no
  label.
