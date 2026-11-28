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
    coming: ['Golf simulator room size guide', 'How much does a home golf simulator cost?', 'Garage golf simulator: what fits'],
    image: { id: '1762955178856-dfd83bdbed45', alt: 'Living room with a golf course on a wall screen and a putting mat on the floor' } as null | { id: string; alt: string },
  },
  {
    slug: 'launch-monitors',
    name: 'Launch Monitors',
    short: 'Launch Monitors',
    blurb: 'Radar vs camera, the data each one measures, the space it needs behind or beside the ball, and subscription costs.',
    accent: 'tracer',
    coming: ['Radar vs photometric launch monitors', 'Launch monitor space requirements', 'Launch monitor subscription costs'],
    image: { id: '1562204320-31975a5e09ce', alt: 'Close-up of a golf ball on a wooden tee in the grass' } as null | { id: string; alt: string },
  },
  {
    slug: 'sim-setup',
    name: 'Projectors, Screens & Mats',
    short: 'Setup',
    blurb: 'Projector throw ratio and brightness, impact screen sizes, hitting mats and turf, nets and enclosures.',
    accent: 'screen',
    coming: ['Golf simulator projector throw calculator', 'Impact screen size guide', 'Golf hitting mat buying guide'],
    image: { id: '1604049878752-c90bf1620dfb', alt: 'Golfer placing a ball on a tee on a driving range hitting mat' } as null | { id: string; alt: string },
  },
] as const;

export type HubSlug = (typeof HUBS)[number]['slug'];
