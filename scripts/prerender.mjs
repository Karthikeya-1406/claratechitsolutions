// Build step: turns the single-page app into one static HTML file per route,
// each with its own <title>, meta tags and structured data, plus sitemap.xml,
// robots.txt, feed.xml (RSS) and llms.txt. Fails the build on broken internal links.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, getSeo, headTags, ALL_PATHS, LASTMOD, FEED, SITE } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)
if (!template.includes('<!--app-head-->')) throw new Error('index.html is missing <!--app-head-->')

// Preload the two fonts used above the fold, so headlines render in the right font immediately.
const assets = fs.readdirSync(path.join(dist, 'assets'))
const preloads = [/^anton-latin-400-normal.*\.woff2$/, /^archivo-latin-400-normal.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
template = template.replace('<!--app-head-->', [...preloads, '<!--app-head-->'].join('\n    '))

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const known = new Set(ALL_PATHS)
const broken = []

function page(url) {
  const html = render(url)
  // Every internal link must point to a real page or file.
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)[^"]*"/g)) {
    const clean = href.length > 1 ? href.replace(/\/+$/, '') : href
    if (!known.has(clean) && !fs.existsSync(path.join(dist, clean))) broken.push(`${url} → ${href}`)
  }
  return template
    .replace('<!--app-head-->', headTags(getSeo(url)))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

for (const url of ALL_PATHS) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(url))
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404'))

if (broken.length) {
  console.error(`\nBroken internal links:\n  ${[...new Set(broken)].join('\n  ')}\n`)
  process.exit(1)
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const priority = (u) =>
  u === '/' ? '1.0' : /^\/(solutions|industries)\/./.test(u) ? '0.9' : /^\/insights\/./.test(u) ? '0.7' : '0.8'
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ALL_PATHS.map(
      (u) =>
        `  <url><loc>${SITE.url}${u === '/' ? '/' : u}</loc><lastmod>${LASTMOD[u] ?? today}</lastmod><priority>${priority(u)}</priority></url>`,
    ).join('\n') +
    `\n</urlset>\n`,
)

// robots.txt
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)

// feed.xml (RSS 2.0): lets feed readers, aggregators and some search tools pick up new articles.
const articles = [...FEED.articles].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published))
const rfc822 = (d) => new Date(`${d}T09:00:00+05:30`).toUTCString()
fs.writeFileSync(
  path.join(dist, 'feed.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n` +
    `  <title>${esc(SITE.name)} — Insights</title>\n  <link>${SITE.url}/insights</link>\n` +
    `  <description>Guides on ERP, industry software, automation, AI and SEO.</description>\n  <language>en-in</language>\n` +
    `  <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />\n` +
    (articles[0] ? `  <lastBuildDate>${rfc822(articles[0].updated ?? articles[0].published)}</lastBuildDate>\n` : '') +
    articles
      .map(
        (a) =>
          `  <item>\n    <title>${esc(a.title)}</title>\n    <link>${a.url}</link>\n    <guid>${a.url}</guid>\n` +
          `    <category>${esc(a.category)}</category>\n    <pubDate>${rfc822(a.published)}</pubDate>\n` +
          `    <description>${esc(a.description)}</description>\n  </item>`,
      )
      .join('\n') +
    `\n</channel>\n</rss>\n`,
)

// llms.txt: a plain-text map of the site for AI assistants. Harmless and free, but not a ranking shortcut.
const list = (items) => items.map((i) => `- [${i.label}](${i.url}): ${i.description}`).join('\n')
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# ${SITE.name}\n\n> Custom software, ERP, CRM, AI and automation company in Hyderabad, India, serving clients in India, USA, UK and UAE.\n\n` +
    `## Software solutions\n${list(FEED.landings.filter((l) => l.kind === 'solutions'))}\n\n` +
    `## Industry software\n${list(FEED.landings.filter((l) => l.kind === 'industries'))}\n\n` +
    `## Guides\n${list(articles.map((a) => ({ label: a.title, url: a.url, description: a.description })))}\n\n` +
    `## Company\n- [About](${SITE.url}/about)\n- [Portfolio](${SITE.url}/portfolio)\n- [Contact](${SITE.url}/contact)\n`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${ALL_PATHS.length} pages + 404, sitemap.xml, robots.txt, feed.xml and llms.txt. No broken links.`)
