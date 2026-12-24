# SEO change log

One entry per release. Each entry records what changed, why, how it was tested, and the 7/28/60/90-day checkpoints once it is live.

## 2026-12-23 — Official name and city: Best Western Naples/Vernal Hotel, Naples

Status: **implemented and verified locally. Not committed, not pushed, not live.** Awaiting owner review.

Why: BestWestern.com lists property 45102 as "Best Western Naples/Vernal Hotel", 1935 S 1500 E, **Naples**, UT 84078. The site said "Best Western Vernal Hotel" in Vernal. One name, address and phone everywhere is the first fix in the SEO campaign plan, and the online travel agencies copy the Best Western record. The owner adopted the official name on 2026-12-23.

### Changes

| File | Change |
| --- | --- |
| `src/data/business.ts` | `name` is "Best Western Naples/Vernal Hotel"; `address.city` is Naples, so the footer address and every schema `PostalAddress` follow. |
| 38 files in `src/` | 349 uses of "Best Western Vernal Hotel" in titles, descriptions, copy, alt text and JSON-LD now read "Best Western Naples/Vernal Hotel". |
| Pages with a typed-in address | "1935 South 1500 East, Vernal, UT" now reads Naples. |
| 18 pages, "Plan your stay" links | "Near Naples, Utah — no hotel in Naples itself" now reads "Naples, Utah — Our home city, next door to Vernal". It was no longer true. |
| `src/pages/naples-utah-hotel.astro` | Was built on "there is no hotel in Naples; we are minutes away in Vernal". Now says the hotel is in Naples, next door to Vernal: H1, hero, ribbon, intro, local note, two FAQs, title and description. The garbled ZIP-code answer and an "isBest" typo were fixed. |
| `src/components/Footer.astro` | "· Naples, Utah". |
| Unchanged | Domain, URLs, the header mark "Best Western · Vernal", and "Vernal" in copy, which is what most guests search for. |

### After release

- Change the Google Business Profile name to match, or confirm it already does.
- Ask Best Western to check that its own amenity list includes the hot tub.

## 2026-12-22 — Corporate & crew lodging page indexed; public email replaced

Status: **implemented and verified locally. Not committed, not pushed, not live.** Awaiting owner review.

Why: the hotel's 2027 sales plan targets the people who book rooms for crews (oil and gas, rail, construction, government). The site had a corporate request form at `/corporate-rates`, but it was `noindex` and only a form, so a company searching for corporate lodging in Vernal had no page made for it.

### Changes

| File | Change |
| --- | --- |
| `src/pages/corporate-rates.astro` | Now indexed. Rebuilt as the corporate & crew lodging page: what a company account includes, a room table read from `rooms.ts` and `rates.ts`, who we house, how to open an account, the existing request form, an FAQ (with FAQPage schema), breadcrumbs, and a `Service` node that references the hotel by `@id`. Links to the four long-stay pages; none of them was rewritten (owner decision 5). |
| `src/data/rates.ts` | `LONG_STAY_SAVING` / `LONG_STAY_LINE`: "Save up to 22% on stays of 30+ nights", approved by the owner 2026-12-22. No other tier published. |
| `src/data/business.ts` | Public email is now bestwesternhotel45102@gmail.com (owner, 2026-12-22). |
| 12 pages | The old SureStay address was typed into each page's contact block; each now reads `BUSINESS.email`. |
| `src/components/Footer.astro` | "Corporate Lodging" link on every page. |
| `docs/seo/FACTS-REQUIRING-VERIFICATION.md` | Answers to items 4, 7, 8, 11 and 18. |

Owner answers used (2026-12-22): indoor pool and hot tub exist; every room has a kitchenette; the new email; the 22% line. The page does not state a company rate, billing terms, a minimum stay or a government rate as a number.

### Tested

- `npm run build`: 33 pages, sitemap 29 URLs (was 28; `/corporate-rates` added).
- `verify:schema` (one hotel entity, now on 14 pages), `verify:pages`, `check:encoding`, `typecheck`, `lint`, `format:check`: all pass.
- No `surestayplus53027` left in `src/` or `dist/`.
- Viewed in a browser at desktop width and in a 390 px frame: no horizontal scroll; the table hides its Sleeps column on phones as the shared table style intends.

### After release

- Send one test request through the form and confirm it reaches the front desk. The notification address is the `FRONT_DESK_EMAIL` secret of the `lead-notify` Worker, which this repository cannot read; it may still be the old address.
- Request indexing of `/corporate-rates` in Search Console.

## 2026-12-10 — Phase 3, first batch: six authorized technical fixes

Status: **implemented and verified locally. Not committed, not pushed, not live.** Awaiting owner review.

Authorized by the owner on 2026-12-10, together with the decision to remove the unsourced review rating.

### Changes

| Audit ID | Finding                                                                      | Correction                                                                                                                                                                                                                                                             | Files                                                                         |
| -------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| T1       | Sitemap hand-written; 7 room pages missing; every date said 2026-04-25       | The sitemap is now written by the build from the pages actually built. A page is listed when it is not `noindex` and its canonical points at itself. The stale dates are gone; no `lastmod` is emitted (see "Left as is").                                            | `src/integrations/post-build.mjs` (new), `astro.config.mjs`, `public/sitemap.xml` (deleted) |
| T2       | Homepage schema declared 4.5 stars from 47 reviews with no source            | Removed. The code comment already said the figures were "not verified against a review platform"; no source exists in the repository or its documents. Links to the Google review page are unchanged.                                                                  | `src/data/schema.ts`                                                          |
| T3       | `/link-map` was indexable                                                    | Now `noindex, follow`. The page still works and is still reachable; it also drops out of the sitemap automatically.                                                                                                                                                     | `src/pages/link-map.astro`                                                    |
| T10      | FAQ email button used a hard-coded Cloudflare email-protection URL           | Now `mailto:` built from `BUSINESS.email` in `src/data/business.ts`, the same address every other email link on the site already uses. No address was invented or changed.                                                                                              | `src/pages/faq.astro`                                                         |
| T5       | No image had `width`/`height`                                                | The build now adds each local image's real pixel dimensions to its `<img>` tag: 185 tags across the site. One CSS rule keeps the height attribute from acting as a fixed height.                                                                                        | `src/integrations/post-build.mjs`, `src/styles/global.css`                    |
| T12      | `verify:schema` failed on a false positive                                   | The check matched `HotelRoom` as if it were a second hotel. It now matches whole type names only.                                                                                                                                                                       | `scripts/verify-schema-entity.mjs`                                            |
| T13      | `sync.ffs_db` untracked in the repository root                               | Added to `.gitignore`. The file itself was not deleted; it belongs to a local sync tool.                                                                                                                                                                                | `.gitignore`                                                                  |
| T14      | Package name still said "inn"                                                | Renamed to `best-western-vernal-hotel`. Internal only.                                                                                                                                                                                                                  | `package.json`, `package-lock.json`                                           |

### Tests and results

| Test                                                                                             | Before                               | After                                                         |
| ------------------------------------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------- |
| Production build                                                                                 | 33 pages                             | 33 pages, no errors                                           |
| Sitemap URLs                                                                                     | 21, room pages missing               | 28: every indexable page, all 7 room pages, no `noindex` page |
| `/link-map` robots tag                                                                           | `index, follow`                      | `noindex, follow`                                             |
| `AggregateRating` in homepage HTML                                                               | Present                              | Absent                                                        |
| `<img>` tags without dimensions                                                                  | 185                                  | 0 in markup (two script-filled placeholders remain, by design) |
| Rendered size of every image, all 33 pages, at 1280 px and 390 px wide (408 measurements)       | —                                    | Identical to before: 0 differences                            |
| Page heights, same 66 page views                                                                 | —                                    | Identical (one page differed once on a timing fluke and matched on re-run) |
| `npm run verify:schema`                                                                          | Failed (false positive)              | Passes: one hotel entity, one name, one phone, on 13 pages    |
| `npm run verify:pages`                                                                           | —                                    | Passes                                                        |
| `npm run check:encoding`, `typecheck`, `lint`, `format:check`                                    | —                                    | All pass (0 errors, 0 warnings)                               |
| Broken internal links, missing images, duplicate titles, invalid JSON-LD                         | 0                                    | 0                                                             |
| Brand terms in built HTML ("Vernal Inn", "Executive Inn")                                        | 0                                    | 0                                                             |

Not run: the Playwright visual snapshot suite (its baselines predate the November redesign work), and Core Web Vitals (needs the live site; this network blocks it).

### Left as is, with reasons

- **No `lastmod` in the sitemap.** Cloudflare builds from a shallow copy of the repository, so real per-page dates are not available at build time. A wrong date is worse than none, and Google treats the field as optional.
- **The 2.5 MB image (`images/31a.webp`) was not recompressed.** It turned out not to be used by any page, so visitors never download it. The same is true of the other very large files. The largest image any page actually loads is 464 KB; all are already WebP.
- **No recompression of the images in use.** They are already WebP at sensible dimensions. Re-encoding them would lose quality for a small saving, and should be decided on real loading data.
- **No files deleted** other than the replaced hand-written sitemap. Unused images were left in place.

### Still open

- The logo file is 1536 × 1024 pixels and is displayed small. Worth resizing when images are next reviewed.
- `www` redirect: see TECHNICAL-AUDIT.md, "T4 — exact change required".

### Checkpoints (start when this is live)

| Day | Check                                                                  | Result |
| --- | ---------------------------------------------------------------------- | ------ |
| 7   | Search Console has read the new sitemap; room pages shown as submitted | Done 2026-12-10: submitted and read the same day, status Success, 28 discovered pages (all 7 room pages included). |
| 28  | Room pages indexed; `/link-map` dropped from the index                 |        |
| 60  | CLS in the Core Web Vitals report                                      |        |
| 90  | Review                                                                 |        |

## 2026-12-10 — Star class removed from schema

The homepage hotel schema declared `starRating: 3` with no recorded source. Removed on the owner's instruction. File: `src/data/schema.ts`. Tested: build, `verify:schema`, and the built homepage contains no `starRating` or `AggregateRating`.
