export const SITE = {
  name: 'GolfSimSpecs',
  url: 'https://golfsimspecs.com',
  tagline: 'Spec-driven guides to home golf simulators, launch monitors and sim rooms',
  description:
    'Spec-driven guides to home golf simulators and launch monitors: room size, ceiling height, projector throw and real setup costs, with the math shown.',
  email: 'editors@golfsimspecs.com',
  indexNowKey: '2d0e91e1d92e73c8e04018b6ee853a34',
  // Fill these once the properties exist; scripts only load when set.
  ga4Id: 'G-PFQSSNB6JD',
  clarityId: 'zkubyluo0o',
  launched: '2026-11-29',
};

export const EDITORIAL = {
  slug: 'editorial-team',
  name: 'GolfSimSpecs Editors',
  team: 'GolfSimSpecs Editorial Team',
};

// accent = tone class used by cards, hub heroes and markdown blocks: turf | tracer | screen
export const HUBS = [
  {
    slug: 'golf-simulators',
    name: 'Golf Simulators',
    short: 'Simulators',
    blurb: 'Full home simulator setups: room size, enclosures, package costs and what each budget really buys.',
    accent: 'turf',
    // Money pages shown in the "shortlist" box on every guide of this hub (first live ones win) + the hub's decision tool.
    shortlist: ['best-golf-simulator-for-home', 'best-golf-simulator-package', 'carls-place-vs-shop-indoor-golf-packages', 'golf-simulator-package-vs-diy', 'golf-simulator-cost'],
    tool: { name: 'Golf simulator cost calculator', href: '/golf-simulators/golf-simulator-cost-calculator/', dek: 'Price your setup part by part, with 3 years of fees.' },
    coming: ['Golf simulator room size guide', 'How much does a home golf simulator cost?', 'Garage golf simulator: what fits'],
    image: { id: '1762952078331-a680492cffe3', alt: 'Home golf room with a course on the wall screen and green putting mats on a wooden floor' } as null | { id: string; alt: string },
  },
  {
    slug: 'launch-monitors',
    name: 'Launch Monitors',
    short: 'Launch Monitors',
    blurb: 'Radar vs camera, the data each one measures, the space it needs behind or beside the ball, and subscription costs.',
    accent: 'tracer',
    shortlist: ['best-launch-monitor-for-home-simulator', 'launch-monitor-under-1000', 'garmin-r10-alternatives', 'skytrak-st-max-vs-skytrak-plus', 'trackman-alternatives', 'skytrak-plus-vs-garmin-r10', 'rapsodo-mlm2pro-vs-mevo-plus'],
    tool: { name: 'Which launch monitor should I buy? Quiz', href: '/launch-monitors/which-launch-monitor-quiz/', dek: 'Six questions, three spec-based matches from 17 models.' },
    coming: ['Radar vs photometric launch monitors', 'Launch monitor space requirements', 'Launch monitor subscription costs'],
    image: { id: '1562204320-31975a5e09ce', alt: 'Close-up of a golf ball on a wooden tee in the grass' } as null | { id: string; alt: string },
  },
  {
    slug: 'sim-setup',
    name: 'Projectors, Screens & Mats',
    short: 'Setup',
    blurb: 'Projector throw ratio and brightness, impact screen sizes, hitting mats and turf, nets and enclosures.',
    accent: 'screen',
    shortlist: ['best-golf-simulator-projector', 'best-golf-hitting-mat', 'best-golf-impact-screen', 'golf-hitting-mat-buying-guide', 'golf-impact-screen-size-guide', 'short-throw-vs-standard-projector-golf'],
    tool: { name: 'Golf simulator projector throw calculator', href: '/sim-setup/golf-simulator-projector-throw-calculator/', dek: 'Where the projector goes for your screen and throw ratio.' },
    coming: ['Golf simulator projector throw calculator', 'Impact screen size guide', 'Golf hitting mat buying guide'],
    image: { id: '1604049878752-c90bf1620dfb', alt: 'Golfer placing a ball on a tee on a driving range hitting mat' } as null | { id: string; alt: string },
  },
] as const;

export type HubSlug = (typeof HUBS)[number]['slug'];
