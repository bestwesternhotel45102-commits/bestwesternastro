# Master SEO roadmap

Site: https://bestwesternvernalhotel.com/. Strategy: SEO Master Guide v3.0. Last updated: 2026-12-10.

## Status

| Phase | Scope                    | Status      | Blocked by                                                    |
| ----- | ------------------------ | ----------- | ------------------------------------------------------------- |
| 1     | Discovery                | Completed   | —                                                             |
| 2     | Strategy                 | Not started | Search Console and GBP access for the data-driven parts       |
| 3     | Technical foundation     | In progress | First batch done locally, awaiting review; T4 needs Cloudflare access |
| 4     | Core money pages         | Not started | Hotel name, amenity facts (FACTS-REQUIRING-VERIFICATION.md)   |
| 5     | Supporting content       | Not started | Phase 2 intent map                                            |
| 6     | Local authority          | Not started | GBP access; confirmed name                                    |
| 7     | AI search                | Not started | Cloudflare access for crawler settings                        |
| 8     | Conversion               | Not started | —                                                             |
| 9     | Verification             | Not started | —                                                             |
| 10    | Post-launch monitoring   | Not started | Search Console access                                         |

Documents written: PHASE-1-DISCOVERY.md, TECHNICAL-AUDIT.md, FACTS-REQUIRING-VERIFICATION.md, CHANGELOG.md, this roadmap. The other documents the brief lists are not started.

## Owner decisions (2026-12-10)

1. **Name.** Decided 2026-12-23: the official Best Western name, **"Best Western Naples/Vernal Hotel"** (property 45102, 1935 S 1500 E, Naples, UT 84078, as on BestWestern.com), is used everywhere: site, schema, listings. "Best Western Vernal Inn" is not used. The short header mark "Best Western · Vernal" is a logo label, not the listed name. (Before 2026-12-23 the working name was "Best Western Vernal Hotel".)
2. **Executive Inn.** Not mentioned anywhere: no history section, no before-and-after, no transformation video section, and not in metadata, schema, alt text or supporting content.
3. **Extended stay.** The hotel is also an extended-stay property, and the earlier ban on the phrase is withdrawn. It is part of the positioning: a comfortable traditional hotel and a convenient extended-stay option. Use it naturally in titles, descriptions, headings, copy and FAQs where relevant. Conditions: do not imply every room has a kitchenette; say which room types do; do not invent weekly or monthly rates, discounts, minimum stays or packages; confirm any extended-stay policy with management; do not build several pages for the same extended-stay search.
4. **Review rating.** Unsourced rating and review count removed. None to be added back without a documented source shown to the owner first.
5. **Overlapping pages.** The four long-stay pages and the two pet pages are not to be deleted, merged, redirected or substantially rewritten until Search Console data supports a recommendation. Missing data is not evidence that a page has no value.
6. **www redirect.** Approved in principle; the change is documented in TECHNICAL-AUDIT.md and waits for access.
7. **Review before release.** Changes are not committed or pushed until the owner has seen the results.

### What the extended-stay decision means for the plan

No page has been reworded yet. The site currently says "long stays" everywhere, and the main page moved from `/extended-stay-hotel-vernal-utah` to `/long-stay-hotel-vernal-utah` on 2026-11-18, with 301s from the old address. Phase 2 will use Search Console queries to choose **one** primary extended-stay page from the four overlapping ones, then propose its title, heading and wording, and say whether its address should move back. Changing the address again means a second redirect on a page that just moved, so it needs evidence first.

## What Phase 1 changes about the brief

The brief assumes a site that needs building out. The site already has 28 indexable pages, room pages with priced schema, landmark pages, a single booking URL and a clean technical base. Under the guide's rules, the work is mostly **decide, consolidate and verify**, not create.

- The brief's page list (rooms, amenities, location, contact, about) should be tested against the existing homepage sections before any new URL is made.
- The site has more intent overlap than gaps: four long-stay pages, two pet pages, three small location pages. Phase 2 decides which to merge, using Search Console queries.
- The brief's name and Executive Inn story conflicted with earlier owner instructions. Both were decided on 2026-12-10; see above.

## Phase 3 — proposed work, in order

Work that needs no owner decision and can start on approval:

1. T1: generate the sitemap at build time, including room pages.
2. T3: `noindex` on `/link-map`.
3. T10: replace the hard-coded email-protection link.
4. T5 and T6: image dimensions and oversized images, measured against Core Web Vitals.
5. T12: repair the schema check so it can gate deploys.
6. T13, T14: repository housekeeping.

Work that waits for the owner:

7. T2: remove or source the review rating.
8. T4: www redirect in the new domain's Cloudflare zone.
9. T7: the "Best Hotel" page.

## Phase 2 — what it will produce

- Keyword and intent map from Search Console queries (both the old and new domain properties), mapped to existing URLs.
- A keep / upgrade / merge / leave decision for every page, using the guide's Part 20 rules and the four-part location test for the seven location and landmark pages.
- Local audit: Google Business Profile, BestWestern.com listing, Bing Places, Apple, Tripadvisor, chamber and tourism listings, checked for one consistent name, address and phone.
- Competitor matrix for Vernal hotels, from published information only.
- Conversion audit on phone and desktop.
- Measurement plan: GA4 events that exist (`book_click`), what is missing (phone clicks, outbound booking by page), and the limit that a completed reservation is recorded on BestWestern.com, not here.
- Fixed AI-search question panel, tested monthly.

## Access needed

| Access                                               | Used for                                   |
| ---------------------------------------------------- | ------------------------------------------ |
| Search Console, old and new domain properties        | Intent map, page decisions, change of address, indexing |
| GA4 property `G-P9C6GT9BQ0`                          | Conversion baseline                        |
| Google Business Profile                              | Local audit                                |
| Bing Webmaster Tools                                 | Bing and Copilot indexing                  |
| Cloudflare zone for bestwesternvernalhotel.com       | www redirect, bot and AI-crawler settings  |

## Checkpoints after each release

Day 7: indexed? Day 28: impressions? Day 60: positions moving? Day 90: traffic and booking clicks? Results go in CHANGELOG.md, which starts with the first site change.
