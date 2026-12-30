// Tells Bing and the other IndexNow search engines about every page in the live sitemap.
// Run it after a release is live: npm run indexnow   (add -- --dry to only list the pages)
// Google doesn't use IndexNow; it reads the sitemap submitted in Search Console.
const site = 'https://www.bigbrosai.com';
const key = '85db4ee53f387988b571ac436cd94dbc'; // public by design: the same value is served at /<key>.txt

const sitemap = await fetch(`${site}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap returned ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`${urlList.length} pages in the live sitemap`);
if (process.argv.includes('--dry')) {
  console.log(urlList.join('\n'));
  process.exit();
}

const served = await fetch(`${site}/${key}.txt`);
if (!served.ok || (await served.text()).trim() !== key) throw new Error('The key file is not live yet. Publish the site first.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
if (!res.ok) throw new Error(`IndexNow returned ${res.status}: ${await res.text()}`);
console.log(`Submitted (${res.status})`);
