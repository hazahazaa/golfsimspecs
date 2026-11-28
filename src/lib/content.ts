import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/** A guide is live once it is not a draft and its published date has passed (build time, UTC). */
// PREVIEW_DATE=YYYY-MM-DD lets you build the site as it will look on a future date (testing queued posts).
const buildNow = () => (process.env.PREVIEW_DATE ? new Date(process.env.PREVIEW_DATE + 'T23:59:59Z') : new Date());
export const isLive = (g: Guide, now = buildNow()) => !g.data.draft && g.data.published.valueOf() <= now.valueOf();

export async function liveGuides() {
  const all = await getCollection('guides');
  return all.filter((g) => isLive(g)).sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

export const guideUrl = (g: Guide) => `/${g.data.hub}/${g.id}/`;

/** Short headline for cards: the SEO title without the year tag, e.g. "Golf Simulator Room Size: Minimum Dimensions". */
export const cardTitle = (g: Guide) => g.data.title.replace(/\s*\((?:19|20)\d{2}[^)]*\)/, '').replace(/\s{2,}/g, ' ').trim();
