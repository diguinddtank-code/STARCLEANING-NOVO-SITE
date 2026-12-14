// Tells Bing (and Copilot / ChatGPT search, which use Bing) that the site's pages changed.
// Usage, after a deploy:  INDEXNOW_KEY=... node scripts/indexnow.mjs [url ...]
// With no URLs it sends every URL in the live sitemap.
const SITE = 'https://www.starcleaningsc.com';
const key = process.env.INDEXNOW_KEY;
if (!key) {
  console.error('Set INDEXNOW_KEY (the same value as in Vercel).');
  process.exit(1);
}

let urls = process.argv.slice(2);
if (urls.length === 0) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/indexnow-key.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urls.length} URLs)`);
