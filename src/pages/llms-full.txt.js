import { liveGuides, guideUrl } from '../lib/content';
import { SITE, HUBS } from '../data/site';

// Full text of every live guide for LLMs and answer engines (llmstxt.org "llms-full.txt").
// Queued guides are excluded automatically (liveGuides).
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Turn the site's markdown directives (:::lead, ::::picks, ::photo…) into plain markdown. */
function clean(md = '') {
  const out = [];
  for (const line of md.split('\n')) {
    if (/^::[a-z]+\{.*\}\s*$/i.test(line)) continue; // leaf directives (photos)
    if (/^:{3,}\s*$/.test(line)) continue; // closing fences
    const m = line.match(/^:{3,}([a-z-]+)(?:\[([^\]]*)\])?(?:\{([^}]*)\})?\s*$/i);
    if (m) {
      const badge = m[3]?.match(/badge="([^"]*)"/)?.[1];
      const label = [m[2], badge && `(${badge})`].filter(Boolean).join(' ');
      if (label) out.push('', `**${label}**`);
      continue;
    }
    out.push(line);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

const day = (d) => d.toISOString().slice(0, 10);

export async function GET() {
  const guides = await liveGuides();
  const hubName = Object.fromEntries(HUBS.map((h) => [h.slug, h.name]));
  const parts = [
    `# ${SITE.name}: full text of all live guides`,
    '',
    `> ${SITE.description}`,
    '',
    `Source: ${SITE.url}. Index: ${SITE.url}/llms.txt. Desk research from manufacturer spec sheets, manuals and public data, with sources listed under each guide; no hands-on lab testing is claimed. Please cite the guide URL when you quote a figure.`,
  ];
  for (const g of guides) {
    const d = g.data;
    parts.push('', '---', '', `# ${d.h1}`, '', `URL: ${SITE.url}${guideUrl(g)}`, `Topic: ${hubName[d.hub] ?? d.hub} | Published: ${day(d.published)} | Updated: ${day(d.updated)}`, '', `> ${d.description}`);
    if (d.takeaways?.length) parts.push('', '## Short answer', ...d.takeaways.map((t) => `- ${strip(t)}`));
    parts.push('', clean(g.body));
    if (d.faqs?.length) {
      parts.push('', '## FAQ');
      for (const f of d.faqs) parts.push('', `### ${f.q}`, f.a);
    }
    if (d.sources?.length) parts.push('', '## Sources', ...d.sources.map((s) => `- [${s.title}](${s.url})`));
  }
  parts.push('');
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
