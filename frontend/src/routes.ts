import { createElement, type ComponentType } from 'react'
import { guides } from './data/guides'
import { competitionEvents } from './data/site'
import AboutPage from './pages/AboutPage'
import CompetitionEventPage from './pages/CompetitionEventPage'
import CompetitionsPage from './pages/CompetitionsPage'
import GuidePage from './pages/GuidePage'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import NewsPage from './pages/NewsPage'
import PublicationsPage from './pages/PublicationsPage'
import SponsorsPage from './pages/SponsorsPage'
import TeamPage from './pages/TeamPage'
import TechnologyHardwarePage from './pages/TechnologyHardwarePage'
import TechnologyPage from './pages/TechnologyPage'
import TechnologySoftwarePage from './pages/TechnologySoftwarePage'

// Path → page. Nav links are plain <a href>, so each click is a full page load. The build writes one HTML file per
// path in this list (entry-server.tsx), so a path that isn't here is a 404. Each also needs an entry in data/seo.ts.
export const routes: Record<string, ComponentType> = {
  '/': HomePage,
  '/about': AboutPage,
  '/competitions': CompetitionsPage,
  '/technology': TechnologyPage,
  '/technology/hardware': TechnologyHardwarePage,
  '/technology/software': TechnologySoftwarePage,
  '/publications': PublicationsPage,
  '/team': TeamPage,
  '/sponsors': SponsorsPage,
  '/join': JoinPage,
  '/blog': NewsPage,
  // One page per competition in the header's Competitions dropdown
  ...Object.fromEntries(competitionEvents.map((event) => [event.href, () => createElement(CompetitionEventPage, { event })])),
  // One page per technical guide
  ...Object.fromEntries(guides.map((guide) => [guide.href, () => createElement(GuidePage, { guide })])),
}
