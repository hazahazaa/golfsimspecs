# Step 6: semantic cocoon by buying intent (2026-12-16)

Source of truth: `src/data/cocoon.ts` (every guide → 1 cluster + 1 stage). 6 clusters, each tied to a revenue keyword and its money pages:

| Cluster | Revenue keyword | Money pages | Learn (stage 1) → Compare (2) → Buy (3) |
|---|---|---|---|
| packages | golf simulator package | best-golf-simulator-package, best-golf-simulator-for-home | software guide, PC → cost pillar, package vs DIY, GSPro vs E6, enclosure vs net → best package, best for home |
| room | home golf simulator | best-golf-simulator-for-home | room size, ceiling, garage, basement, small spaces, handedness, flooring, lighting, soundproofing → (packages cluster) |
| launch-monitor | best launch monitor for home simulator | best-launch-monitor-for-home-simulator | radar vs camera, space, measured vs calculated, accuracy, spin, balls, indoor/outdoor → subscriptions, Trackman vs Foresight, GC3 vs Launch Pro → best launch monitor |
| skytrak | skytrak st max / skytrak+ | skytrak-st-max-vs-skytrak-plus (12-27), skytrak-plus-vs-garmin-r10, garmin-r50-vs-skytrak-plus | → duels → ST MAX page |
| garmin | garmin r10 alternatives | launch-monitor-under-1000, garmin-r10-alternatives (12-21) | → R10 vs MLM2PRO → under $1,000, alternatives |
| gear | projector / screen / mat | golf-hitting-mat-buying-guide; best projector/mat/screen (queued); package page as fallback | throw, lumens, resolution, mount, screen size, materials → short throw vs standard, mat vs strip → buying guides |

Path rule: every stage-1 page links at least one page of the next stage in its cluster and the cluster's money page; every money page links back to the 2–3 learn pages that answer its objections (space, subscription, accuracy). The build applies the same logic to "Keep reading" automatically (step 9).
