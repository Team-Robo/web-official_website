import { useEffect } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import { searchablePaths } from './data/searchIndex'
import { pageTitle } from './data/seo'
import { prefetchTeamMembers } from './data/teamMembers'
import NotFoundPage from './pages/NotFoundPage'
import { routes } from './routes'

// Every page must be findable in the header search. During development, warn about any route that isn't
// (fix: link it from navLinks in site.ts, as a header link or a dropdown item)
if (import.meta.env.DEV) {
  const missing = Object.keys(routes).filter((path) => !searchablePaths.includes(path))
  if (missing.length > 0) console.warn(`Pages missing from the header search: ${missing.join(', ')}`)
}

// `path` comes from the address in the browser (main.tsx) and from the list of routes during the build (entry-server.tsx),
// so nothing here may read `window` while rendering
export default function App({ path }: { path: string }) {
  // Already in the built HTML; this is for the dev server
  useEffect(() => {
    document.title = pageTitle(path)
  }, [path])

  // A link to a part of a page (/competitions#barn): on the dev server the page is drawn after the browser looked for
  // that part, so go there now
  useEffect(() => {
    const hash = window.location.hash
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    target?.scrollIntoView()
  }, [])

  // The Team page's roster comes from the API: start loading it early (see data/teamMembers.ts)
  useEffect(() => {
    prefetchTeamMembers()
  }, [])

  const Page = routes[path] ?? NotFoundPage

  return (
    // At least one screen tall, with <main> taking the spare height, so on a short page the footer still sits at the
    // bottom of the screen instead of leaving an empty band below it (divided by the page zoom set in index.css)
    <div className="flex min-h-[calc(100dvh/var(--page-zoom,1))] flex-col">
      <Header currentPath={path} />
      {/* overflow-x-clip trims the grey section backgrounds where they run past the screen edges (see components.css),
          without breaking the sticky header */}
      <main className="flex-1 overflow-x-clip">
        <Page />
      </main>
      <Footer />
    </div>
  )
}
