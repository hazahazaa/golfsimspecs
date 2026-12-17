# Content plan (124 topics)

Search volumes are NOT filled in yet: no keyword tool access at launch (Nov 2026). Add Google Keyword Planner US volumes when available and re-order inside each phase. Priority logic for a new domain: phase 1 = long-tail, spec/measurement questions and calculators that a new site can rank for and AI engines cite; phase 2 = "best X" money pages once programs are approved; phase 3 = brand-vs-brand and model pages.

Mark done as `[x] slug (published date)`. One article per day, never more. Tools/data pages (.astro) count separately (1 per week).

## Selling pages calendar (owner decision 2026-11-30, overrides the order below)
Lucas's "5 levers" plan: keep 1 article per day, but from the end of the current queue **every third day is a selling page** (best X, brand A vs B, alternatives), so about 1 selling page per 2 guides. Weekly writer: put these slugs on these dates, fill the other days from the phases below. Each selling page: verdict at the top (picks + takeaways), comparison table (price seen with date, key specs, who it suits), FAQ, `/go/<brand>` buttons only for approved programs (see docs/affiliate-programs.md; no button while pending), desk research only, never "tested", no scores. Only publish if it beats the current top 3 (fuller table, 5-year cost, price per unit, what the spec sheet leaves out). Link each one from 2-3 older live guides of the same hub once it is live. Full plan: /mnt/project-files/seo-5-leviers/plan-etape2-2026-11-30.md (project folder).

| Date | Slug | Target query | Advertiser |
|---|---|---|---|
| 12-06 | [x] best-launch-monitor-for-home-simulator (2026-12-06) | best launch monitor for home simulator | SkyTrak (pending), Uneekor, Bushnell (to apply) |
| 12-09 | [x] best-golf-simulator-package (2026-12-09) | best golf simulator package | Shop Indoor Golf, Rain or Shine (to apply) |
| 12-12 | [x] skytrak-plus-vs-garmin-r10 (2026-12-12) | skytrak vs garmin r10 | SkyTrak (pending) |
| 12-15 | [x] best-golf-simulator-for-home (2026-12-15) | best home golf simulator | golf retailers |
| 12-18 | [x] best-golf-hitting-mat (2026-12-18) | best golf hitting mat | golf retailers |
| 12-21 | [x] garmin-r10-alternatives (2026-12-21) | garmin r10 alternatives | Mileseey, SkyTrak (pending) |
| 12-24 | [x] best-golf-simulator-projector (2026-12-24) | best projector for golf simulator | golf retailers |
| 12-27 | [ ] skytrak-st-max-vs-skytrak-plus | skytrak st max vs skytrak plus | SkyTrak (pending), retailers |
| 12-30 | [ ] best-golf-impact-screen | best golf impact screen | golf retailers |
| 01-02 | [ ] best-golf-simulator-enclosure | best golf simulator enclosure | golf retailers |
| 01-05 | [ ] uneekor-eye-mini-vs-foresight-gc3 | uneekor eye mini vs gc3 | Uneekor |
| 01-08 | [ ] best-golf-simulator-under-10000 | best golf simulator under $10,000 | golf retailers |
| 01-11 | [ ] trackman-alternatives | trackman alternatives | Uneekor, Bushnell, SkyTrak |

**Method 12 steps (2026-12-16, docs/method-12/):** 12-27 changed from skytrak-plus-vs-bushnell-launch-pro (SkyTrak+ is discontinued) to skytrak-st-max-vs-skytrak-plus: ST MAX is SkyTrak's current product and the SkyTrak program's real revenue query. Include the full membership tier table (Essential $99.99, Core Foresight $299.99, Core TrackMan $349.99, Elite $599.99 on skytrakgolf.com/membership, read 2026-12-16), room size, GSPro status, 3-year cost, used SkyTrak+ checklist. Brief facts gathered 2026-12-16 (re-verify on the writing day): ST MAX = dual Doppler radar + photometric camera, 15 data points incl. club path, face angle, face-to-path; sits about 12 in beside the tee, 4 x 4 in hitting zone; room min 12 ft W x 12 ft D x 9 ft ceiling, recommended 14 x 18 x 9 ft; battery about 4 h; $1,695 sale / $2,995 regular at Shop Indoor Golf (shopindoorgolf.com/products/skytrak-golf-launch-monitor). PlayBetter podcast (playbetter.com/blogs/podcast/skytrak-plus-and-st-max): ST MAX has a faster processor (about 0.5 s less shot lag per the host), two USB-C ports (charge + data), built-in speed training, charcoal color; SkyTrak+ launched 2023, closeout $1,795 there (SkyTrak page: discontinued, last $1,995). Certified refurbished ST MAX exists at PlayBetter (check price). Software: SkyTrak not on GSPro's official list; E6 Connect Basic $300 (term not stated) and TGC 2019 $479/yr both need Essential; link /golf-simulators/golf-simulator-software-cost-table/ and the ceiling height calculator. Next commercial gaps to write in January (phase-1 slots): launch-monitor-club-data, used-launch-monitor-buying-guide. Financing and home-vs-sim-bar break-even were added as sections of golf-simulator-cost on 2026-12-16; standalone pages (golf-simulator-financing, golf-simulator-vs-driving-range-cost) only if Search Console shows separate demand. Before writing any guide: add it to src/data/cocoon.ts, link its cluster's money page in the body, and run `node scripts/link-suggest.mjs` to pick 3–6 in-body links and 1–2 older guides to link back from.

**Brief for 12-21 garmin-r10-alternatives (2026-12-16; re-verify prices on the writing day).** Search intent: R10 owners or shoppers who want something better indoors, cheaper per year or with no radar setback. Open buying questions to answer, each as an H2: Which alternative is best indoors in a short room? (Square Golf $699.99, beside the ball at 16.53 in, no annual fee); Which is cheapest over 3 years? (Rainmaker $499.99 sale, 5 ft behind, 12 months of app then $79/yr = $657.99; Square $699.99; R10 $799.96 with Garmin Golf); Which measures spin best without special balls? (camera units vs R10 RCT note); Is the Rapsodo MLM2PRO cheaper than the R10? ($399.99 sale in Nov, $549.99 sale in Dec: re-verify; Premium $199.99/yr needed for spin: ~$1,000 to ~$1,150 over 3 years); When is a Mevo+ ($1,099 sale, 7–9 ft behind, no fee, 12 E6 courses) or Mevo Gen2 ($1,149) worth the jump?; Should you upgrade to the R50 ($4,999.99) instead?; Do alternatives work with GSPro? (R10, MLM2PRO with Premium, Square Home, Rainmaker on GSPro's list; SC4 Pro E6 only; SC300i none). Original proof: one table (price, tech, position, room depth, plan, 3-year cost, GSPro) + a "switch from R10" decision checklist. Data already sourced in launch-monitor-under-1000, launch-monitor-price-comparison and launch-monitor-comparison-table. Link: launch-monitor-under-1000, garmin-r10-vs-rapsodo-mlm2pro, which-launch-monitor-quiz, golf-simulator-software-cost-table, best-launch-monitor-for-home-simulator (money page). Pre-place `::buy` only for brands in src/data/affiliates.mjs; Garmin has no approved program.

Pending cross-link (weekly writer, run of 2026-12-17): done in that run (best-launch-monitor-for-home-simulator now links trackman-vs-foresight-for-home). Next run (2026-12-24): once live, link the Dec 18-24 guides from older guides where link-suggest shows gaps. Skipped skytrak-plus-vs-bushnell-launch-pro (SkyTrak+ discontinued; Launch Pro end of life at a major retailer).

## Phase 1: authority guides (write in this order)

### Golf simulators (hub: golf-simulators)
- [x] golf-simulator-room-size (2026-11-29): minimum width, depth, ceiling height by handedness and launch monitor type
- [x] golf-simulator-ceiling-height (2026-12-01): ceiling height for a driver swing by golfer height (formula + table)
- [x] golf-simulator-cost (2026-12-05): what $1k, $5k, $10k, $20k+ buys (component-by-component table)
- [x] garage-golf-simulator (2026-12-06): garage dimensions, door clearance, heat/cold, car parking
- [x] basement-golf-simulator (2026-12-09): low ceilings, posts, flooring, egress
- [x] golf-simulator-package-vs-diy (2026-12-12): price math, what packages include and leave out
- [x] golf-simulator-enclosure-vs-net (2026-11-29): safety, footprint, cost
- [x] golf-simulator-software-guide (2026-11-29): GSPro, E6 Connect, Awesome Golf, TGC 2019; costs per year and PC needs
- [x] golf-simulator-pc-requirements (2026-12-01): GPU/CPU for each software, 4K vs 1080p
- [x] golf-simulator-for-small-spaces (2026-11-29): what works under 9 ft ceilings and 10 ft widths
- [x] golf-simulator-left-and-right-handed (2026-11-29): center vs offset hitting position, width needed
- [x] golf-simulator-flooring (2026-11-29): subfloor, foam, turf thickness
- [x] golf-simulator-lighting (2026-12-05): lux, glare on screen, camera-based monitor needs
- [x] golf-simulator-soundproofing (2026-12-11): impact noise, neighbors, apartments
- [x] golf-simulator-for-apartments (2026-12-20): noise, floor load, lease issues
- [ ] outdoor-golf-simulator: patio/backyard setups, weather, sun on screen
- [ ] golf-simulator-electricity-cost: projector + PC + monitor kWh per hour (tool)
- [ ] golf-simulator-home-value: does it add resale value (evidence-based, cautious)
- [ ] golf-simulator-insurance-and-safety: ricochet, ceilings, homeowner insurance questions
- [ ] golf-simulator-vs-driving-range-cost: break-even math vs range buckets and sim bars
- [ ] golf-simulator-vs-golf-membership: cost per round comparison
- [ ] portable-golf-simulator: setups you can take down, footprint
- [ ] golf-simulator-putting: putting on sims, greens, accuracy limits
- [ ] golf-simulator-for-kids-and-families
- [ ] golf-simulator-maintenance: screen care, turf replacement, calibration
- [ ] golf-simulator-financing: 0% offers, what to check (no financial advice)

### Launch monitors (hub: launch-monitors)
- [x] radar-vs-photometric-launch-monitor (2026-12-02): how Doppler radar and camera units measure, indoor pros/cons
- [x] launch-monitor-space-requirements (2026-11-30): distance behind or beside the ball by model (table)
- [x] launch-monitor-measured-vs-calculated-data (2026-12-07): which metrics each unit measures directly
- [x] launch-monitor-subscription-costs (2026-12-03): yearly fees by brand, what's locked without them
- [x] launch-monitor-accuracy-explained (2026-12-10): how accuracy claims are made, what tolerances mean
- [x] spin-rate-explained (2026-11-29): why spin matters indoors, metallic dots / RPT balls
- [x] launch-monitor-ball-requirements (2026-11-29): marked balls, dots, stickers by model
- [x] launch-monitor-indoor-vs-outdoor (2026-12-03): radar flight distance needs vs camera units
- [x] launch-monitor-under-1000 (2026-11-30): what you give up below $1,000 (spec table)
- [ ] launch-monitor-under-2000
- [ ] launch-monitor-for-beginners: which data matters at each handicap
- [ ] launch-monitor-for-lefties: setup changes by technology
- [x] launch-monitor-club-data (2026-12-22): club path, face angle, attack angle: who measures what
- [ ] launch-monitor-putting-data
- [ ] launch-monitor-battery-life-and-power
- [ ] launch-monitor-app-compatibility: which sim software works with which monitor
- [ ] smash-factor-explained
- [ ] carry-vs-total-distance: how sims model roll
- [ ] launch-monitor-tariffs-and-prices-2026: price changes, where data is public
- [ ] used-launch-monitor-buying-guide: transfer of subscriptions, warranty

### Projectors, screens & mats (hub: sim-setup)
- [x] golf-simulator-projector-throw (2026-12-04): throw ratio, distance, keystone, ceiling vs floor mount (tool)
- [x] short-throw-vs-standard-projector-golf (2026-12-08)
- [x] golf-simulator-projector-lumens (2026-12-11): brightness by room light
- [x] golf-simulator-projector-resolution (2026-12-07): 1080p vs 4K for sims, input lag
- [x] golf-simulator-projector-mount (2026-12-02): height, offset, ball-strike safety
- [x] golf-impact-screen-size-guide (2026-11-29): 16:9 vs 4:3 vs 5:4, sizes vs room
- [x] impact-screen-materials (2026-12-13): layers, noise, bounce-back, durability
- [x] golf-hitting-mat-buying-guide (2026-11-29): turf types, pile height, joint stress, sizes
- [x] hitting-mat-vs-hitting-strip (2026-12-16)
- [ ] golf-simulator-turf: putting turf vs fairway turf
- [ ] golf-net-vs-impact-screen
- [ ] golf-simulator-side-barriers-and-padding
- [ ] golf-simulator-tv-vs-projector: using a TV/monitor instead
- [ ] golf-simulator-cable-management-and-pc-placement
- [ ] golf-simulator-ball-tray-and-tees

## Tools and data pages (.astro, 1 per week, publish directly)
- [x] golf-simulator-room-size-calculator (2026-11-28) (golf-simulators): room fit check by height, handedness, monitor type
- [x] golf-simulator-projector-throw-calculator (2026-11-30) (sim-setup): throw distance, image size, mount height
- [x] golf-simulator-ceiling-height-calculator (2026-12-16) (golf-simulators)
- [x] golf-simulator-cost-calculator (2026-11-30) (golf-simulators): package builder with component prices (dated)
- [x] launch-monitor-comparison-table (2026-12-03) (launch-monitors): /launch-monitors/launch-monitor-comparison-table/, 30 models filterable by price, technology, position, GSPro; spin conditions, plan, accuracy claim with sources (CC BY 4.0, Dataset schema). Extends the price comparison (14 models) and space chart (23)
- [x] which-launch-monitor-quiz (2026-12-10) (launch-monitors): /launch-monitors/which-launch-monitor-quiz/, room + budget + needs -> 3 spec-based matches from 17 models
- [x] launch-monitor-space-chart (2026-11-29) (launch-monitors): distance behind/beside ball by model
- [x] golf-simulator-software-cost-table (2026-12-16) (golf-simulators): yearly fees by software and monitor
- [x] golf-impact-screen-size-calculator (2026-12-17) (sim-setup): /sim-setup/golf-impact-screen-size-calculator/, wall + ceiling -> largest screen per ratio, viewable area, 4K pixels kept
- [ ] golf-sim-electricity-cost-calculator (golf-simulators)
- [ ] golf-simulator-vs-range-break-even (golf-simulators)

## Phase 2: money pages (from 2026-12-07, max 1 per week; no buy buttons until links exist)
Spec-based "best for" picks with "Buy if / Skip if", a spec box per pick and a published spec-fit method on /how-we-research/ (labelled "spec-based, not tested"; never star ratings or Review schema). Start with best-launch-monitor-for-home-simulator, then best-golf-simulator-for-home, then best-short-throw-projector-for-golf.
- [x] best-golf-simulator-for-home (2026-12-15)
- [ ] best-golf-simulator-under-5000
- [ ] best-golf-simulator-under-10000
- [x] best-golf-simulator-package (2026-12-09)
- [ ] best-garage-golf-simulator
- [x] best-launch-monitor-for-home-simulator (2026-12-06)
- [ ] best-launch-monitor-under-1000
- [ ] best-launch-monitor-under-2000
- [ ] best-radar-launch-monitor
- [ ] best-photometric-launch-monitor
- [ ] best-portable-launch-monitor
- [x] best-golf-simulator-projector (2026-12-24)
- [ ] best-short-throw-projector-for-golf
- [ ] best-golf-impact-screen
- [x] best-golf-hitting-mat (2026-12-18)
- [ ] best-golf-simulator-enclosure
- [ ] best-golf-net-for-home
- [ ] best-golf-simulator-software
- [ ] best-putting-green-for-simulator
- [ ] best-golf-simulator-for-small-spaces
- [ ] best-golf-simulator-for-beginners
- [ ] best-golf-simulator-gifts (Q4 only)

## Phase 3: comparisons and model pages (pulled forward 2026-11-29 after the SEO/GEO benchmark: 3 of the 7 weekly articles come from this list, from the Dec 4 queue)
Spec profiles only: manufacturer specs, space needs, 3-year cost, measured vs calculated metrics, compatible software, owner reports linked (Reddit/forums), optional credited third-party YouTube embed. Stated as desk research.
- [x] garmin-r10-vs-rapsodo-mlm2pro (2026-12-04)
- [x] skytrak-plus-vs-garmin-r10 (2026-12-12)
- [~] skytrak-plus-vs-bushnell-launch-pro (dropped 2026-12-17: SkyTrak+ discontinued, Launch Pro end of life at Shop Indoor Golf; covered by garmin-r50-vs-skytrak-plus and foresight-gc3-vs-bushnell-launch-pro)
- [x] garmin-r50-vs-skytrak-plus (2026-12-10): covers SkyTrak+ (discontinued) and its ST MAX successor
- [x] foresight-gc3-vs-bushnell-launch-pro (2026-12-14)
- [ ] uneekor-eye-mini-vs-foresight-gc3
- [x] trackman-vs-foresight-for-home (2026-12-17)
- [x] rapsodo-mlm2pro-vs-mevo-plus (2026-12-19)
- [ ] flightscope-mevo-plus-vs-garmin-r10
- [ ] square-golf-vs-garmin-r10
- [x] gspro-vs-e6-connect (2026-12-08)
- [ ] awesome-golf-vs-e6-connect
- [x] carls-place-vs-shop-indoor-golf-packages (2026-12-23): same MLM2PRO package at both retailers, normalized
- [ ] benq-vs-optoma-short-throw-golf
- [ ] golf-simulator-package-comparison-table
- [ ] garmin-r10-indoor-setup
- [ ] rapsodo-mlm2pro-indoor-setup
- [ ] skytrak-plus-room-requirements
- [ ] bushnell-launch-pro-room-requirements
- [ ] foresight-gc3-room-requirements
- [ ] uneekor-room-requirements
- [ ] mevo-plus-indoor-setup
- [ ] trackman-4-indoor-requirements

Total: 61 phase-1 guides + 10 tools + 22 money pages + 23 comparisons/model pages = 116, plus 8 seasonal/refresh slots below = 124.

## Seasonal and refresh slots
- [ ] golf-simulator-black-friday-what-to-check (Oct)
- [ ] golf-simulator-winter-setup (Oct)
- [ ] golf-simulator-buying-timeline (Sep)
- [ ] launch-monitor-new-models-2027 (when announced)
- [ ] golf-simulator-trends-2027 (Jan)
- [ ] golf-simulator-tax-and-business-use (cautious, no tax advice) (Jan)
- [ ] commercial-vs-home-golf-simulator (anytime)
- [ ] golf-simulator-glossary (anytime)
