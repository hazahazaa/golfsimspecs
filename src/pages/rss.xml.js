import rss from '@astrojs/rss';
import { liveGuides, guideUrl } from '../lib/content';
import { SITE } from '../data/site';

export async function GET(context) {
  const guides = await liveGuides();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: guides.map((g) => ({
      title: g.data.h1,
      description: g.data.description,
      pubDate: g.data.published,
      link: guideUrl(g),
    })),
  });
}
