// Live calculators and data pages (.astro under src/pages/<hub>/). Add each new tool here:
// it then shows on its hub page and on the homepage.
export interface Tool { hub: 'golf-simulators' | 'launch-monitors' | 'sim-setup'; name: string; href: string; dek: string; label?: string; image?: { id: string; alt: string } }

export const TOOLS: Tool[] = [
  { hub: 'golf-simulators', name: 'Golf simulator room size calculator', href: '/golf-simulators/golf-simulator-room-size-calculator/', dek: 'Enter your ceiling, width and depth, your height and launch monitor: see if the room fits, and by how much.', image: { id: '1591491659771-3f9777200049', alt: 'Golfer finishing a swing on a fairway, seen from behind' } },
  { hub: 'launch-monitors', label: 'Data', name: 'Launch monitor space chart', href: '/launch-monitors/launch-monitor-space-chart/', dek: 'Sortable table of 23 launch monitors: behind or beside the ball, distance, ball flight, room size, ceiling, ball rules and outdoor use, sourced.', image: { id: '1656799273164-3e499b47cded', alt: 'Basket of range balls tipped over next to an iron' } },
];
