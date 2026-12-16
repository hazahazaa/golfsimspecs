# GolfSimSpecs: editorial and SEO playbook

Static Astro site deployed on Cloudflare Pages from `main` (https://golfsimspecs.com). Owner: private (never publish the owner's name on the site; all bylines are "GolfSimSpecs Editors"). US/Canada audience, English (US spelling, feet and inches, USD; add metric in parentheses for room dimensions, e.g. "10 ft (3.05 m)"). Sister site: recoveryspecs.com (saunas, cold plunges, treadmills): never cover those topics here.

## How publishing works
- Articles live in `src/content/guides/<slug>.md`. URL = `/<hub>/<slug>/`. Hubs: `golf-simulators` (setups, room size, packages, costs), `launch-monitors` (radar vs camera, data, space, subscriptions), `sim-setup` (projectors, screens, mats, nets, enclosures).
- An article goes live automatically once `published` (YYYY-MM-DD, UTC) is today or earlier. Future-dated articles are queued: they are excluded from pages, sitemap, RSS and llms.txt until their date.
- `.github/workflows/scheduled-publish.yml` runs daily at 14:23 UTC (22:23 Bali; offset from RecoverySpecs at 13:07 UTC), plus backup runs 3 h and 6 h later (GitHub delays or skips scheduled runs; extra runs are no-ops). If an article becomes due, it commits a marker to `.publish/log.txt` (which triggers a Cloudflare build) and pings IndexNow.
- Every manual push to `main` also triggers a build and a full-sitemap IndexNow ping (`indexnow.yml`).
- Cadence (owner decision 2026-11-29): the site launched with a base of ~23 guides on 2026-11-29; since then one new article per day (queued a week ahead by the weekly scheduled task). Around month 3 (Feb–Mar 2027), once organic traffic starts, move to 2 per day, never more. Don't backdate. Data/tool pages (.astro) can go live directly.

## Before every push
1. `npm run build:check`: the build must pass and `scripts/seo-check.mjs` must report **no errors**. Fix warnings where reasonable.
2. Verify any figure you added against its source.
3. Commit with a clear message. Push with `git -c push.negotiate=true push origin main`.

## Article frontmatter (see existing files for examples)
```
title:        SEO title, 50–60 chars, includes the main keyword + year where it fits ("(2026)")
h1:           on-page headline, natural language, can be longer
description:  140–158 chars, answer-first, includes a concrete number
hub:          golf-simulators | launch-monitors | sim-setup
kind:         guide | comparison | buying-guide | tool
published:    YYYY-MM-DD (queue date)
updated:      YYYY-MM-DD (only change when content is genuinely reviewed)
takeaways:    3–4 bullets, HTML <strong> allowed: the "short answer" box
faqs:         4–6 real People-Also-Ask style questions with 40–70 word answers
sources:      every source actually used (title + URL). Prefer manufacturer spec sheets, manuals and space-requirement pages; projector makers' throw calculators; standards bodies
related:      2–3 existing slugs (live ones only)
image:        { id: '<unsplash photo id, the part after photo->', alt: '<what the photo shows>' }
featured:     true only for the one story to lead the homepage (optional)
```

## Images
Every article needs an `image`. Pick a relevant free photo on unsplash.com (Unsplash License, no Unsplash+ / premium), open it, and copy the id from its images.unsplash.com URL (`photo-<id>`). Check `https://images.unsplash.com/photo-<id>?w=400` returns an image before pushing. No photos of identifiable public figures, no brand logos as the main subject. Alt text describes the photo, not the keyword.

## Writing rules (what makes affiliate leaders rank: GarageGymReviews, OutdoorGearLab, RTINGS, Wirecutter)
- **Answer first.** The first paragraph under the H1 and under every H2 answers the question in 40–60 words with a number. AI engines quote these blocks.
- **One clear search intent per page.** Target keyword in title, H1, first 100 words, one H2, URL slug.
- **Original value on every page:** a comparison table, a worked calculation, a decision checklist, or a sizing chart. Never generic filler.
- **Specs and math over adjectives.** Ceiling height (ft/in), room width × depth, distance behind/beside the ball, throw ratio, lumens, screen size and aspect, frame rate, measured vs calculated data, subscription $/year, total setup cost. Show the formula and assumptions.
- **Honesty (E-E-A-T):** never claim hands-on testing ("we tested") or invent scores, quotes, reviews or prices. Desk research only, stated as such. Accuracy claims: report brand accuracy figures as "the manufacturer says", say which metrics are measured vs calculated. Safety: add a clearance/ceiling check line where swinging indoors is involved.
- **Copyright:** write everything in your own words. No copied sentences from sources; at most one short quote (<15 words) per source, only when wording matters.
- **Length:** 900–1,800 words of body for guides. Tables and blocks carry the depth; never pad.
- **Internal links:** 3–6 contextual links to other live guides/hubs/tools with descriptive anchors. Link new articles from at least one older related article (edit it, bump nothing else).
- **Structure:** H2s phrased as the questions people search. Tables for any comparison. Short paragraphs (2–4 sentences). Lists for steps/checklists.
- **Freshness:** year in titles; refresh top pages every 3–6 months (update facts, then `updated:`).
- **Tools:** every live calculator/data page goes in `src/data/tools.ts` (shows on its hub page and the homepage).
- **No affiliate links yet.** When programs are approved, links go through `/go/<brand>` (see `public/_redirects`) with `rel="sponsored nofollow"`.

## Article template (reader-first, built to make people want to buy)
Readers skim on phones. Every guide follows this order and uses the blocks below (markdown directives, styled in `global.css`, parsed by `src/lib/remark-blocks.mjs`). Nested blocks need 4 colons on the outer fence. The block label goes in square brackets on the opener line.

1. `:::lead` 2–3 sentence hook in the reader's situation, with the target keyword. Second person, no throat-clearing.
2. `::::picks` with two `:::pick[Go X if…]{tone="turf|tracer|screen" badge="For …"}` cards: the decision, 3 bullets each, key numbers in **bold**.
3. `:::stats` 3–4 bullets, each starting with a **bold number** then a short label. Real figures only, no filler counts.
4. H2 sections phrased as questions. First paragraph answers in 2–3 sentences. Short paragraphs, one comparison table where it helps.
5. One `::photo{id="<unsplash id>" alt="…"}` around the middle (a verified id, different from the hero).
6. `::::proscons` with `:::pros[What we like]` and `:::cons[Watch out for]` for each option compared.
7. `:::tip[Title]` for a practical insight, `:::warn[Title]` for the costly mistake to avoid. 1–3 per article.
8. `:::checklist[Before you buy]{tone="…"}` with what to check on the spec sheet.
9. A short verdict section, then `:::next[Your next step]` with one sentence and a list of 2 links (first link = main action, rendered as a white button). Only link pages that are live on the article's publish date.

Voice: talk to one reader ("you"), plain US English, confident verdicts, verbs over adjectives. Persuasive by being specific and useful, never by hype or invented claims. When affiliate links are approved, buy buttons use `<a class="btn-cta" href="/go/<brand>" rel="sponsored nofollow">Check price</a>` inside picks or after the verdict.

## Affiliate programs (status in docs/affiliate-programs.md)
- Golf retailers first: Shop Indoor Golf (Affiliatly/CJ), Carl's Place (AvantLink, may need the US LLC), Rain or Shine Golf, SkyTrak (CJ), Rapsodo (direct), Mileseey (Awin). Amazon Associates for accessories once there is traffic (3 sales in 180 days).
- Footer and /affiliate-disclosure/ carry the FTC disclosure and the mandatory Amazon Associates sentence.
- Buy buttons: write `::buy{brand="skytrak" label="Check price at SkyTrak"}` in selling pages (keys in `src/data/affiliates.mjs`). It renders nothing while the program is pending, so pre-place them. This overrides the older "no buy buttons until links exist" line in the weekly writer task's prompt. When a program is approved: set `active: true` there AND add the `/go/<key>` line to `public/_redirects` (seo-check fails if one is missing). GA4 logs `affiliate_click` and `cta_click` events.
- Conversion path: every guide shows a "Shortlist" box with its hub's money pages (`HUBS[].shortlist` + `HUBS[].tool` in `src/data/site.ts`). Add each new selling page's slug to its hub's `shortlist`.

## Avoid (Google spam policies 2024–2026)
Scaled content abuse (many thin near-duplicate pages), keyword stuffing, doorway pages, fake authors/reviews, AI-generic intros ("In today's fast-paced world…"), publishing in bulk bursts.

## Design rules
- Light and dark themes (toggle in the header, saved in localStorage). Use the CSS variables in `src/styles/global.css` (`--paper`, `--card`, `--mist`, `--text`, `--ink`, `--rule`…); never hard-code `#fff` or other colours in pages, or dark mode breaks.
- Look: editorial and photo-led (owner request 2026-11-28: nothing that looks AI-generated). Neutral graphite/paper, **one** muted turf-green accent (`--track`, `--track-ink`) for buttons, links and small highlights. No colour-coded sections, no coloured top bars on cards, no red/blue accents, no decorative SVG doodles (tracer arcs, stripes). The `tone="turf|tracer|screen"` classes still exist but all map to the same accent. Red (`--ember`) only for genuine warnings/cons.
- Every card shows a photo (Unsplash), rounded 10–16px; upcoming guides show their hero photo with a "Coming <date>" badge. Card headlines use `cardTitle()` (SEO title without the year), not the long h1. Hubs have a photo header (`HUBS[].image` in `src/data/site.ts`). Kickers are small uppercase grey labels without dots.
- Never reuse the same photo on two cards of one page (also tool images in `src/data/tools.ts` vs guide heroes; `check-images.yml` now verifies ids in guides, data and pages); avoid photos with visible brand logos (e.g. Topgolf bays).
- Amber (`.btn-cta`) is reserved for affiliate buy buttons only; `.btn-tool` (green) for tools.
- Fonts: Archivo Variable (display, wide, 800–900), Inter Tight Variable (text).
- Logo: graphite tile with white ball + lime tracer arc + turf strip, then GOLFSIM (ink) / SPECS (turf; lime on dark), Archivo 125% width, weight 900, uppercase. Sources `brand/logo-wordmark.svg`, `brand/favicon-tile.svg`. Components: `Logo.astro`, `Mark.astro`. Never a single-letter monogram.

## Content plan
See `docs/content-plan.md`: pick the next unchecked topics in priority order, mark them `[x]` with the slug when written.
