// Run AFTER deploying: `npm run indexnow`
// Tells Bing, Yandex, Seznam, Naver and other IndexNow engines about every URL in the
// sitemap so they recrawl right away. Free. (Google doesn't use IndexNow; it reads the sitemap
// submitted in Search Console.) Only submit URLs that are live, or the key check fails.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const keyFile = fs.readdirSync(path.join(process.cwd(), 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('IndexNow key file (32 hex characters + .txt) not found in public/')
const key = keyFile.replace('.txt', '')

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const host = new URL(urlList[0]).host

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList }),
})
console.log(`IndexNow: ${res.status} ${res.statusText} — submitted ${urlList.length} URLs for ${host}`)
if (res.status >= 400) {
  console.log(await res.text())
  process.exit(1)
}
