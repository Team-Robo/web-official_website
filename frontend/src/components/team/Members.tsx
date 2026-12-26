import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { academicYears, departmentsForYear } from '../../data/site'
import type { TeamMembers } from '../../data/teamMembers'
import MemberCard from './MemberCard'

// The year and department in the address (/team?year=AY25/26&dept=advisors), so a tab can be linked to
const fromAddress = (name: string) => new URLSearchParams(window.location.search).get(name) ?? undefined

export default function Members({ team }: { team: TeamMembers }) {
  const members = team.status === 'ready' ? team.members : []
  // The listed academic years plus any others found in the data, newest first ('AY26/27 Sem 1' before 'AY25/26')
  const years = [...new Set([...academicYears.map((y) => y.name), ...members.map((member) => member.year)])].sort().reverse()

  const [selectedYear, setSelectedYear] = useState(() => fromAddress('year'))
  const [departmentId, setDepartmentId] = useState(() => fromAddress('dept'))
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // The newest year until another one is picked
  const year = selectedYear && years.includes(selectedYear) ? selectedYear : years[0]
  // That year's tabs; the picked tab stays open when switching years if the other year has it, else the first tab
  const departments = departmentsForYear(year)
  const department = departments.find((d) => d.id === departmentId) ?? departments[0]
  const people = members.filter((member) => member.year === year && member.department === department.id)

  // Where the tabs scroll sideways, keep the open one in view (only the row moves, never the page)
  useEffect(() => {
    const list = tabListRef.current
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 })
  }, [year, department.id])

  const select = (nextYear: string, nextDepartment: string) => {
    setSelectedYear(nextYear)
    setDepartmentId(nextDepartment)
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
            aria-controls="department-panel"
            tabIndex={d.id === department.id ? 0 : -1}
            className="department-tabs__tab"
            onClick={() => select(year, d.id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {d.name}
          </button>
        ))}
      </div>

      {/* `key` replays the fade-in whenever the year or department changes */}
      <div key={`${year}-${department.id}`} id="department-panel" role="tabpanel" aria-labelledby={`department-tab-${department.id}`} className="department-panel">
        <h2 className="display-heading text-h2">{department.name}</h2>
        <p className="lead mt-[12px]">{department.description}</p>

        {team.status === 'loading' && (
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
        )}

        {team.status === 'error' && (
          <div role="alert" className="mt-[40px]">
            <p>The member list couldn't be loaded.</p>
            <button type="button" className="btn btn--outline mt-[20px] cursor-pointer" onClick={team.retry}>
              Try again
            </button>
          </div>
        )}

        {team.status === 'ready' &&
          (people.length > 0 ? (
            <ul className="member-grid">
              {people.map((person) => (
                <MemberCard key={person._id} person={person} />
              ))}
            </ul>
          ) : (
            <p className="mt-[40px] text-muted">
              {members.some((member) => member.year === year)
                ? 'No members listed for this department yet.'
                : `The ${year} members haven't been added yet.`}
            </p>
          ))}
      </div>
    </section>
  )
}
