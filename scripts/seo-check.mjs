// Post-build SEO checks on dist/. Exits 1 on errors so bad pages never ship.
// Usage: npm run build && node scripts/seo-check.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const SITE = 'https://golfsimspecs.com';
const errors = [];
const warnings = [];

const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === 'index.html') pages.push(p);
  }
})(DIST);

const urlOf = (file) => '/' + path.relative(DIST, path.dirname(file)).replace(/\\/g, '/') + (path.dirname(file) === DIST ? '' : '/');
const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return true;
  const p = path.join(DIST, clean);
  return fs.existsSync(path.join(p, 'index.html')) || (fs.existsSync(p) && fs.statSync(p).isFile());
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

for (const file of pages) {
  const url = urlOf(file).replace('//', '/');
  const html = fs.readFileSync(file, 'utf8');
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/name="description" content="(.*?)"/)?.[1] ?? '');
  const canonical = html.match(/rel="canonical" href="(.*?)"/)?.[1];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const noindex = /name="robots" content="noindex/.test(html);
  const tag = `${url}`;

  if (!title) errors.push(`${tag}: missing <title>`);
  else if (title.length > 65) warnings.push(`${tag}: title ${title.length} chars (>65) "${title}"`);
  if (!desc) errors.push(`${tag}: missing meta description`);
  else if (desc.length > 160 || desc.length < 70) warnings.push(`${tag}: description ${desc.length} chars`);
  if (h1s !== 1) errors.push(`${tag}: ${h1s} <h1> tags`);
  if (!noindex && canonical !== SITE + url) errors.push(`${tag}: canonical ${canonical} != ${SITE + url}`);

  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch { errors.push(`${tag}: invalid JSON-LD`); }
  }
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('/_astro') || href.startsWith('/go/')) continue;
    if (!exists(href)) errors.push(`${tag}: broken internal link ${href}`);
    else if (!href.includes('.') && !href.split('#')[0].endsWith('/')) warnings.push(`${tag}: link without trailing slash ${href}`);
  }
  const words = html.replace(/<script.*?<\/script>/gs, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (!noindex && url.split('/').length > 3 && words < 600) warnings.push(`${tag}: thin content (${words} words)`);
}

// Duplicate titles / descriptions
const seen = new Map();
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const t = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (seen.has(t)) errors.push(`duplicate title: ${urlOf(file)} and ${seen.get(t)}`);
  seen.set(t, urlOf(file));
}

// Affiliate links: every /go/ link must be declared in public/_redirects and carry rel="sponsored";
// every active program in src/data/affiliates.mjs needs its /go/ line.
const { AFFILIATES } = await import('../src/data/affiliates.mjs');
const redirects = fs.existsSync('public/_redirects') ? fs.readFileSync('public/_redirects', 'utf8') : '';
const goKeys = new Set([...redirects.matchAll(/^\/go\/([\w-]+)\s+\S+/gm)].map((m) => m[1]));
for (const [key, a] of Object.entries(AFFILIATES)) if (a.active && !goKeys.has(key)) errors.push(`affiliate ${key} is active but /go/${key} is missing from public/_redirects`);
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<a\b[^>]*href="\/go\/([\w-]+)[^"]*"[^>]*>/g)) {
    if (!goKeys.has(m[1])) errors.push(`${urlOf(file)}: /go/${m[1]} not declared in public/_redirects`);
    if (!/rel="[^"]*sponsored/.test(m[0])) errors.push(`${urlOf(file)}: /go/${m[1]} link without rel="sponsored"`);
  }
}

// Internal linking: warn when a live guide gets fewer than 2 contextual links from other guides' body text.
const guideDir = 'src/content/guides';
const liveIds = new Set(pages.map(urlOf).filter((u) => u.split('/').length === 4).map((u) => u.split('/')[2]));
const inbound = {};
for (const f of fs.readdirSync(guideDir).filter((f) => f.endsWith('.md'))) {
  const id = f.replace(/\.md$/, '');
  if (!liveIds.has(id)) continue;
  const body = fs.readFileSync(path.join(guideDir, f), 'utf8').split(/^---$/m).slice(2).join('---');
  for (const t of new Set([...body.matchAll(/\]\(\/[\w-]+\/([\w-]+)\/?[#)]/g)].map((m) => m[1]))) if (t !== id) inbound[t] = (inbound[t] || 0) + 1;
}
for (const id of liveIds) if (fs.existsSync(path.join(guideDir, id + '.md')) && (inbound[id] || 0) < 2) warnings.push(`/${id}/: only ${inbound[id] || 0} contextual link(s) from other guides`);

// Markdown blocks: a closing ::: must stand alone on its line, or the block swallows the rest of the article.
for (const f of fs.readdirSync(guideDir).filter((f) => f.endsWith('.md'))) {
  fs.readFileSync(path.join(guideDir, f), 'utf8').split('\n').forEach((line, i) => {
    if (/^:{3,4}[ \t]+\S/.test(line)) errors.push(`${f}:${i + 1}: text after a closing ::: fence`);
  });
}

console.log(`Checked ${pages.length} pages.`);
warnings.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
if (errors.length) process.exit(1);
console.log(errors.length ? '' : 'No errors.');
