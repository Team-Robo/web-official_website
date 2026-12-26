// Tells Bing and the other IndexNow search engines (https://www.indexnow.org) that our pages have changed. Run it by hand
// after a deployment that changed page text: yarn indexnow. Google doesn't use IndexNow; it reads sitemap.xml.
// The key isn't a secret: the engines check it against public/<key>.txt on the live site.
const site = 'https://www.teamroboeee.sg'
const key = 'b15add69445e4f0b7a6463a46c0940fb'

const sitemap = await fetch(`${site}/sitemap.xml`).then((response) => response.text())
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
if (urlList.length === 0) throw new Error('No pages found in the live sitemap.xml: deploy the site first')

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, urlList }),
})
// 200 = received, 202 = received, key still being checked
console.log(`IndexNow: ${urlList.length} pages, status ${response.status}`)
if (!response.ok) process.exitCode = 1
