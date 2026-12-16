// Automatic internal linking by semantic proximity + buying path (method step 9).
// Ranks the other live guides for "what should this reader read next": TF-IDF cosine on
// title/h1/description/body, boosted for the same cocoon cluster, the next stage of the buying
// path (learn -> compare -> buy) and the cluster's money pages. Build-time only, no external API.
import type { Guide } from './content';
import { cocoonOf, CLUSTERS } from '../data/cocoon';
import { buildVectors, cosine, pathScore } from './semantic-core.mjs';

// One build = one set of live guides, so cache by the sorted id list (liveGuides() returns a new array each call).
let cacheKey = '';
let cacheVecs: Map<string, Map<string, number>> = new Map();
function vectors(all: Guide[]) {
  const key = all.map((g) => g.id).sort().join(',');
  if (key !== cacheKey) {
    cacheVecs = buildVectors(all.map((g) => ({ id: g.id, head: `${g.data.title} ${g.data.h1} ${g.data.description}`, body: g.body ?? '' })));
    cacheKey = key;
  }
  return cacheVecs;
}

export function rankNext(entry: Guide, all: Guide[]): { guide: Guide; score: number; sim: number }[] {
  const vecs = vectors(all);
  const me = vecs.get(entry.id);
  if (!me) return [];
  const mine = cocoonOf(entry.id, entry.data.hub);
  const money = CLUSTERS[mine.cluster].money as readonly string[];
  return all
    .filter((g) => g.id !== entry.id)
    .map((g) => {
      const sim = cosine(me, vecs.get(g.id)!);
      return { guide: g, sim, score: pathScore(sim, mine, cocoonOf(g.id, g.data.hub), g.id, money) };
    })
    .sort((a, b) => b.score - a.score);
}
