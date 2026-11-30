import { useRef, useState, type KeyboardEvent } from 'react'
import type { Platform } from '../../data/site'
import RobotShowcase from '../robot/RobotShowcase'

type RobotTabsProps = { robots: Platform[] }

// "Meet Our Robot" on an event page: a row of buttons, one per robot, and the chosen robot underneath (3D model and
// a short description; the highlights and spec chips stay on the Technology page). Arrow keys move between the
// buttons, like the department tabs on the Team page.
export default function RobotTabs({ robots }: RobotTabsProps) {
  const [selected, setSelected] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const robot = robots[selected]

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + robots.length) % robots.length
    setSelected(next)
    tabRefs.current[next]?.focus()
  }

  if (!robot) return null
  return (
    <>
      {robots.length > 1 && (
        <div className="mt-[32px] flex justify-center md:mt-[40px]">
          <div role="tablist" aria-label="Robots" className="robot-tabs">
            {robots.map((item, index) => (
              <button
                key={item.name}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`robot-tab-${index}`}
                aria-selected={index === selected}
                aria-controls="robot-panel"
                tabIndex={index === selected ? 0 : -1}
                className="robot-tabs__tab"
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Keyed by robot, so switching shows the new robot's own 3D viewer. Wrapped so the row is a first child:
          on the Technology page every second robot row is painted as a band */}
      <div id="robot-panel" role="tabpanel" aria-labelledby={`robot-tab-${selected}`}>
        <RobotShowcase key={robot.name} platform={robot} flipped headingLevel={3} compact />
      </div>
    </>
  )
}
