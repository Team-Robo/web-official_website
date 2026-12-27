import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { academicYears, departmentsForYear } from '../../data/site'
import type { TeamMember, TeamMembers } from '../../data/teamMembers'
import MemberCard from './MemberCard'

// The year and department in the address (/team?year=AY25/26&dept=advisors), so a tab can be linked to
// (empty in the built HTML, which is the same for every address)
const noChanges = () => () => {}
const useAddress = () => new URLSearchParams(useSyncExternalStore(noChanges, () => window.location.search, () => ''))

type PeopleProps = { team: TeamMembers; people: TeamMember[]; yearHasMembers: boolean; year: string; shown: boolean }

// The people of one department, or what to show while they load
function People({ team, people, yearHasMembers, year, shown }: PeopleProps) {
  if (team.status === 'loading')
    return (
      <div aria-busy="true">
        <p className="sr-only">Loading members…</p>
        {/* Empty tiles in the same grid, so nothing jumps when the members arrive */}
        <ul className="member-grid" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <li key={index}>
              <div className="member-card__photo member-card__photo--loading" />
            </li>
          ))}
        </ul>
      </div>
    )

  if (team.status === 'error')
    return (
      <div role="alert" className="mt-[40px]">
        <p>The member list couldn't be loaded.</p>
        <button type="button" className="btn btn--outline mt-[20px] cursor-pointer" onClick={team.retry}>
          Try again
        </button>
      </div>
    )

  if (people.length === 0)
    return (
      <p className="mt-[40px] text-muted">
        {yearHasMembers ? 'No members listed for this department yet.' : `The ${year} members haven't been added yet.`}
      </p>
    )

  return (
    <ul className="member-grid">
      {people.map((person, index) => (
        <MemberCard key={person._id} person={person} first={shown && index < 4} />
      ))}
    </ul>
  )
}

export default function Members({ team }: { team: TeamMembers }) {
  const members = team.status === 'ready' ? team.members : []
  // The listed academic years plus any others found in the data, newest first ('AY26/27 II' before 'AY26/27 I' before 'AY25/26')
  const years = [...new Set([...academicYears.map((y) => y.name), ...members.map((member) => member.year)])].sort().reverse()

  const address = useAddress()
  const [pickedYear, setPickedYear] = useState<string>()
  const [pickedDepartment, setPickedDepartment] = useState<string>()
  const selectedYear = pickedYear ?? address.get('year')
  const departmentId = pickedDepartment ?? address.get('dept')
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // The newest year until another one is picked
  const year = selectedYear && years.includes(selectedYear) ? selectedYear : years[0]
  // That year's tabs; the picked tab stays open when switching years if the other year has it, else the first tab
  const departments = departmentsForYear(year)
  const department = departments.find((d) => d.id === departmentId) ?? departments[0]

  // Where the tabs scroll sideways, keep the open one in view (only the row moves, never the page)
  useEffect(() => {
    const list = tabListRef.current
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 })
  }, [year, department.id])

  const select = (nextYear: string, nextDepartment: string) => {
    setPickedYear(nextYear)
    setPickedDepartment(nextDepartment)
    const shown = departmentsForYear(nextYear)
    const params = new URLSearchParams({ year: nextYear, dept: (shown.find((d) => d.id === nextDepartment) ?? shown[0]).id })
    window.history.replaceState(null, '', `${window.location.pathname}?${params}`)
  }

  // ←/→ (and Home/End) move between department tabs, as expected for a tab list
  const onTabKeyDown = (event: KeyboardEvent, index: number) => {
    const last = departments.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(year, departments[next].id)
    tabRefs.current[next]?.focus({ preventScroll: true })
  }

  return (
    <section className="page-container team-section" aria-label="Members">
      <nav aria-label="Academic year">
        <ul className="year-list">
          {years.map((y) => (
            <li key={y}>
              <button type="button" className="year-list__item" aria-pressed={y === year} onClick={() => select(y, department.id)}>
                {y}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={tabListRef} role="tablist" aria-label="Departments" className="department-tabs">
        {departments.map((d, index) => (
          <button
            key={d.id}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            id={`department-tab-${d.id}`}
            aria-selected={d.id === department.id}
            aria-controls={`department-panel-${d.id}`}
            tabIndex={d.id === department.id ? 0 : -1}
            className="department-tabs__tab"
            onClick={() => select(year, d.id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {d.name}
          </button>
        ))}
      </div>

      {/* Every department is in the page, so search engines can read all the names; only the picked one is shown. Its
          fade-in replays each time it appears, and `key` replays it when the year changes */}
      {departments.map((d) => (
        <div key={`${year}-${d.id}`} id={`department-panel-${d.id}`} role="tabpanel" aria-labelledby={`department-tab-${d.id}`} hidden={d.id !== department.id} className="department-panel">
          <h2 className="display-heading text-h2">{d.name}</h2>
          <p className="lead mt-[12px]">{d.description}</p>
          <People team={team} people={members.filter((member) => member.year === year && member.department === d.id)} yearHasMembers={members.some((member) => member.year === year)} year={year} shown={d.id === department.id} />
        </div>
      ))}
    </section>
  )
}
