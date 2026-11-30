// Live calculators and data pages (.astro under src/pages/<hub>/). Add each new tool here:
// it then shows on its hub page and on the homepage.
export interface Tool { hub: 'golf-simulators' | 'launch-monitors' | 'sim-setup'; name: string; href: string; dek: string; label?: string; image?: { id: string; alt: string } }

export const TOOLS: Tool[] = [
  { hub: 'golf-simulators', name: 'Golf simulator room size calculator', href: '/golf-simulators/golf-simulator-room-size-calculator/', dek: 'Enter your ceiling, width and depth, your height and launch monitor: see if the room fits, and by how much.', image: { id: '1591491659771-3f9777200049', alt: 'Golfer finishing a swing on a fairway, seen from behind' } },
  { hub: 'launch-monitors', label: 'Data', name: 'Launch monitor space chart', href: '/launch-monitors/launch-monitor-space-chart/', dek: 'Sortable table of 23 launch monitors: behind or beside the ball, distance, ball flight, room size, ceiling, ball rules and outdoor use, sourced.', image: { id: '1668542471060-bf560d40e796', alt: 'Gloved hand holding a driver behind a ball on the grass' } },
  { hub: 'sim-setup', name: 'Golf simulator projector throw calculator', href: '/sim-setup/golf-simulator-projector-throw-calculator/', dek: 'Lens distance, image height and where the projector lands relative to your tee, for any throw ratio.', image: { id: '1515603403036-f3d35f75ca52', alt: 'Person standing beside a ceiling-mounted projector and a pull-down screen' } },
  { hub: 'golf-simulators', name: 'Golf simulator cost calculator', href: '/golf-simulators/golf-simulator-cost-calculator/', dek: 'Pick each component and plan: upfront cost, yearly fees and 3-year total from prices listed in November 2026.', image: { id: '1675106643681-da7ad12e926f', alt: 'Set of golf clubs in a carry bag' } },
  { hub: 'launch-monitors', label: 'Data', name: 'Launch monitor price comparison', href: '/launch-monitors/launch-monitor-price-comparison/', dek: 'Listed price and 3-year cost with the brand plan for 14 launch monitors, sortable and sourced.', image: { id: '1761315307561-e2ec45a2bb8a', alt: 'Golf balls and a wedge on a putting green, seen from above' } },
];
