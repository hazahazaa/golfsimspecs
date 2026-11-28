// Prints GitHub Actions outputs for guides whose publish date falls in (last publish date, today] (UTC).
import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/guides';
const log = '.publish/log.txt';
const today = new Date().toISOString().slice(0, 10);
const lines = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean) : [];
const last = lines.length ? lines[lines.length - 1].slice(0, 10) : new Date(Date.now() - 864e5).toISOString().slice(0, 10);

const due = [];
for (const f of (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((f) => f.endsWith('.md'))) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/^draft:\s*true/m.test(src)) continue;
  const pub = src.match(/^published:\s*"?([\d-]+)"?/m)?.[1];
  const hub = src.match(/^hub:\s*"?([\w-]+)"?/m)?.[1];
  if (pub && pub > last && pub <= today) due.push({ slug: f.replace(/\.md$/, ''), hub });
}
console.log(`count=${due.length}`);
console.log(`slugs=${due.map((d) => d.slug).join(' ')}`);
console.log(`urls=${due.map((d) => `https://golfsimspecs.com/${d.hub}/${d.slug}/`).join(' ')}`);
console.log(`today=${today}`);
