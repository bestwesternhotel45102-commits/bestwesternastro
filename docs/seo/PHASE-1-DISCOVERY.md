# Phase 1 — Discovery

Date: 2026-12-10. Site: https://bestwesternvernalhotel.com/. Governing strategy: SEO Master Guide v3.0.

Status: **complete for everything that can be inspected from the repository and from outside.** Search Console, Analytics, Google Business Profile and the new domain's Cloudflare zone were not accessible, so nothing in this report is based on traffic data. No site code was changed in this phase.

## 1. Decisions needed from the owner before Phase 3

These block or shape later work. Details are in the sections below.

1. **Hotel name.** The project brief calls the hotel "Best Western Vernal Inn". The site has used "Best Western Vernal Hotel" since 2026-11-18, on the owner's instruction that Best Western allows "hotel" only. The official booking URL reads `best-western-naples-vernal-hotel`. The exact name on BestWestern.com and on the Google Business Profile must be confirmed, and one name used everywhere.
2. **Executive Inn transformation story.** The brief asks for a "from Executive Inn to Best Western" section and video. On 2026-11-18 the owner had every mention of the Executive Inn removed from the site. These two instructions conflict. Nothing has been restored.
3. **"Extended stay" wording.** The brief uses it throughout. The owner's standing rule is that the phrase must not appear; the site says "long stays" and "weekly and monthly stays". Search demand for "extended stay hotel Vernal" is real, so this is a trade-off between brand rules and search wording.
4. **Review rating in schema.** The homepage declares a 4.5 rating from 47 reviews in structured data. The number is hard-coded and has no recorded source. See TECHNICAL-AUDIT.md, item T2.
5. **Access.** Search Console, GA4 (`G-P9C6GT9BQ0`), Google Business Profile, Bing Webmaster Tools, and the Cloudflare account that holds bestwesternvernalhotel.com.

## 2. Domain report

| Item                                       | Finding                                                                                                                                                                                                                                              | How verified                                                                |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Primary domain                             | `bestwesternvernalhotel.com`. Set as `site` in astro.config.mjs; every canonical, the sitemap and robots.txt use it.                                                                                                                                 | Build output, all 33 pages                                                  |
| New domain live                            | Yes. Homepage returns 200 from Italy, Serbia and the US. `http://` redirects to `https://` with a 301.                                                                                                                                               | External checker, 2026-12-10                                                |
| `www.bestwesternvernalhotel.com`           | Returns 200 and serves the full site. It does not redirect to the non-www address. Canonical tags point to non-www, so this is a duplicate-host weakness, not an indexing failure.                                                                   | External checker                                                            |
| Old domain `bestwesternvernalinn.com`      | Every URL, with and without `www`, returns a 301 to the same path on the new domain, query string kept. A Cloudflare Redirect Rule does this. It was deployed on 2026-11-19 with the owner's approval, before this brief's "do not change redirects". | Direct request, 2026-12-10                                                  |
| Old page paths                             | `/extended-stay…`, `/petfriendly`, `/weekly-rates`, `/rooms/queen-suite` and 8 other legacy paths 301 to their current pages through `public/_redirects`.                                                                                            | Direct request on 2026-11-19; not re-tested today                           |
| Hosting                                    | Cloudflare Pages, built from GitHub `main`. The new domain is served by a Pages project that is not in the developer's Cloudflare account. The old domain's zone and redirect rule are in the developer's account.                                   | Wrangler project list; DNS nameservers differ per domain                    |
| Repository                                 | `bestwesternhotel45102-commits/bestwesternastro` (transferred from `angeloanthony`).                                                                                                                                                                 | `git remote -v`                                                             |
| Search Console change of address           | Not confirmed as done.                                                                                                                                                                                                                               | —                                                                           |
| Authorization to use the Best Western name | Not verifiable from the repository. The booking link goes to the hotel's own page on BestWestern.com (property 45102).                                                                                                                               | —                                                                           |
| This network                               | The network this audit ran from blocks the new domain with a web filter. Live response headers, crawler user-agent tests and PageSpeed could not be run from here.                                                                                   | 403 "Forbidden" page signed by a security proxy; the site is 200 externally |

The old domain must stay registered and on Cloudflare, or its redirects stop.

## 3. Technology

- Astro 6 static site, `build.format: 'file'`, so pages are flat `.html` files; Cloudflare serves them at extensionless URLs. Preact islands for a few interactive parts.
- Single sources of truth: `src/data/business.ts` (name, address, phone, booking URL), `src/data/rates.ts` (prices), `src/data/rooms.ts`, `src/data/schema.ts`.
- All navigation is plain `<a href>`; page content is in the built HTML. No content depends on JavaScript to render.
- Checks available: `npm run build`, `typecheck`, `lint`, `format:check`, `check:encoding`, `verify:schema`, `verify:pages`, Playwright visual tests.
- Production build run today: 33 pages, no errors.

## 4. Page inventory

33 built pages; 28 indexable. Type is a first classification under the guide's money/traffic split and needs Search Console data to confirm.

| URL                                      | Type          | Words | In sitemap | Note                                                              |
| ---------------------------------------- | ------------- | ----- | ---------- | ----------------------------------------------------------------- |
| `/`                                      | Money         | 3,081 | Yes        | Hero, room cards with prices, amenities, gallery, FAQ, booking    |
| `/rooms/studio-queen`                    | Money         | 1,161 | **No**     |                                                                   |
| `/rooms/studio-king`                     | Money         | 1,178 | **No**     |                                                                   |
| `/rooms/studio-two-queen`                | Money         | 1,192 | **No**     |                                                                   |
| `/rooms/accessible-studio-king`          | Money         | 1,276 | **No**     |                                                                   |
| `/rooms/pet-friendly-room`               | Money         | 1,179 | **No**     |                                                                   |
| `/rooms/pet-friendly-studio-two-queen`   | Money         | 1,214 | **No**     |                                                                   |
| `/rooms/studio-jacuzzi-king`             | Money         | 1,208 | **No**     |                                                                   |
| `/long-stay-hotel-vernal-utah`           | Money         | 1,352 | Yes        | Overlaps the three pages below                                    |
| `/weekly-hotel-rates-vernal-utah`        | Money         | 1,483 | Yes        |                                                                   |
| `/workforce-housing-vernal-utah`         | Money         | 1,285 | Yes        |                                                                   |
| `/oilfield-housing-vernal`               | Money         | 1,762 | Yes        |                                                                   |
| `/pet-friendly-hotel-vernal-utah`        | Money         | 885   | Yes        | Overlaps the page below                                           |
| `/dog-friendly-hotel-vernal`             | Money         | 1,586 | Yes        |                                                                   |
| `/best-hotel-in-vernal-utah`             | Money         | 1,198 | Yes        | Title claims "Best Hotel in Vernal"; the brief forbids that claim |
| `/cheap-hotel-vernal-utah`               | Money         | 1,198 | Yes        |                                                                   |
| `/naples-utah-hotel`                     | Location      | 1,526 | Yes        | Location-test candidate                                           |
| `/hotel-near-jensen-utah`                | Location      | 1,864 | Yes        | Location-test candidate                                           |
| `/hotel-near-vernal-airport`             | Location      | 848   | Yes        | Location-test candidate                                           |
| `/hotel-near-dinosaur-national-monument` | Landmark      | 2,219 | Yes        | The guide's own example of a legitimate landmark page             |
| `/hotel-near-flaming-gorge`              | Landmark      | 913   | Yes        |                                                                   |
| `/hotel-near-red-fleet-state-park`       | Landmark      | 882   | Yes        |                                                                   |
| `/hotel-near-ashley-national-forest`     | Landmark      | 2,501 | Yes        |                                                                   |
| `/things-to-do-vernal-utah`              | Traffic       | 1,901 | Yes        |                                                                   |
| `/vernal-utah-travel-guide`              | Traffic       | 1,744 | Yes        |                                                                   |
| `/explore`                               | Traffic       | 2,560 | Yes        |                                                                   |
| `/faq`                                   | Support       | 1,041 | Yes        |                                                                   |
| `/video`                                 | Support       | 619   | Yes        | No VideoObject schema                                             |
| `/link-map`                              | Internal tool | 659   | No         | Indexable, no description, no inbound links                       |
| `/corporate-rates`, `/pass`              | Utility       | —     | No         | `noindex`, correct                                                |
| `/go/best-western-vernal`                | Redirect stub | —     | No         | `noindex`, correct                                                |
| `/404`                                   | Error page    | —     | No         | `noindex`, correct                                                |

Pages the brief lists that do **not** exist as separate URLs: a rooms index, an amenities page, a location and directions page, a contact page, an about page. The homepage carries that content in sections. Whether any deserves its own URL is a Phase 2 question.

### Overlap measured

Text similarity of main content (0 = unrelated, 1 = identical):

| Pair                                | Similarity |
| ----------------------------------- | ---------- |
| Studio King ~ Studio Queen          | 0.68       |
| Red Fleet ~ Flaming Gorge           | 0.49       |
| Vernal Airport ~ Red Fleet          | 0.48       |
| Long stay ~ Workforce housing       | 0.38       |
| Long stay ~ Weekly rates            | 0.35       |
| Pet friendly ~ Dog friendly         | 0.31       |
| Best hotel ~ Cheap hotel            | 0.29       |
| Workforce housing ~ Oilfield housing | 0.25       |
| Naples ~ Jensen                     | 0.19       |

No pair is a copy with a place name swapped. Room pages share a template, which is expected. The risk is not duplicate text; it is several pages aimed at the same intent (four long-stay pages, two pet pages). Search Console will show whether they compete for the same queries.

## 5. Booking and contact paths

- Every booking button links to the hotel's page on BestWestern.com (`BUSINESS.bookingUrl`, property 45102). The homepage has 13. Each carries `data-track="book_click"` for GA4.
- Phone links use `tel:4357896625`; the homepage has 11.
- BestWestern.com returns 403 to automated requests, so the booking link could not be machine-tested. It needs a manual click-through.
- A booking completes on BestWestern.com. The site can measure the click, not the reservation.
- The published email is `surestayplus53027@gmail.com`. It names a different Best Western brand and should be confirmed.

## 6. Structured data today

- Homepage: `Hotel/LodgingBusiness` with address, geo, brand, 14 amenity features, `AggregateRating`, breadcrumb, FAQ.
- Room pages: `HotelRoom` with bed details and an `Offer` priced from `rates.ts`, plus breadcrumb.
- Landmark pages: `Place` / `TouristAttraction`, breadcrumb, FAQ.
- 16 pages carry `FAQPage`. It is harmless and no longer produces a Google rich result.
- Schema is assigned by page type already. There is no sitewide LocalBusiness block.
- `npm run verify:schema` fails on a known false positive (room nodes match its hotel pattern). Not caused by recent work; unresolved.

## 7. Crawler access

`robots.txt` allows all crawlers and links the sitemap. Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and Claude-SearchBot are allowed through the wildcard rule. GPTBot, Google-Extended and ClaudeBot (training) are explicitly allowed; that is the owner's existing choice and was not changed.

Not verified: whether Cloudflare's bot or AI-crawler settings on the new zone block any of them. That needs the owner's Cloudflare account.

## 8. Not done in this phase

- No Search Console, GA4, GBP or Bing data reviewed.
- No Core Web Vitals measured.
- No competitor research.
- No Google Business Profile or citation audit.
- No AI-search test panel run.
- The rest of the brief's documents (keyword map, content plan, local, AI, schema, competitor, conversion, measurement) are not started; they belong to Phase 2.
