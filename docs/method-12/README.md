# The 12-step method on GolfSimSpecs (started 2026-12-16)

| Step | Status | Where |
|---|---|---|
| 1. Revenue keywords (3–5) | done | 01-revenue-keywords.md |
| 2. 10–15 commercial questions per keyword + coverage | done | 01-revenue-keywords.md |
| 3. Sources cited by Google / AI engines | Google done; AI engines need Lucas's Chrome (10 prompts, monthly) | 03-cited-sources.md, ai-citations.csv |
| 4. Audit existing content before any new page | done: no merges/deletions needed | 04-05-audit-and-gaps.md |
| 5. Must-have info, weak topics, original proof | done | 04-05-audit-and-gaps.md |
| 6. Semantic cocoon by buying intent | done | 06-cocoon.md, src/data/cocoon.ts |
| 7. Write from a knowledge base | base built; best-golf-simulator-package rewritten (retailer returns table + FAQ); calendar fixed (ST MAX page 12-27) | docs/knowledge-base/, docs/content-plan.md |
| 8. Second-agent review | done on 2026-12-16 changes; do it for every money page | below |
| 9. Automated internal linking | build ranks "Keep reading" by semantic proximity + buying path; report script; 22 guides now link their cluster's money page | src/lib/semantic.ts, scripts/link-suggest.mjs, link-suggestions.md |
| 10. External presence | prepared (social parked) | 10-11-12-distribution-measure-rework.md |
| 11. Measure positions, AI citations, commercial requests | prepared | same file |
| 12. Rework pages with impressions that underperform | protocol ready, starts with GSC data (Feb 2027) | same file |

Writer checklist added by this method: map the new slug in `src/data/cocoon.ts` → write from `docs/knowledge-base/` → link the cluster money page in the body → `node scripts/link-suggest.mjs` for 3–6 in-body links and 1–2 older guides to link back → second-agent review for money pages → `npm run build:check`.

## Step 8 review log
- 2026-12-16, separate reviewer agent on all of today's changes (fetched the 4 policy pages again). Fixed: return section overstated ("10 to 20%" → 15 to 30%, up to 50% custom), "software never refundable" (only activated software, 3 of 4 stores), "fees start once opened at all four" (only Shop Indoor Golf), PlayBetter "up to 15%" (page says both minimum and up to), Carl's Place custom sizes (returnable with fee; only out-of-range sizes final; SkyTrak exempt from the 15%), one link sentence ("every pick" → GC3 not calculable), "six complete setups" → "six setups", facts.md synced, Mileseey wording (GPS speaker with a claimed launch-monitor mode exists, unverified). Confirmed: all other figures and link claims, code has no self-links/duplicates.
- 2026-12-16 (2nd pass), separate reviewer on cost sections, 9 links, 23 prospects: all math and sources confirmed. Fixed: Bread Pay "as low as 0%", restocking wording aligned with the return table (15–20% most orders, 30%+ custom), DIY row switched to 3-year cost ($4,956.73), pitch said 30+ models (space chart has 23), generic flattery removed.
- 2026-12-16 (3rd pass), reviewer on the ceiling height calculator + links: figures and examples confirmed. Fixed: a link sentence appended after a closing ::: broke a warn box (small-spaces), a colon left hanging (room-size), iO range boundary (270 cm = 106.3 in), rounding and empty-field edge cases. Lesson: never append text on a ::: line; seo-check doesn't catch it.
