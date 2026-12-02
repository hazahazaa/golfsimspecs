import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import remarkDirective from 'remark-directive';
import remarkBlocks from './src/lib/remark-blocks.mjs';

// Map each guide URL to its "updated" date so the sitemap carries accurate <lastmod>.
const dir = './src/content/guides';
const lastmod = {};
for (const f of (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((f) => f.endsWith('.md'))) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const hub = src.match(/^hub:\s*"?([\w-]+)"?/m)?.[1];
  const updated = src.match(/^updated:\s*"?([\d-]+)"?/m)?.[1];
  if (hub && updated) lastmod[`https://golfsimspecs.com/${hub}/${f.replace(/\.md$/, '')}/`] = new Date(updated);
}

export default defineConfig({
  site: 'https://golfsimspecs.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  markdown: { remarkPlugins: [remarkDirective, remarkBlocks] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/widget/'),
      serialize(item) {
        if (lastmod[item.url]) item.lastmod = lastmod[item.url].toISOString();
        return item;
      },
    }),
  ],
});
