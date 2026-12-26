// Home page hero: the headline, then a film of the robot at work that grows to the full width of the screen as you
// scroll. A bar under the film says what each shot shows and how much it is sped up, with a pause button.
// "Reduce motion" and data-saving visitors get the still picture at full width, and the film only if they press play.

import { useEffect, useRef, useState } from 'react'
import film from '../../assets/home/film.mp4'
import filmMobile from '../../assets/home/film-mobile.mp4'
import poster from '../../assets/home/film-poster.webp'
import posterMobile from '../../assets/home/film-poster-mobile.webp'
import { filmShots, hero } from '../../data/home'
import { useMediaQuery, useWantsStill } from '../../utils/media'

// How large the film starts out on wide screens; on smaller ones it starts as wide as the text column
const START_SCALE = 0.78
const START_RADIUS = 14

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const shotAt = (time: number) => Math.max(0, filmShots.findIndex((shot) => time < shot.until))

export default function FilmHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const filmRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([])
  const pausedByVisitor = useRef(false)
  const still = useWantsStill()
  const [asked, setAsked] = useState(false) // pressed play
  const wanted = asked || !still // whether the film should be loaded at all
  const [playing, setPlaying] = useState(false)
  const [shot, setShot] = useState(0)
  const phone = useMediaQuery('(max-width: 639px)')

  // Scroll: from its starting size to full size, reached as the film's top edge meets the header. Every distance is
  // measured the same way (getBoundingClientRect), so the page zoom on very wide screens cancels out.
  useEffect(() => {
    const [section, track, box, bar] = [sectionRef.current, trackRef.current, filmRef.current, barRef.current]
    if (!section || !track || !box || !bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
      const sectionTop = section.getBoundingClientRect().top
      const distance = track.getBoundingClientRect().top - sectionTop
      const progress = clamp((header - sectionTop) / Math.max(1, distance))
      const eased = 1 - (1 - progress) ** 2
      const width = track.offsetWidth
      const start = window.matchMedia('(min-width: 1024px)').matches
        ? START_SCALE
        : (width - 2 * parseFloat(getComputedStyle(bar).paddingLeft)) / width
      const scale = start + (1 - start) * eased
      box.style.transform = `scale(${scale})`
      box.style.borderRadius = `${(START_RADIUS * (1 - eased)) / scale}px`
      bar.style.transform = `translateY(${-(1 - scale) * box.offsetHeight}px)` // stays attached to the film
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    const resize = new ResizeObserver(schedule) // window size, or the text above settling once its font loads
    resize.observe(section)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      resize.disconnect()
    }
  }, [])

  // Plays only while on screen, and never against the pause button
  useEffect(() => {
    const video = videoRef.current
    if (!video || !wanted) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!pausedByVisitor.current) video.play().catch(() => {}) // some browsers refuse (low power mode)
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [wanted, phone])

  // Caption and progress bars follow the film; only a new shot re-renders
  useEffect(() => {
    const video = videoRef.current
    if (!video || !playing) return
    let frame = 0
    const tick = () => {
      const time = video.currentTime
      const current = shotAt(time)
      setShot(current)
      filmShots.forEach(({ until }, index) => {
        const from = index ? filmShots[index - 1].until : 0
        const bar = progressRefs.current[index]
        if (bar) bar.style.transform = `scaleX(${clamp((time - from) / (until - from))})`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const toggle = () => {
    pausedByVisitor.current = playing
    if (!wanted) return setAsked(true) // loads the film, which then starts by itself
    if (playing) videoRef.current?.pause()
    else videoRef.current?.play().catch(() => {})
  }

  return (
    <section ref={sectionRef} className="film-hero">
      <div className="page-container film-hero__text">
        <p className="eyebrow eyebrow--accent">{hero.eyebrow}</p>
        <h1 className="display-heading film-hero__title">{hero.title}</h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions mt-[8px] justify-center">
          <a href="/technology" className="btn btn--primary">
            Explore Our Technology
          </a>
          <a href="/team" className="arrow-link">
            Meet the Team <span aria-hidden="true">→</span>
          </a>
        </div>
        <a href="/competitions/robocup-home-2027" className="film-hero__next">
          Next test: RoboCup@Home 2027 <span aria-hidden="true">→</span>
        </a>
      </div>

      <div ref={trackRef} className="film-hero__track">
        <div ref={filmRef} className="film-hero__film">
          {/* The still sits behind the film until it plays. As a <picture>, the browser picks the right size straight from
              the HTML, before any of the page's code has loaded */}
          <picture>
            <source media="(max-width: 639px)" srcSet={posterMobile} />
            <img src={poster} alt="" fetchPriority="high" />
          </picture>
          <video
            ref={videoRef}
            src={wanted ? (phone ? filmMobile : film) : undefined}
            muted
            loop
            playsInline
            preload={wanted ? 'auto' : 'none'}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Our Galaxea R1 robot driving through the lab, picking up an apple, handing it to a person and taking a bag from a guest"
          />
        </div>
        <div ref={barRef} className="page-container film-hero__bar">
          <p className="film-hero__caption">
            {filmShots[shot].caption} <span className="film-hero__speed">{filmShots[shot].speed} speed</span>
          </p>
          <div className="flex shrink-0 items-center gap-[16px]">
            <div className="film-hero__progress" aria-hidden="true">
              {filmShots.map(({ caption }, index) => (
                <span key={caption}>
                  <span
                    ref={(element) => {
                      progressRefs.current[index] = element
                    }}
                  />
                </span>
              ))}
            </div>
            <button type="button" className="film-hero__button" aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d={playing ? 'M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z' : 'M3 1.2v11.6L12.6 7z'} />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
