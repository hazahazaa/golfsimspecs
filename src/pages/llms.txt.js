import { liveGuides, guideUrl } from '../lib/content';
import { SITE, HUBS } from '../data/site';
import { TOOLS } from '../data/tools';

export async function GET() {
  const guides = await liveGuides();
  // Core pages first: the featured story, then the longest guides (pillars).
  const words = (g) => (g.body || '').split(/\s+/).length;
  const start = [...guides.filter((g) => g.data.featured), ...[...guides].sort((a, b) => words(b) - words(a))]
    .filter((g, i, a) => a.indexOf(g) === i)
    .slice(0, 5);
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'Every guide is built from manufacturer spec sheets, setup manuals and published space requirements, with sources listed on each page. We do not claim hands-on lab testing. Methodology: ' + SITE.url + '/how-we-research/',
    '',
    'Full text of every live guide in one file: ' + SITE.url + '/llms-full.txt',
    '',
    '## Tools',
    ...TOOLS.map((t) => `- [${t.name}](${SITE.url}${t.href}): ${t.dek}`),
  ];
  lines.push('', '## Start here', ...start.map((g) => `- [${g.data.h1}](${SITE.url}${guideUrl(g)}): ${g.data.description}`));
  for (const hub of HUBS) {
    const items = guides.filter((g) => g.data.hub === hub.slug);
    lines.push('', `## ${hub.name}`, `- [${hub.name} hub](${SITE.url}/${hub.slug}/): ${hub.blurb}`);
    for (const g of items) lines.push(`- [${g.data.h1}](${SITE.url}${guideUrl(g)}): ${g.data.description}`);
  }
  lines.push('', '## Optional', `- [Full text of all live guides](${SITE.url}/llms-full.txt)`, '', '## About', `- [About](${SITE.url}/about/)`, `- [Affiliate disclosure](${SITE.url}/affiliate-disclosure/)`, `- Contact: ${SITE.email}`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
