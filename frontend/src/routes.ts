import { createElement, type ComponentType } from 'react'
import { blogPosts } from './data/blogPosts'
import { competitionEvents } from './data/site'
import { softwareGuides, softwarePaths } from './data/software'
import AboutPage from './pages/AboutPage'
import BlogArticlePage from './pages/BlogArticlePage'
import BlogPage from './pages/BlogPage'
import CompetitionEventPage from './pages/CompetitionEventPage'
import CompetitionsPage from './pages/CompetitionsPage'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import PublicationsPage from './pages/PublicationsPage'
import SoftwareArchitecturePage from './pages/SoftwareArchitecturePage'
import SoftwareGuidePage from './pages/SoftwareGuidePage'
import SoftwareRepositoriesPage from './pages/SoftwareRepositoriesPage'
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
  [softwarePaths.repositories]: SoftwareRepositoriesPage,
  [softwarePaths.architecture]: SoftwareArchitecturePage,
  '/publications': PublicationsPage,
  '/team': TeamPage,
  '/sponsors': SponsorsPage,
  '/join': JoinPage,
  '/blog': BlogPage,
  // One page per competition in the header's Competitions dropdown
  ...Object.fromEntries(competitionEvents.map((event) => [event.href, () => createElement(CompetitionEventPage, { event })])),
  ...Object.fromEntries(blogPosts.map((post) => [post.href, () => createElement(BlogArticlePage, { post })])),
  ...Object.fromEntries(softwareGuides.map((guide) => [guide.href, () => createElement(SoftwareGuidePage, { guide })])),
}
