// Tells Bing (and other IndexNow search engines) that pages are new or changed.
// Run after a deploy is live:
//   node scripts/indexnow.mjs                 all pages in the live sitemap
//   node scripts/indexnow.mjs /book-now ...   only these pages
// The key is public by design: it is served at /<key>.txt to prove site ownership.
const HOST = "www.quickoo.co.uk";
const KEY = "2bbc5fda5bc5d2c44d209fb5ada7b27e";
const keyLocation = `https://${HOST}/${KEY}.txt`;

const live = await (await fetch(keyLocation)).text();
if (live.trim() !== KEY) throw new Error("IndexNow key file is not live yet; deploy first");

let urlList = process.argv.slice(2).map((path) => new URL(path, `https://${HOST}`).href);
if (!urlList.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
console.log(`IndexNow: ${urlList.length} pages sent, HTTP ${response.status} ${await response.text()}`);
if (!response.ok) process.exitCode = 1;
