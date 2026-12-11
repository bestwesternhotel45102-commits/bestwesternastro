# Technical audit

Date: 2026-12-10. Method: production build (`npm run build`, 33 pages) audited page by page with a script; live status codes checked from outside. Core Web Vitals and Cloudflare settings were not measurable from the audit network.

Implementation status is in the "Status" section at the end. The findings table records the site as it was audited.

## Findings

| ID  | Severity | Finding                                                                                                                                                                                         | Affected                                              | Recommended fix                                                                                                                                 | Needs owner?                    |
| --- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| T1  | High     | The 7 room pages are missing from the sitemap. `public/sitemap.xml` is hand-written, lists 21 URLs, and every `lastmod` says 2026-04-25.                                                         | `/rooms/*`                                            | Generate the sitemap at build time from the page list, with real dates.                                                                         | No                              |
| T2  | High     | The homepage schema declares `AggregateRating` 4.5 from 47 reviews. The values are hard-coded in `src/data/schema.ts` with no source. Google does not show stars for a business's own rating. | `/`                                                   | Remove it, or keep it only if the owner supplies the source and the figures are shown on the page and kept current.                             | Yes                             |
| T3  | Medium   | `/link-map` is an internal link table that is indexable, has no meta description and no inbound links.                                                                                           | `/link-map`                                           | Set `noindex`.                                                                                                                                  | No                              |
| T4  | Medium   | `www.bestwesternvernalhotel.com` serves the site with a 200 and does not redirect to non-www.                                                                                                    | Whole site                                            | Add a www-to-root redirect rule in the new domain's Cloudflare zone.                                                                            | Yes (their Cloudflare account)  |
| T5  | Medium   | No `<img>` has `width` and `height` attributes. The homepage has 38 images. This risks layout shift (CLS).                                                                                       | All pages                                             | Add dimensions; measure CLS before and after.                                                                                                   | No                              |
| T6  | Medium   | Heavy images: `images/31a.webp` is 2.5 MB, `images/1.webp` 0.7 MB. The built site is 111 MB.                                                                                                     | Pages using them                                      | Resize to display size; serve responsive sizes. Judge by LCP, not by a file-size rule.                                                          | No                              |
| T7  | Medium   | Title claims "Best Hotel in Vernal, Utah". The brief forbids unsupported "best hotel" claims.                                                                                                    | `/best-hotel-in-vernal-utah`                          | Reword the title and H1, or evaluate the page for merging in Phase 2.                                                                           | Yes (page's future)             |
| T8  | Low      | 26 of 28 indexable pages have titles over 60 characters (up to 104); most descriptions exceed 160 (up to 278). Google truncates them; it does not penalize.                                      | Most pages                                            | Rewrite only where Search Console shows high impressions and weak CTR (guide Part 20).                                                          | No                              |
| T9  | Low      | `/video` has no `VideoObject` schema.                                                                                                                                                            | `/video`                                              | Add it once the final video, thumbnail and upload date are known.                                                                               | Yes (video facts)               |
| T10 | Low      | The FAQ page's email link is a hard-coded Cloudflare email-protection URL (`/cdn-cgi/l/email-protection#…`) copied from the legacy HTML. It breaks if that Cloudflare feature is off.           | `/faq`                                                | Replace with a `mailto:` built from `BUSINESS.email`.                                                                                           | No                              |
| T11 | Low      | `robots.txt` does not name OAI-SearchBot, Claude-SearchBot or Bingbot. They are allowed by the wildcard rule, so this is not a block.                                                            | `robots.txt`                                          | Optional: name the search crawlers explicitly. Leave training-crawler lines as the owner set them.                                              | No                              |
| T12 | Low      | `npm run verify:schema` fails on a false positive: `HotelRoom` nodes match its hotel pattern.                                                                                                    | `scripts/verify-schema-entity.mjs`                    | Fix the pattern so the check can gate deploys.                                                                                                  | No                              |
| T13 | Low      | `sync.ffs_db` (a file-sync database) is untracked in the repository root.                                                                                                                        | Repository                                            | Add to `.gitignore`.                                                                                                                            | No                              |
| T14 | Low      | `package.json` name is still `best-western-vernal-inn`. Internal only; not published.                                                                                                            | `package.json`                                        | Rename when convenient.                                                                                                                         | No                              |
| T15 | Info     | 16 pages carry `FAQPage` schema. Harmless; no rich result since May 2026.                                                                                                                        | See discovery report                                  | Keep where the questions are real and visible. Phase 2 reviews the questions themselves.                                                        | No                              |

## Checked and found sound

- Every indexable page has exactly one H1, a unique title, a self-referencing canonical on the primary domain, and Open Graph image metadata.
- No duplicate titles. No broken internal links. No missing image files. Every content image has alt text (the one empty `alt` is the lightbox placeholder).
- `noindex` is set only on utility pages (`/corporate-rates`, `/pass`, `/go/*`, `/404`).
- Old domain and legacy paths redirect with 301s. `http://` redirects to `https://`.
- No brand-rule violations in the built HTML: no "Vernal Inn", "extended stay", "Executive Inn" or the retired promo code.
- Booking buttons all use the single booking URL and carry a tracking attribute.

## Not verified

| Item                                                        | Why                                                          | How to verify                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------- |
| Core Web Vitals (LCP, INP, CLS)                             | Audit network blocks the site; no field data access          | PageSpeed Insights and the Search Console CWV report                |
| Cloudflare bot and AI-crawler settings on the new zone      | Zone is in the owner's account                               | Cloudflare dashboard → Security → Bots, and AI Crawl Control        |
| Crawler user-agent responses (Googlebot, OAI-SearchBot, …)  | Same network block                                           | Request the homepage with each user agent from an unfiltered network |
| Indexing state of old and new domains                       | No Search Console access                                     | Page indexing report on both properties                             |
| Booking link end to end                                     | BestWestern.com refuses automated requests                   | Click through manually on phone and desktop                         |
| Mobile layout                                               | Not run in this phase                                        | Playwright suite and a manual phone check                           |

## Status (2026-12-10)

Fixed locally, awaiting owner review, not yet live: T1, T2, T3, T5, T10, T12, T13, T14. Details and test results are in CHANGELOG.md.

| ID  | Status                                                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- |
| T4  | Awaiting the owner: change documented below.                                                                                            |
| T6  | Closed without change. The oversized files are not used by any page; the largest image a page loads is 464 KB and all are WebP.         |
| T7  | Awaiting Search Console data and an owner decision on the page.                                                                         |
| T8  | Deferred to Phase 2; titles are rewritten only where data shows weak CTR.                                                               |
| T9  | Withdrawn. The owner ruled out the transformation video section. `VideoObject` for the existing video page stays a low-priority option. |
| T11 | Not started; optional.                                                                                                                  |
| T15 | No action.                                                                                                                              |

New finding from the schema review: the homepage hotel schema declares `starRating: 3` with no recorded source. Removed on the owner's instruction, 2026-12-10.

## T4 — exact change required

Goal: `www.bestwesternvernalhotel.com/anything` returns a 301 to `https://bestwesternvernalhotel.com/anything`.

Where: the Cloudflare account that holds the **bestwesternvernalhotel.com** zone (not the developer's account).

1. Open the bestwesternvernalhotel.com zone → **Rules → Redirect Rules → Create rule**.
2. Choose the template **Redirect from WWW to root**. It fills in: match `https://www.*`, target `https://${1}`, status 301, preserve query string.
3. Confirm the `www` DNS record is **Proxied** (orange cloud). It already serves the site, so it should be.
4. Deploy.

Nothing else changes: no DNS records are added or removed, nameservers stay as they are, and the `www` custom domain stays attached to the Pages project. Canonical tags already point to the non-www address, so the canonical strategy is unchanged.

Check afterwards: `https://www.bestwesternvernalhotel.com/rooms/studio-king` must answer 301 with `Location: https://bestwesternvernalhotel.com/rooms/studio-king`.

Status: not done. Needs access to that Cloudflare account, or the owner can follow the steps.
