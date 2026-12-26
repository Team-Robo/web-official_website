import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../../utils/media'
import Reveal from '../Reveal'

// The team's motto, Assemble • Compete • Execute: one very large word per row, its first letter in cyan (A, C, E)
const steps = [
  { word: 'Assemble', text: 'Bring together people, hardware and software.' },
  { word: 'Compete', text: 'Test our systems against international benchmarks.' },
  { word: 'Execute', text: 'Deliver working robots under real constraints.' },
]

// Each row starts dim and lights up when it is scrolled into the upper two thirds of the screen, then stays lit.
// "Reduce motion" visitors see every row lit from the start.
export default function Ace() {
  const listRef = useRef<HTMLOListElement>(null)
  const [reached, setReached] = useState(0)
  const lit = useMediaQuery('(prefers-reduced-motion: reduce)') ? steps.length : reached

  useEffect(() => {
    const rows = [...(listRef.current?.children ?? [])]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also lit when it's already above the screen (a jump to a link further down the page)
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          const row = rows.indexOf(entry.target) + 1
          setReached((previous) => Math.max(previous, row))
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -32% 0px', threshold: 0.5 },
    )
    for (const row of rows) observer.observe(row)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="page-container section-pad">
      <Reveal className="section-head">
        <h2 className="display-heading text-h2">Our Approach</h2>
        <p className="lead">Assemble • Compete • Execute</p>
      </Reveal>

      <ol ref={listRef} className="motto">
        {steps.map(({ word, text }, index) => (
          <li key={word} className={`motto__row ${index < lit ? 'motto__row--lit' : ''}`}>
            <h3 className="motto__word">
              <span className="motto__initial">{word[0]}</span>
              {word.slice(1)}
            </h3>
            <p className="motto__text">{text}</p>
          </li>
        ))}
      </ol>

      <div className="actions mt-[56px] md:mt-[80px]">
        <a href="/join" className="btn btn--primary">
          Join the Team
        </a>
        <a href="/team" className="arrow-link">
          Meet the team <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
