// Links used in several places across the site. Change one here and every page that uses it follows.
// Links that only appear once (a member's LinkedIn, a sponsor's website, …) stay next to their content in site.ts.

// The team's own accounts
export const teamEmail = 'teamrobontu@gmail.com'
export const instagramHandle = '@robo_at_eee'
export const instagramUrl = 'https://www.instagram.com/robo_at_eee/'
export const youtubeUrl = 'https://www.youtube.com/@teamroboeee'
export const linkedinCompanyUrl = 'https://www.linkedin.com/company/robo-at-eee/'
export const linkedinUrl = `${linkedinCompanyUrl}posts/?feedView=all`
export const githubOrgUrl = 'https://github.com/Team-Robo'

// A repository of the team's GitHub organisation: githubRepo('mlda-barn-2025') → https://github.com/Team-Robo/mlda-barn-2025
export const githubRepo = (name: string) => `${githubOrgUrl}/${name}`

// The software release portal: documentation and setup for all the team's public software
export const softwarePortalUrl = 'https://team-robo.github.io/web-software_release/'
// Its full list of repositories, grouped by area
export const softwareRepositoriesUrl = `${softwarePortalUrl}projects/`

export const robocupHomePaperUrl = '/papers/teamrobontu_robocup_home2027.pdf'

// A new email to the team, with the subject filled in
export const mailTeam = (subject: string) => `mailto:${teamEmail}?subject=${encodeURIComponent(subject)}`

// IEEE ICRA BARN Challenge, the organisers' pages (George Mason University) for a given year
const BARN_SITE = 'https://people.cs.gmu.edu/~xiao'
const shortYear = (year: number) => String(year).slice(2)
export const barnChallengeUrl = (year: number) => `${BARN_SITE}/Research/BARN_Challenge/BARN_Challenge${shortYear(year)}.html`
export const barnResultsUrl = (year: number) => `${barnChallengeUrl(year)}#leaderboard`
export const barnPaperUrl = (year: number) => `${BARN_SITE}/papers/barn${shortYear(year)}_report.pdf`

// Any YouTube link (Share link youtu.be/…, watch?v=…, /shorts/…, /embed/…) → the embed link an <iframe> needs.
// YouTube refuses to play inside a page from any other kind of link, in every browser.
export const youtubeId = (link: string) => link.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1]
export const youtubeEmbedUrl = (link: string) => {
  const id = youtubeId(link)
  return id ? `https://www.youtube.com/embed/${id}` : link
}
