// Semantic cocoon (method step 6): every guide belongs to one buying-intent cluster and one stage of the buying path.
// Clusters follow the revenue keywords in docs/method-12/01-revenue-keywords.md.
// stage 1 = learn (spec/measurement question), 2 = compare (A vs B, cost math), 3 = buy (best X, shortlists).
// Used by src/lib/semantic.ts (automatic "Keep reading" links) and scripts/link-suggest.mjs (in-body link report).
// New guide: add one line here (an unmapped guide falls back to its hub's cluster, stage 1).

export const CLUSTERS = {
  packages: { name: 'Simulator packages and cost', keyword: 'golf simulator package', money: ['best-golf-simulator-package', 'best-golf-simulator-for-home'] },
  room: { name: 'Room, space and build', keyword: 'home golf simulator', money: ['best-golf-simulator-for-home', 'best-golf-simulator-package'] },
  'launch-monitor': { name: 'Choosing a launch monitor', keyword: 'best launch monitor for home simulator', money: ['best-launch-monitor-for-home-simulator', 'launch-monitor-under-1000'] },
  skytrak: { name: 'SkyTrak', keyword: 'skytrak st max / skytrak plus', money: ['skytrak-st-max-vs-skytrak-plus', 'skytrak-plus-vs-garmin-r10', 'garmin-r50-vs-skytrak-plus'] },
  garmin: { name: 'Garmin R10 and budget radar', keyword: 'garmin r10 alternatives', money: ['launch-monitor-under-1000', 'garmin-r10-alternatives'] },
  gear: { name: 'Projectors, screens and mats', keyword: 'golf simulator projector / screen / mat', money: ['best-golf-simulator-projector', 'best-golf-hitting-mat', 'best-golf-impact-screen', 'golf-hitting-mat-buying-guide', 'best-golf-simulator-package'] },
} as const;

export type ClusterId = keyof typeof CLUSTERS;
export type Stage = 1 | 2 | 3;

export const COCOON: Record<string, { cluster: ClusterId; stage: Stage }> = {
  // packages and cost
  'golf-simulator-cost': { cluster: 'packages', stage: 2 },
  'golf-simulator-package-vs-diy': { cluster: 'packages', stage: 2 },
  'best-golf-simulator-package': { cluster: 'packages', stage: 3 },
  'best-golf-simulator-for-home': { cluster: 'packages', stage: 3 },
  'golf-simulator-software-guide': { cluster: 'packages', stage: 1 },
  'gspro-vs-e6-connect': { cluster: 'packages', stage: 2 },
  'golf-simulator-pc-requirements': { cluster: 'packages', stage: 1 },
  'golf-simulator-enclosure-vs-net': { cluster: 'packages', stage: 2 },
  // room, space and build
  'golf-simulator-room-size': { cluster: 'room', stage: 1 },
  'golf-simulator-ceiling-height': { cluster: 'room', stage: 1 },
  'garage-golf-simulator': { cluster: 'room', stage: 1 },
  'basement-golf-simulator': { cluster: 'room', stage: 1 },
  'golf-simulator-for-small-spaces': { cluster: 'room', stage: 1 },
  'golf-simulator-left-and-right-handed': { cluster: 'room', stage: 1 },
  'golf-simulator-flooring': { cluster: 'room', stage: 1 },
  'golf-simulator-lighting': { cluster: 'room', stage: 1 },
  'golf-simulator-soundproofing': { cluster: 'room', stage: 1 },
  // choosing a launch monitor
  'radar-vs-photometric-launch-monitor': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-space-requirements': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-measured-vs-calculated-data': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-accuracy-explained': { cluster: 'launch-monitor', stage: 1 },
  'spin-rate-explained': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-ball-requirements': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-indoor-vs-outdoor': { cluster: 'launch-monitor', stage: 1 },
  'launch-monitor-subscription-costs': { cluster: 'launch-monitor', stage: 2 },
  'trackman-vs-foresight-for-home': { cluster: 'launch-monitor', stage: 2 },
  'foresight-gc3-vs-bushnell-launch-pro': { cluster: 'launch-monitor', stage: 2 },
  'best-launch-monitor-for-home-simulator': { cluster: 'launch-monitor', stage: 3 },
  // SkyTrak
  'skytrak-plus-vs-garmin-r10': { cluster: 'skytrak', stage: 2 },
  'garmin-r50-vs-skytrak-plus': { cluster: 'skytrak', stage: 2 },
  // Garmin R10 and budget radar
  'garmin-r10-vs-rapsodo-mlm2pro': { cluster: 'garmin', stage: 2 },
  'launch-monitor-under-1000': { cluster: 'garmin', stage: 3 },
  // projectors, screens and mats
  'golf-simulator-projector-throw': { cluster: 'gear', stage: 1 },
  'golf-simulator-projector-lumens': { cluster: 'gear', stage: 1 },
  'golf-simulator-projector-resolution': { cluster: 'gear', stage: 1 },
  'golf-simulator-projector-mount': { cluster: 'gear', stage: 1 },
  'short-throw-vs-standard-projector-golf': { cluster: 'gear', stage: 2 },
  'golf-impact-screen-size-guide': { cluster: 'gear', stage: 1 },
  'impact-screen-materials': { cluster: 'gear', stage: 1 },
  'golf-hitting-mat-buying-guide': { cluster: 'gear', stage: 3 },
  'hitting-mat-vs-hitting-strip': { cluster: 'gear', stage: 2 },
  // weekly run 2026-12-17 (Dec 18-24)
  'rapsodo-mlm2pro-vs-mevo-plus': { cluster: 'garmin', stage: 2 },
  'golf-simulator-for-apartments': { cluster: 'room', stage: 1 },
  'launch-monitor-club-data': { cluster: 'launch-monitor', stage: 1 },
  'carls-place-vs-shop-indoor-golf-packages': { cluster: 'packages', stage: 2 },
  // queued selling pages (content-plan calendar): mapped ahead so they join the right cluster on day one
  'best-golf-hitting-mat': { cluster: 'gear', stage: 3 },
  'garmin-r10-alternatives': { cluster: 'garmin', stage: 3 },
  'best-golf-simulator-projector': { cluster: 'gear', stage: 3 },
  'skytrak-st-max-vs-skytrak-plus': { cluster: 'skytrak', stage: 3 },
  'best-golf-impact-screen': { cluster: 'gear', stage: 3 },
  'best-golf-simulator-enclosure': { cluster: 'packages', stage: 3 },
  'uneekor-eye-mini-vs-foresight-gc3': { cluster: 'launch-monitor', stage: 2 },
  'best-golf-simulator-under-10000': { cluster: 'packages', stage: 3 },
  'trackman-alternatives': { cluster: 'launch-monitor', stage: 3 },
};

const HUB_FALLBACK: Record<string, ClusterId> = { 'golf-simulators': 'packages', 'launch-monitors': 'launch-monitor', 'sim-setup': 'gear' };

export const cocoonOf = (id: string, hub: string): { cluster: ClusterId; stage: Stage } =>
  COCOON[id] ?? { cluster: HUB_FALLBACK[hub] ?? 'packages', stage: 1 };
