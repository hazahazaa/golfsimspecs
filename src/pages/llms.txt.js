import { liveGuides, guideUrl } from '../lib/content';
import { SITE, HUBS } from '../data/site';

export async function GET() {
  const guides = await liveGuides();
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'Every guide is built from manufacturer spec sheets, setup manuals and published space requirements, with sources listed on each page. We do not claim hands-on lab testing. Methodology: ' + SITE.url + '/how-we-research/',
    '',
    '## Tools',
    `- [Golf simulator room size calculator](${SITE.url}/golf-simulators/golf-simulator-room-size-calculator/): checks ceiling height, width and depth against golfer height, handedness and launch monitor placement (minimum and comfortable sizes).`,
    `- [Launch monitor space chart](${SITE.url}/launch-monitors/launch-monitor-space-chart/): sortable data table of 23 home launch monitors with placement (behind, beside or overhead), distance from the ball, minimum ball flight, room size, ceiling, ball requirements and outdoor use, one source per row (CC BY 4.0).`,
    '',
  ];
  for (const hub of HUBS) {
    const items = guides.filter((g) => g.data.hub === hub.slug);
    lines.push('', `## ${hub.name}`, `- [${hub.name} hub](${SITE.url}/${hub.slug}/): ${hub.blurb}`);
    for (const g of items) lines.push(`- [${g.data.h1}](${SITE.url}${guideUrl(g)}): ${g.data.description}`);
  }
  lines.push('', '## About', `- [About](${SITE.url}/about/)`, `- [Affiliate disclosure](${SITE.url}/affiliate-disclosure/)`, `- Contact: ${SITE.email}`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
