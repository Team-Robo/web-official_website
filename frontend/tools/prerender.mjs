// Last step of `yarn build`: writes one finished HTML file per page into dist/, plus 404.html and sitemap.xml.
// Uses dist/index.html as the template and the server build of the site in dist-ssr/ (src/entry-server.tsx).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { loadEnv } from 'vite'
import { paths, renderPage, siteUrl } from '../dist-ssr/entry-server.js'

const dist = 'dist'
const apiUrl = loadEnv('production', process.cwd(), 'VITE_').VITE_API_URL

// The public member list, so the Team page's names are in its HTML. The build carries on without it: the page then
// loads the members in the browser, which it does anyway to pick up later changes.
async function loadMembers() {
  if (!apiUrl) return []
  try {
    const response = await fetch(`${apiUrl}/team-members`, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`status ${response.status}`)
    return await response.json()
  } catch (error) {
    console.warn(`prerender: Team page built without its members (${error.message})`)
    return []
  }
}

const template = await readFile(join(dist, 'index.html'), 'utf8')
const members = await loadMembers()

function buildPage(path) {
  const { head, html } = renderPage(path, members)
  const saved =
    path === '/team' && members.length > 0
      ? `<script type="application/json" id="team-members">${JSON.stringify(members).replaceAll('<', '\\u003c')}</script>`
      : ''
  // Functions, so a "$" in the text isn't read as a replacement pattern
  const page = template.replace('<!--head-->', () => head).replace('<div id="root"></div>', () => `<div id="root">${html}</div>${saved}`)
  if (page.includes('<!--head-->') || page.includes('<div id="root"></div>')) throw new Error(`prerender: ${path} came out empty`)
  return page
}

for (const path of paths) {
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, buildPage(path))
}
await writeFile(join(dist, '404.html'), buildPage(undefined))

const urls = paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

await rm('dist-ssr', { recursive: true })
console.log(`prerender: ${paths.length} pages, ${members.length} member entries`)
