import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { builtOn, skills, skillsIntro } from '../../data/home'
import { useMediaQuery, wantsStill } from '../../utils/media'
import Reveal from '../Reveal'
import CanvasViz from './viz/CanvasViz'
import { createGrasp } from './viz/grasp'
import HandoverVideo from './viz/HandoverVideo'
import { createNavigation } from './viz/navigation'
import PerceptionViz from './viz/PerceptionViz'

// "One Robot, Four Skills": each skill with a picture made from the robot's own recordings.
// On wide screens the pictures share one spot that stays put while the text scrolls past, and the text in the middle
// of the screen decides which one shows. On smaller screens each picture follows its text.
export default function SkillsStory() {
  const wide = useMediaQuery('(min-width: 1024px)')
  const [still] = useState(wantsStill)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState<boolean[]>([])
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const figureRefs = useRef<(HTMLElement | null)[]>([])
  const readoutRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    // Wide: the step crossing the middle of the screen
    const steps = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(stepRefs.current.indexOf(entry.target as HTMLElement))
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    // Both: only pictures on screen play
    const figures = new IntersectionObserver(
      (entries) =>
        setVisible((previous) => {
          const next = [...previous]
          for (const entry of entries) next[figureRefs.current.indexOf(entry.target as HTMLElement)] = entry.isIntersecting
          return next
        }),
      { threshold: 0.35 },
    )
    for (const step of stepRefs.current) if (step) steps.observe(step)
    for (const figure of figureRefs.current) if (figure) figures.observe(figure)
    return () => {
      steps.disconnect()
      figures.disconnect()
    }
  }, [])

  const [showReadout] = useState(() => (text: string) => {
    if (readoutRef.current) readoutRef.current.textContent = text
  })
  const isPlaying = (index: number) => !still && Boolean(visible[index]) && (!wide || active === index)

  const pictures = [
    <PerceptionViz playing={isPlaying(0)} />,
    <>
      <CanvasViz
        create={createNavigation}
        playing={isPlaying(1)}
        still={still}
        onReadout={showReadout}
        label="Map of the lab with the path the robot drove: first to a guest, then to the sofa, then to the table"
      />
      <div className="stage__ui stage__ui--top">
        <span ref={readoutRef} className="stage__chip" />
      </div>
    </>,
    <>
      <CanvasViz
        create={createGrasp}
        playing={isPlaying(2)}
        still={still}
        className="stage__orbit"
        label="3D point cloud of the apple with its estimated bounding box and twelve candidate grasps; one feasible grasp is highlighted"
      />
      <div className="stage__ui">
        <span className="stage__chip">
          <span className="stage__key" aria-hidden="true" />1 of 12 grasps feasible · drag to rotate
        </span>
      </div>
    </>,
    <HandoverVideo playing={isPlaying(3)} />,
  ]

  return (
    <section className="home-section">
      <div className="page-container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--accent">{skillsIntro.eyebrow}</p>
          <h2 className="display-heading text-h2">{skillsIntro.title}</h2>
          <p className="lead">{skillsIntro.lead}</p>
        </Reveal>

        <div className="story">
          {skills.map((skill, index) => (
            <div key={skill.name} className="contents">
              <article
                ref={(element) => {
                  stepRefs.current[index] = element
                }}
                className={`story__step ${active === index ? 'story__step--active' : ''}`}
                style={{ '--row': index + 1 } as CSSProperties}
              >
                <p className="eyebrow eyebrow--accent">
                  0{index + 1} · {skill.name}
                </p>
                <h3 className="display-heading text-h3">{skill.title}</h3>
                <p>{skill.text}</p>
                <p className="data-line">{skill.data}</p>
              </article>
              <figure
                ref={(element) => {
                  figureRefs.current[index] = element
                }}
                className={`story__figure ${active === index ? 'story__figure--active' : ''}`}
              >
                <div className="stage">{pictures[index]}</div>
                <figcaption className="caption">{skill.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>

        <Reveal className="built-on">
          <h3 className="eyebrow">Built on</h3>
          <p className="built-on__list">{builtOn.join(' · ')}</p>
          <a href="/technology" className="arrow-link">
            How it fits together <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
