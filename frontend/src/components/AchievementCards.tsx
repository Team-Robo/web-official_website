import { benchmarks } from '../data/site'

// The IEEE ICRA BARN Challenge results as cards (data: barnHistory in site.ts): medal and result, the event linking to
// that year's page under Competitions, and the team. Used by the Home page's Achievements and the
// Competitions page's BARN track, so both always look and read the same.
export default function AchievementCards({ className = '' }: { className?: string }) {
  return (
    <div className={`grid md:grid-cols-3 ${className}`}>
      {benchmarks.map((item, index) => (
        <article key={item.event} className="benchmark" data-aos="fade-up" data-aos-delay={index * 150}>
          <p className="eyebrow eyebrow--accent normal-case">
            <span aria-hidden="true">{item.medal}</span> {item.result}
          </p>
          <h3 className="display-heading mt-[8px] text-h3 uppercase">
            <a href={item.href} className="benchmark__link">
              {item.event}
              <span aria-hidden="true" className="benchmark__arrow">
                →
              </span>
            </a>
          </h3>
          <p className="mt-[8px] text-xs text-ink">{item.team}</p>
        </article>
      ))}
    </div>
  )
}
