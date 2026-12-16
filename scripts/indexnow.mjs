// Tells Bing (and Copilot / ChatGPT search, which use Bing) that the site's pages changed.
// Usage, after a deploy:  node scripts/indexnow.mjs [url ...]
// With no URLs it sends every URL in the live sitemap.
const SITE = 'https://www.starcleaningsc.com';
// Public by design: the same value is served at /<key>.txt so Bing can check we own the site.
const key = 'eb37fb795120f3ef4471a85c59b345b6';

let urls = process.argv.slice(2);
if (urls.length === 0) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urls.length} URLs)`);
