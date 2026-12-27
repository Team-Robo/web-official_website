import { competitionEvents, navLinks, publications, robocupDates, type NavLink } from './site'
import { blogArticleLinks, blogPosts } from './blogPosts'
import { githubOrgUrl, instagramUrl, linkedinCompanyUrl, teamEmail, youtubeEmbedUrl, youtubeId, youtubeUrl } from './links'
import { pageSeo, siteName, siteUrl } from './seo'
import { softwareGuides, softwarePaths, softwareSubpageLinks } from './software'

// Schema.org data (JSON-LD) for search engines, one graph per page, written into the HTML by the build. Everything comes
// from the same data the pages show. Don't add anything here that a visitor can't also read on the page.
type Node = Record<string, unknown>

const teamId = `${siteUrl}/#team`
const websiteId = `${siteUrl}/#website`
const team = { '@id': teamId }
const absolute = (path: string) => (path.startsWith('http') ? path : `${siteUrl}${path === '/' ? '/' : path}`)

const organization: Node = {
  '@type': 'Organization',
  '@id': teamId,
  name: siteName,
  alternateName: ['Robo@EEE', 'Team Robo', 'Team Robo NTU'],
  description:
    'Student robotics team at the School of Electrical and Electronic Engineering, Nanyang Technological University (NTU), Singapore.',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.jpg`,
  image: `${siteUrl}/share.jpg`,
  email: teamEmail,
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: 'School of Electrical and Electronic Engineering, Nanyang Technological University',
    url: 'https://www.ntu.edu.sg/eee',
    parentOrganization: { '@type': 'CollegeOrUniversity', name: 'Nanyang Technological University', alternateName: 'NTU Singapore', url: 'https://www.ntu.edu.sg/' },
  },
  location: { '@type': 'Place', address: { '@type': 'PostalAddress', addressCountry: 'SG', addressLocality: 'Singapore' } },
  knowsAbout: ['Embodied AI', 'Autonomous robot navigation', 'Robot manipulation', 'Robotic grasping', 'Robot perception', 'ROS 2', 'RoboCup@Home', 'BARN Challenge'],
  sameAs: [githubOrgUrl, linkedinCompanyUrl, youtubeUrl, instagramUrl],
}

const website: Node = { '@type': 'WebSite', '@id': websiteId, name: siteName, alternateName: 'Robo@EEE', url: `${siteUrl}/`, publisher: team, inLanguage: 'en' }

const flatten = (links: NavLink[]): NavLink[] => links.flatMap((link) => [link, ...flatten(link.children ?? [])])
const labels = new Map([...flatten(navLinks), ...blogArticleLinks, ...softwareSubpageLinks].map((link) => [link.href, link.label]))

// Home › Competitions › ICRA BARN 2026, from the address
function breadcrumbs(path: string): Node {
  const parts = path.split('/').filter(Boolean)
  const trail = ['/', ...parts.map((_, index) => `/${parts.slice(0, index + 1).join('/')}`)]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((href, index) => ({ '@type': 'ListItem', position: index + 1, name: labels.get(href) ?? href, item: absolute(href) })),
  }
}

function extras(path: string): Node[] {
  if (path === '/publications')
    return publications.map((paper) => ({
      '@type': paper.schemaType ?? 'ScholarlyArticle',
      headline: paper.title,
      author: paper.authors.map((name) => ({ '@type': 'Person', name })),
      datePublished: String(paper.year),
      url: absolute(paper.links[0].href),
      sameAs: paper.links.find((link) => link.label === 'DOI')?.href,
    }))

  const post = blogPosts.find((item) => item.href === path)
  if (post)
    return [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.seo.description,
        datePublished: post.published,
        author: team,
        publisher: team,
        mainEntityOfPage: absolute(path),
        image: absolute(post.photo.src),
        articleSection: post.topic,
        inLanguage: 'en',
        citation: post.sources.map((source) => absolute(source.href)),
      },
    ]

  const guide = softwareGuides.find((item) => item.href === path)
  if (guide)
    return [
      {
        '@type': 'TechArticle',
        headline: guide.title,
        description: guide.seo.description,
        author: team,
        publisher: team,
        mainEntityOfPage: absolute(path),
        inLanguage: 'en',
      },
    ]

  const event = competitionEvents.find((item) => item.href === path)
  const nodes: Node[] = []
  if (event?.href === robocupDates.href)
    nodes.push({
      '@type': 'SportsEvent',
      name: event.name,
      startDate: robocupDates.start,
      endDate: robocupDates.end,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: 'Nuremberg', address: { '@type': 'PostalAddress', addressLocality: 'Nuremberg', addressCountry: 'DE' } },
      competitor: team,
      url: robocupDates.officialUrl,
    })
  if (event?.video)
    nodes.push({
      '@type': 'VideoObject',
      name: event.video.description,
      description: `${siteName}: ${event.video.description}`,
      uploadDate: event.video.uploaded,
      duration: event.video.duration,
      thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId(event.video.url)}/hqdefault.jpg`,
      embedUrl: youtubeEmbedUrl(event.video.url),
      publisher: team,
    })
  return nodes
}

export function structuredData(path: string): string {
  const { title, description } = pageSeo[path]
  const pageType =
    path === '/about'
      ? 'AboutPage'
      : path === '/blog' || path === softwarePaths.repositories || path === softwarePaths.architecture
        ? 'CollectionPage'
        : 'WebPage'
  const page: Node = { '@type': pageType, '@id': absolute(path), url: absolute(path), name: title, description, isPartOf: { '@id': websiteId }, about: team, inLanguage: 'en' }
  const graph = [organization, website, page, ...(path === '/' ? [] : [breadcrumbs(path)]), ...extras(path)]
  // "<" is escaped so the text can never close the <script> it sits in
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}
