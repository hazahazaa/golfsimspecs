# GolfSimSpecs knowledge base (method step 7)

Write every guide from this base, not from memory. Three layers:
1. `facts.md`: the figures we rely on most (prices, plans, placement, policies), each with the date it was read and its source. Update a line when you re-read the source; never change a number without a source.
2. `sources-index.md`: every source already cited by a guide, grouped by domain (regenerate: `node scripts/kb-sources.mjs`).
3. The data pages in `src/pages/launch-monitors/` (price comparison, comparison table of 30 models, space chart, true-cost study, quiz data): the structured layer; a price change goes there first, then into guides.

Rules: manufacturer spec sheets, manuals and policy pages first; retailers for prices (say "listed at <store>, <month>"); MyGolfSpy/Golf Monthly only for their own measurements, named. Prices older than 3 months are stale: re-read before reuse. Unknown = say "not published", never estimate a maker's figure.
