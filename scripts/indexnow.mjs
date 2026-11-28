// Submits URLs to IndexNow (Bing, Yandex, Seznam, Naver...). ChatGPT search relies on Bing's index.
// node scripts/indexnow.mjs                -> every URL in the live sitemap
// node scripts/indexnow.mjs <url> <url>    -> those URLs + home, hubs, sitemap (waits until they return 200)
const HOST = 'golfsimspecs.com';
const KEY = '2d0e91e1d92e73c8e04018b6ee853a34';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let urlList = process.argv.slice(2).filter(Boolean);
if (urlList.length) {
  for (const u of urlList) {
    for (let i = 0; i < 20; i++) {
      const r = await fetch(u, { redirect: 'manual' });
      if (r.status === 200) break;
      console.log(`${u} -> ${r.status}, waiting for deploy...`);
      await sleep(30000);
    }
  }
  urlList.push(`https://${HOST}/`, `https://${HOST}/golf-simulators/`, `https://${HOST}/launch-monitors/`, `https://${HOST}/sim-setup/`);
} else {
  const res = await fetch(`https://${HOST}/sitemap-0.xml`);
  if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
  urlList = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
urlList = [...new Set(urlList)];
console.log(`Submitting ${urlList.length} URLs`);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow responded ${r.status}`);
if (r.status >= 400) process.exit(1);
