// Live calculators and data pages (.astro under src/pages/<hub>/). Add each new tool here:
// it then shows on its hub page and on the homepage.
export interface Tool { hub: 'golf-simulators' | 'launch-monitors' | 'sim-setup'; name: string; href: string; dek: string; image?: { id: string; alt: string } }

export const TOOLS: Tool[] = [
  { hub: 'golf-simulators', name: 'Golf simulator room size calculator', href: '/golf-simulators/golf-simulator-room-size-calculator/', dek: 'Enter your ceiling, width and depth, your height and launch monitor: see if the room fits, and by how much.', image: { id: '1763117943890-74cb9a4929ae', alt: 'Man practising his golf stroke on a mat in a living room' } },
];
