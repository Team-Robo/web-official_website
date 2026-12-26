import { useEffect, useState } from 'react'
import { getJson } from '../utils/api'

// One document per person per department per academic year, from the backend (GET /api/team-members).
// Department heads have one in 'leads' and one in their own department. The year list on the Team page is
// built from `year`.
export type TeamMember = {
  _id: string
  year: string // academic year, optionally with the semester, e.g. 'AY26/27 Sem 1'
  department: string // `id` from teamDepartments in site.ts (advisors included)
  name: string
  role: string
  photo?: string // Cloudinary image URL — initials if empty
  // Profile links; each icon only shows when its link is set
  github?: string
  linkedin?: string
  website?: string
  researchGroup?: string // an advisor's research group website
}

export type TeamMembersState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; members: TeamMember[] }

// Every member (all years, advisors included), in the order the cards appear. Fetched once per page load and shared.
// The API lets browsers reuse the response for a minute, so a fetch made on another page (see prefetchTeamMembers)
// is answered from the browser cache when the Team page opens.
let request: Promise<TeamMember[]> | undefined
let loaded: TeamMember[] | undefined
// The list saved in the Team page's HTML by the build: shown straight away, then replaced by the API's current one
let seed: TeamMember[] | undefined
export const seedTeamMembers = (members: TeamMember[]) => {
  seed = members.length > 0 ? members : undefined
}

function fetchTeamMembers(): Promise<TeamMember[]> {
  if (!request) {
    request = getJson<TeamMember[]>('/team-members').then((members) => (loaded = members))
    // A failed request isn't kept, so the next try fetches again
    request.catch(() => (request = undefined))
  }
  return request
}

export type TeamMembers = TeamMembersState & { retry: () => void }

export function useTeamMembers(): TeamMembers {
  const [state, setState] = useState<TeamMembersState>(() => {
    const members = loaded ?? seed
    return members ? { status: 'ready', members } : { status: 'loading' }
  })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (loaded) return
    let active = true
    fetchTeamMembers().then(
      (members) => active && setState({ status: 'ready', members }),
      () => active && !seed && setState({ status: 'error' }),
    )
    return () => {
      active = false
    }
  }, [attempt])

  const retry = () => {
    setState({ status: 'loading' })
    setAttempt((count) => count + 1)
  }

  return { ...state, retry }
}

// Starts loading the roster before the Team page opens, so its photos can start loading straight away:
//   - as soon as someone points at, focuses or touches a link to /team (header, footer, search results)
//   - otherwise once the current page has finished loading and the browser is idle
// Call once when the app starts.
export function prefetchTeamMembers() {
  if (window.location.pathname === '/team') return
  const prefetch = () => void fetchTeamMembers().catch(() => {})
  const onIntent = (event: Event) => {
    if (event.target instanceof Element && event.target.closest('a[href="/team"]')) prefetch()
  }
  for (const type of ['pointerover', 'focusin', 'touchstart']) document.addEventListener(type, onIntent, { passive: true })

  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(prefetch, { timeout: 3000 }) : setTimeout(prefetch, 1500))
  if (document.readyState === 'complete') whenIdle()
  else window.addEventListener('load', whenIdle, { once: true })
}
