# GolfSimSpecs site audit (2026-11-28)

Scope: live site https://golfsimspecs.com (12 URLs in the sitemap on audit day), the 14 queued guides in `src/content/guides/`, homepage UX, backlink readiness. Method: full crawl of the sitemap, on-page checks per URL, internal link check, browser review (desktop, light and dark), validation of every article image.

## Summary
| Area | Status | Notes |
|-|-|-|
| Indexability (robots, sitemap, canonicals, HTTPS) | OK | robots allows all, sitemap-index valid, every canonical self-referencing, HTTP→HTTPS 301, www→apex 301 with path and query kept |
| Status codes | OK | 12/12 URLs return 200, 0.35–0.8 s TTFB+download |
| Titles / descriptions | OK | All present and unique. Homepage title 61 chars (fine). Privacy description short (92 chars), low priority |
| H1 | OK | One H1 per page (homepage H1 is visually hidden, the visible headline is a styled paragraph) |
| Structured data | OK | Organization + WebSite (home), BreadcrumbList (all), CollectionPage (hubs), Article + FAQPage + WebApplication (calculator) |
| Open Graph | OK | og:image on every page |
| Internal links | OK | 17 unique internal links, 0 broken |
| Security headers | OK | HSTS, X-Frame-Options, nosniff, referrer-policy |
| Content live | GAP | 0 articles live; first guide publishes 2026-11-29, then 1/day to 2026-12-12 |
| Homepage conversion | FIXED | Calculator (main linkable asset) was not linked from the homepage, no call-to-action in the hero |
| Images | FIXED | 28 Unsplash ids all valid; one in-body photo was used in two projector guides (swapped) |
| Speed (PageSpeed Insights) | NOT MEASURED | Public API quota exhausted on audit day. Re-run once guides are live |

## Fixes made
1. Homepage: "Check if your room fits" button in the pre-launch hero + persistent "Free tool: Golf simulator room size calculator" block above Quick answers (commit b4d7edb). Button colours meet contrast in both themes; amber stays reserved for affiliate buttons.
2. Duplicate photo in the lumens guide replaced (commit cb42b64).

## Queued content check (14 guides)
All guides: 1,200–1,800 words, 5–17 sources, 4–7 internal links, hero image + one in-body photo, all ids returning images. Publish order: room size (11/29), launch monitor space (11/30), ceiling height (12/1), radar vs photometric (12/2), subscriptions (12/3), projector throw (12/4), cost (12/5), garage (12/6), measured vs calculated (12/7), short throw vs standard (12/8), basement (12/9), accuracy (12/10), lumens (12/11), package vs DIY (12/12).

## Recommendations (priority order)
1. Run PageSpeed Insights (mobile + desktop) on the homepage, the calculator and the first live guide once 2–3 guides are up; fix anything under 90.
2. Fill GA4 and Clarity ids in `src/data/site.ts` so traffic is measured from day one.
3. Build the next linkable assets already planned: projector throw calculator page and launch monitor space chart (free to cite, CC BY 4.0).
4. After each guide goes live, check it in Search Console URL Inspection and request indexing for the first 5–7.
5. Start tier A outreach around 2026-12-02, once the room size, ceiling height and space guides are live (see `docs/outreach.csv`).
6. Low priority: lengthen the privacy page description to ~140 chars; consider a visible H1 on the homepage once a lead story is shown.
7. Mid-February 2027: first Search Console review (queries at positions 8–20, low CTR pages) per the outreach playbook.

## Backlink readiness
- Linkable asset live: room size calculator. 15 prospects logged in `docs/outreach.csv` (tiers A–C), competitors and retailer blogs excluded, forums only for genuine answers.
