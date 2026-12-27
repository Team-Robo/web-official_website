// Used only by the build (tools/prerender.mjs): turns every route into finished HTML, because most AI crawlers don't
// run JavaScript and would otherwise see an empty page.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { blogPosts } from './data/blogPosts'
import { notFoundSeo, pageSeo, siteName, siteUrl } from './data/seo'
import { structuredData } from './data/structuredData'
import { seedTeamMembers, type TeamMember } from './data/teamMembers'
import { routes } from './routes'

export { siteUrl }
export const paths = Object.keys(routes)

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// Tags for the <head>. `path` undefined = the 404 page
function head(path?: string): string {
  const { title, description } = path === undefined ? notFoundSeo : pageSeo[path]
  const tags = [`<title>${escape(title)}</title>`, `<meta name="description" content="${escape(description)}" />`]
  if (path === undefined) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const url = siteUrl + path
  const photo = blogPosts.find((post) => post.href === path)?.photo
  const properties = {
    'og:type': photo ? 'article' : 'website',
    'og:site_name': siteName,
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': siteUrl + (photo?.src ?? '/share.jpg'),
    'og:image:width': String(photo?.width ?? 1200),
    'og:image:height': String(photo?.height ?? 630),
    'og:image:alt': photo?.alt ?? 'Team Robo@EEE members with the Galaxea R1 robot in the lab',
  }
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    ...Object.entries(properties).map(([name, content]) => `<meta property="${name}" content="${escape(content)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${structuredData(path)}</script>`,
  ].join('\n    ')
}

export function renderPage(path: string | undefined, members: TeamMember[]) {
  if (path !== undefined && !pageSeo[path]) throw new Error(`${path} has no title and description: add it to src/data/seo.ts`)
  seedTeamMembers(members)
  const html = renderToString(
    <StrictMode>
      <App path={path ?? '/404'} />
    </StrictMode>,
  )
  return { head: head(path), html }
}
