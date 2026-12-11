# SEO change log

One entry per release. Each entry records what changed, why, how it was tested, and the 7/28/60/90-day checkpoints once it is live.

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
