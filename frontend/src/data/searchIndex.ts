import { blogArticleLinks, blogPaths } from './blogPosts'
import {
  benchmarks,
  corePartners,
  teamDepartments,
  milestones,
  navLinks,
  platforms,
  publications,
  sponsors,
  type NavLink,
} from './site'
import { softwareGuides, softwarePaths, softwareRepositories, softwareSubpageLinks } from './software'

export type SearchPage = NavLink & { description: string; keywords: string[] }

// What each page can be found by, on top of its name. Lists pulled from site.ts
// (robots, article titles, …) stay in sync automatically. Member names aren't searchable: they come from the
// backend, which is only called on the Team page.
const pageDetails: Record<string, { description: string; keywords: string[] }> = {
  '/': {
    description: 'Our mission, robot and achievements',
    keywords: [
      'home', 'team robo', 'robo@eee', 'mission', 'embodied ai', 'spatial intelligence', 'physical reasoning', 'achievements', 'latest results', 'skills', 'perceive', 'navigate', 'grasp', 'hand over',
      ...benchmarks.map((b) => b.event),
    ],
  },
  '/about': {
    description: 'Who we are and how we work',
    keywords: ['about us', 'origin', 'mission', 'history', 'story', 'founded 2024', 'mlda@eee', 'mlda robo', 'strategic transition', 'ace', 'assemble compete execute', 'our approach'],
  },
  '/competitions': {
    description: 'RoboCup@Home, ICRA BARN and our roadmap',
    keywords: ['competition', 'icra', 'ieee', 'barn', 'barn challenge', 'robocup@home', 'robocup', 'results', 'awards', 'milestones', 'roadmap', 'vienna', ...milestones.map((m) => m.title)],
  },
  '/technology': {
    description: 'Our hardware, software and publications at a glance',
    keywords: ['tech', 'engineering', 'pipeline', 'hardware', 'software', 'publications'],
  },
  '/technology/hardware': {
    description: 'Our robots in 3D, with their specs',
    keywords: ['robots', 'robot deployments', 'platforms', 'hardware', 'specs', 'cad', '3d', 'model', 'sensors', ...platforms.map((p) => p.name), ...platforms.flatMap((p) => p.specs)],
  },
  '/technology/software': {
    description: 'Our open-source repositories and system architecture guides',
    keywords: ['software', 'open source', 'github', 'code', 'repositories', 'releases', 'documentation', 'ros', 'ros 2'],
  },
  [softwarePaths.repositories]: {
    description: 'All 25 public ROS packages and ICRA BARN repositories',
    keywords: [
      'repositories',
      'repos',
      'packages',
      'open source',
      'github',
      ...softwareRepositories.flatMap((r) => [r.title, r.repo]),
    ],
  },
  [softwarePaths.architecture]: {
    description: 'RoboCup@Home (ROS 2) and BARN Challenge (ROS 1) architecture guides',
    keywords: ['architecture', 'stack', 'guides', 'ros 2', 'ros 1', 'robocup@home', 'barn challenge', 'data flow', 'ros interfaces'],
  },
  ...Object.fromEntries(
    softwareGuides.map((guide) => [
      guide.href,
      {
        description: `${guide.stack} architecture guide`,
        keywords: [guide.title, guide.stack, ...guide.keywords],
      },
    ]),
  ),
  [blogPaths.navigation]: {
    description: 'How we drive through tight spaces',
    keywords: ['navigation', 'autonomous navigation', 'mpc', 'nmpc', 'model predictive control', 'obstacle avoidance', 'dynamic obstacles', 'local planner', 'acados', 'casadi', 'barn', 'jackal'],
  },
  [blogPaths.grasping]: {
    description: 'How our robot picks up objects',
    keywords: ['grasping', 'grasp', '6-dof', 'manipulation', 'sam 3', 'f2g-pose', 'graspgenx', 'anygrasp', 'moveit', 'pick and place'],
  },
  [blogPaths.robocupHome]: {
    description: 'How our RoboCup@Home robot works',
    keywords: ['robocup@home', 'service robot', 'behaviour tree', 'behavior tree', 'speech', 'whisper', 'nav2', 'person tracking', 'seat detection', 'cabinet', 'system', 'apple handover'],
  },
  '/publications': {
    description: 'RoboCup@Home and BARN Challenge papers',
    keywords: ['publications', 'papers', 'research', 'articles', 'paper', 'report', 'ieee robotics & automation magazine', 'barn', 'robocup@home', 'tdp', ...publications.map((p) => p.title)],
  },
  '/team': {
    description: 'Active members and advisors',
    keywords: ['our team', 'members', 'people', 'who we are', 'advisors', 'faculty', 'professor', 'student advisors', 'leads', ...teamDepartments.map((d) => d.name)],
  },
  '/sponsors': {
    description: 'Who supports us, and how to partner with us',
    keywords: ['sponsor', 'partners', 'collaborations', 'collaboration', 'partnership', 'partner with us', 'sponsorship deck', 'supporters', ...corePartners.map((p) => p.name), ...sponsors.map((s) => s.name)],
  },
  '/join': {
    description: 'Recruitment, FAQ and how to apply',
    keywords: ['join', 'apply', 'application', 'recruitment', 'recruiting', 'sign up', 'faq', 'questions', 'selection process', 'interview', 'contact'],
  },
  '/blog': {
    description: 'Articles on how we build and test robots',
    keywords: ['blog', 'news', 'articles', 'posts', 'stories'],
  },
}

const normalize = (text: string) => text.toLowerCase().replace(/\s+/g, ' ').trim()
// Words of a text, split on spaces and punctuation. "@" stays inside a word, so "RoboCup@Home" is one
// word: "robocup" finds it, but "home" only finds the Home page.
const wordsOf = (text: string) => normalize(text).split(/[^a-z0-9@]+/).filter(Boolean)

// Search covers the header links, their dropdown pages, and each Blog article.
const flatten = (links: NavLink[], parent?: NavLink): { link: NavLink; parent?: NavLink }[] =>
  links.flatMap((link) => [{ link, parent }, ...(link.children ? flatten(link.children, link) : [])])

// Dropdown pages without their own entry in pageDetails: described by their section ("Competitions")
const subPageDetails = (parent: NavLink) => ({ description: parent.label, keywords: [parent.label] })

const index = flatten([...navLinks, ...blogArticleLinks, ...softwareSubpageLinks]).map(({ link, parent }) => {
  const details = pageDetails[link.href] ?? (parent ? subPageDetails(parent) : { description: '', keywords: [] })
  return {
    page: { ...link, ...details },
    nameWords: wordsOf(link.label),
    keywords: details.keywords.map(normalize),
    keywordWords: [...new Set(details.keywords.flatMap(wordsOf))],
  }
})

// Every typed word has to be the start of one of the page's words ("barn chal" → BARN Challenge)
const allWordsMatch = (typed: string[], pageWords: string[]) =>
  typed.every((word) => pageWords.some((pageWord) => pageWord.startsWith(word)))

// URLs of every searchable page (App.tsx checks every route is in here)
export const searchablePaths = index.map((entry) => entry.page.href)

// 1. If the query matches page names, only those pages are shown ("home" → Home, "i" → ICRA BARN 2026, 2025, 2024).
// 2. Otherwise, with 3+ letters, pages whose content keywords match are shown ("jackal" → Technology),
//    best first: a keyword is exactly the query → a keyword starts with it → the rest.
export function searchPages(query: string): SearchPage[] {
  const q = normalize(query)
  const typed = wordsOf(q)
  if (typed.length === 0) return []

  const byName = index.filter((entry) => allWordsMatch(typed, entry.nameWords))
  if (byName.length > 0 || q.length < 3) return byName.map((entry) => entry.page)

  return index
    .filter((entry) => allWordsMatch(typed, entry.keywordWords))
    .map((entry, order) => {
      const rank = entry.keywords.includes(q) ? 0 : entry.keywords.some((k) => k.startsWith(q)) ? 1 : 2
      return { page: entry.page, rank, order }
    })
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .map((match) => match.page)
}
