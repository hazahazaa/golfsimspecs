# Steps 10-12: prepared, not running yet (2026-12-16)

Constraints: free phase (no paid tools), no social accounts for now (Lucas), Search Console not readable from cloud sessions, web actions only through Lucas's Chrome.

## Step 10: external presence (prepared)
Where buyers of a $500–8,000 sim ask questions, ranked by fit. Rule: answer the question in full in the post; link only when our table/calculator is the answer; never more than 1 link per thread; disclose "I help run golfsimspecs.com" when linking.
| Platform | Why | Our asset to share | Status |
|---|---|---|---|
| Reddit r/Golfsimulator, r/golf | Most-cited source in AI answers for "which launch monitor" | room size calculator, space chart, true-cost study | needs an aged account; no social for now → **parked** |
| GolfSimulatorForum.com, GolfWRX "Golf Simulators" board | Long-lived threads rank on Google | projector throw calculator, package return table | forum accounts = Lucas decision (already in site2 audit, item 2) |
| Quora (golf simulator / launch monitor topics) | Indexed answers, low effort | ceiling height chart | parked (social) |
| YouTube sim channels (comments, email pitch) | Builders compare costs | true-cost study embed | via backlink routine, adjacent-niche pitch |
| Embeds (widget pages) | Tool embeds carry a credit link | all 8 tools have embed code | live; pitched in daily backlink routine |
| Retailer blogs (Shop Indoor Golf, PlayBetter, Rain or Shine, Carl's Place) | Future advertisers | cite them; offer data for their guides once programs are approved | after approval |

Ready-to-use answer snippets (answer first, link last) live with the outreach playbook; add new ones there when a page ships.

## Step 11: measurement (prepared)
| KPI | Source | How (free) | Cadence |
|---|---|---|---|
| Positions + impressions on the 5 revenue keywords and their pages | GSC Performance, filter by page | Lucas's Chrome (or the private dashboard once its repo + secrets exist) | weekly from Feb 2027 (GSC analysis task, Mondays) |
| AI citations (ChatGPT, Gemini, Perplexity, AI Overviews) | 10 prompts in 03-cited-sources.md | log in `ai-citations.csv` via Lucas's Chrome | monthly |
| **Commercial requests** = clicks toward a seller | GA4 events `affiliate_click` (rel=sponsored, live once a program is approved) and `cta_click` | GA4 > Events; report per page and per partner | weekly once a program is live |
| Money-page share and buying-path coverage | `node scripts/link-suggest.mjs` | "Money link" column must stay all yes | every writer run |
| Sales | Awin (clickref = site id), Affiliatly/UpPromote dashboards | monthly | monthly |

Targets for the review at month 3 (end Feb 2027): each money page indexed with impressions on its keyword; ≥1 AI citation for a room/cost query; first `affiliate_click` events within a week of the first approval.

## Step 12: rework pages with impressions that underperform (protocol)
Run monthly from February 2027 with GSC data (last 28 days):
1. Export queries × pages. Keep pages with **≥100 impressions and position 5–20**, or **position ≤5 and CTR below ~2%**.
2. Priority = impressions × (money page ? 2 : 1).
3. For each page, in this order:
   - Title/description: put the exact query wording and a number in the first 50 chars (CTR fix).
   - First paragraph under the H1: answer the top query in 40–60 words with a number.
   - Add the missing commercial questions from 01-revenue-keywords.md as H2 or FAQ, sourced from docs/knowledge-base.
   - Refresh every price older than 3 months; bump `updated:` only when the content truly changed.
   - Add 2–3 in-body links from closer pages (link-suggestions.md) to the page.
4. Re-measure 4 weeks later; log the change and the result in this file.

Until GSC is readable, the proxy for "impressions but underperforming" is: money pages with the fewest contextual inbound links (see link-suggestions.md), handled on 2026-12-16.
