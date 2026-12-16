// Shared by the site build (src/lib/semantic.ts) and scripts/link-suggest.mjs.
// TF-IDF + cosine over guide text, then a buying-path score (method step 9).

const STOP = new Set(
  'a an and are as at be by can do does for from has have how if in is it its of on or our so than that the their them then there these they this to up was we what when which who why will with you your yours not no more most less about into over under per vs also each only just but out all any one two three ft lb'.split(' '),
);

export function tokens(text) {
  return text
    .toLowerCase()
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\]\([^)]*\)/g, '] ') // drop link targets, keep anchor words
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[:{}[\]#*_|>`"=()]/g, ' ')
    .replace(/[^a-z0-9+\- ]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^-+|-+$/g, ''))
    .filter((w) => w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w));
}

/** docs: [{ id, head, body }] -> Map(id -> normalized TF-IDF vector). Head text counts 3x. */
export function buildVectors(docs) {
  const toks = docs.map((d) => ({ id: d.id, t: [...tokens(d.head), ...tokens(d.head), ...tokens(d.head), ...tokens(d.body)] }));
  const df = new Map();
  for (const d of toks) for (const t of new Set(d.t)) df.set(t, (df.get(t) ?? 0) + 1);
  const n = toks.length;
  const out = new Map();
  for (const d of toks) {
    const tf = new Map();
    for (const t of d.t) tf.set(t, (tf.get(t) ?? 0) + 1);
    const v = new Map();
    let norm = 0;
    for (const [t, c] of tf) {
      const w = (1 + Math.log(c)) * Math.log((n + 1) / ((df.get(t) ?? 0) + 1));
      if (w > 0) { v.set(t, w); norm += w * w; }
    }
    norm = Math.sqrt(norm) || 1;
    for (const [t, w] of v) v.set(t, w / norm);
    out.set(d.id, v);
  }
  return out;
}

export function cosine(a, b) {
  let s = 0;
  const [small, big] = a.size < b.size ? [a, b] : [b, a];
  for (const [t, w] of small) { const o = big.get(t); if (o) s += w * o; }
  return s;
}

/** Buying-path score from page `from` to page `to`. c* = { cluster, stage }, money = money slugs of from's cluster. */
export function pathScore(sim, cFrom, cTo, toId, money) {
  let score = sim;
  if (cTo.cluster === cFrom.cluster) score += 0.12;
  if (cTo.stage > cFrom.stage) score += 0.06;
  else if (cTo.stage === cFrom.stage) score += 0.02;
  if (money.includes(toId)) score += 0.05;
  return score;
}
