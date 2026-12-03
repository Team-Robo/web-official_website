import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect, type ComponentType } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import { searchablePaths } from './data/searchIndex'
import { competitionEvents } from './data/site'
import CompetitionEventPage from './pages/CompetitionEventPage'
import CompetitionsPage from './pages/CompetitionsPage'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import NewsPage from './pages/NewsPage'
import PublicationsPage from './pages/PublicationsPage'
import SponsorsPage from './pages/SponsorsPage'
import TeamPage from './pages/TeamPage'
import { prefetchTeamMembers } from './data/teamMembers'
import TechnologyHardwarePage from './pages/TechnologyHardwarePage'
import TechnologyPage from './pages/TechnologyPage'
import TechnologySoftwarePage from './pages/TechnologySoftwarePage'

type Route = { page: ComponentType; title: string }

// Path → page. Nav links are plain <a href>, so each click is a full page load
// and the page is picked from the URL once on startup.
const routes: Record<string, Route> = {
  '/': { page: HomePage, title: 'Team Robo@EEE' },
  '/competitions': { page: CompetitionsPage, title: 'Competitions · Team Robo@EEE' },
  '/technology': { page: TechnologyPage, title: 'Technology · Team Robo@EEE' },
  '/technology/hardware': { page: TechnologyHardwarePage, title: 'Hardware · Team Robo@EEE' },
  '/technology/software': { page: TechnologySoftwarePage, title: 'Software · Team Robo@EEE' },
  '/publications': { page: PublicationsPage, title: 'Publications · Team Robo@EEE' },
  '/team': { page: TeamPage, title: 'Team · Team Robo@EEE' },
  '/sponsors': { page: SponsorsPage, title: 'Sponsors · Team Robo@EEE' },
  '/join': { page: JoinPage, title: 'Join Us · Team Robo@EEE' },
  '/blog': { page: NewsPage, title: 'Blog · Team Robo@EEE' },
  // One page per competition in the header's Competitions dropdown
  ...Object.fromEntries(
    competitionEvents.map((event) => [
      event.href,
      { page: () => <CompetitionEventPage event={event} />, title: `${event.name} · Team Robo@EEE` },
    ]),
  ),
}

// Every page must be findable in the header search. During development, warn about any route that isn't
// (fix: link it from navLinks in site.ts, as a header link or a dropdown item)
if (import.meta.env.DEV) {
  const missing = Object.keys(routes).filter((path) => !searchablePaths.includes(path))
  if (missing.length > 0) console.warn(`Pages missing from the header search: ${missing.join(', ')}`)
}

// Old addresses of renamed or merged pages, so existing links and bookmarks still work. A target can point at a part
// of a page: the About page is now the About Us part of the Home page.
const renamedPaths: Record<string, string> = { '/news': '/blog', '/about': '/#about' }

// Ignore a trailing slash so /team/ matches /team
const requestedPath = window.location.pathname.replace(/(.)\/+$/, '$1')
const [renamedPath, renamedHash] = (renamedPaths[requestedPath] ?? requestedPath).split('#')
const currentPath = renamedPath
if (renamedPaths[requestedPath]) {
  const hash = renamedHash ? `#${renamedHash}` : window.location.hash
  window.history.replaceState(null, '', currentPath + window.location.search + hash)
}
const route = routes[currentPath] ?? routes['/']

function App() {
  // Scroll-reveal animations on cards and photos only, never on headings or text, each playing once
  // (see "Animations" in the README)
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  useEffect(() => {
    document.title = route.title
  }, [])

  // A link to a part of a page (/#about): the page is drawn after the browser looked for that part, so go there now
  useEffect(() => {
    const hash = window.location.hash
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    target?.scrollIntoView()
  }, [])

  // The Team page's roster comes from the API: start loading it early (see data/teamMembers.ts)
  useEffect(() => {
    prefetchTeamMembers()
  }, [])

  const Page = route.page

  return (
    // At least one screen tall, with <main> taking the spare height, so on a short page the footer still sits at the
    // bottom of the screen instead of leaving an empty band below it (divided by the page zoom set in index.css)
    <div className="flex min-h-[calc(100dvh/var(--page-zoom,1))] flex-col">
      <Header currentPath={currentPath} />
      {/* overflow-x-clip trims the grey section backgrounds where they run past the screen edges (see components.css),
          without breaking the sticky header */}
      <main className="flex-1 overflow-x-clip">
        <Page />
      </main>
      <Footer />
    </div>
  )
}

export default App
