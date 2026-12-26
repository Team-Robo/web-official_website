import { benchmarks, robocupDebut } from '../data/site'
import Reveal from './Reveal'

// The competition record as large figures between thin lines (data: barnHistory in site.ts), each linking to its
// competition's page. Used by the Home page's Achievements (with RoboCup@Home first) and the Competitions
// page's BARN track, so both always read the same.
export default function AchievementCards({ className = '', withRobocup = false }: { className?: string; withRobocup?: boolean }) {
  const items = withRobocup ? [robocupDebut, ...benchmarks] : benchmarks
  return (
    <Reveal className={`record ${withRobocup ? 'record--four' : ''} ${className}`}>
      {items.map((item) => (
        <a key={item.event} href={item.href} className="record__item">
          <h3 className="eyebrow">{item.event}</h3>
          <p className="record__figure">{item.result}</p>
          <p className="text-sm text-body">{item.place}</p>
          {item.team && <p className="text-xs text-muted">{item.team}</p>}
        </a>
      ))}
    </Reveal>
  )
}
