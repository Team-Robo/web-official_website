import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { seedTeamMembers } from './data/teamMembers'

// Old addresses of renamed pages. vercel.json redirects them too; this covers the dev server
const renamedPaths: Record<string, string> = {
  '/news': '/blog',
  // The BARN Challenge isn't held in 2027
  '/competitions/icra-barn-2027': '/competitions',
}

const { pathname, search, hash } = window.location
// Ignore a trailing slash so /team/ matches /team
const requestedPath = pathname.replace(/(.)\/+$/, '$1')

if (requestedPath === '/' && hash === '#about') {
  // About Us used to be a part of the Home page (/#about)
  window.location.replace('/about')
} else {
  const path = renamedPaths[requestedPath] ?? requestedPath
  if (path !== pathname) window.history.replaceState(null, '', path + search + hash)

  // The Team page's members, saved in its HTML by the build
  const members = document.getElementById('team-members')?.textContent
  if (members) seedTeamMembers(JSON.parse(members))

  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App path={path} />
    </StrictMode>
  )
  // The built pages already contain their HTML, so React only attaches to it. The dev server starts empty
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
