// Home page hero, video version (demo): the robot at work fills the screen, seen through a "mission monitor" overlay —
// a cyan viewfinder frame, a faint grid, and readouts that follow the clip (current task, a T+ clock, progress).
// The previous photo hero is still in Hero.tsx; HomePage.tsx picks which one is shown.
//
// The clip (assets/home/hero-video.mp4) has three scenes; SCENES below marks where each one ends (in seconds).
// Its long, almost still middle stretch is played faster (FAST), and the loop point fades through black (FADE), so
// the raw footage can be used as it is. Visitors who ask for reduced motion, or to save data, get the still poster.

import { useEffect, useRef, useState } from 'react'
import poster from '../../assets/home/hero-video-poster.webp'
import video from '../../assets/home/hero-video.mp4'

const SCENES = [
  { until: 3.4, task: 'Navigate', detail: 'Crossing the lab' },
  { until: 11.5, task: 'Pick & place', detail: 'Apple → table' },
  { until: Infinity, task: 'Hand-over', detail: 'Bag → person' },
]
const FAST = { from: 4.2, to: 10.8, rate: 1.75 }
const FADE = 0.45

const sceneAt = (time: number) => SCENES.findIndex((scene) => time < scene.until)
const clock = (time: number) => {
  const seconds = Math.floor(time)
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}.${Math.floor((time % 1) * 10)}`
}

const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const veilRef = useRef<HTMLDivElement>(null)
  const clockRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const [still] = useState(wantsStill)
  const [scene, setScene] = useState(still ? 1 : 0)

  // Readouts that change every frame are written straight to the page; only the scene change re-renders
  useEffect(() => {
    const element = videoRef.current
    if (!element || still) return
    let frame = 0
    const tick = () => {
      const time = element.currentTime
      const duration = element.duration || 1
      element.playbackRate = time > FAST.from && time < FAST.to ? FAST.rate : 1
      if (veilRef.current) veilRef.current.style.opacity = String(Math.max(0, 1 - time / FADE, 1 - (duration - time) / FADE))
      if (clockRef.current) clockRef.current.textContent = clock(time)
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${time / duration})`
      setScene(sceneAt(time))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [still])

  const current = SCENES[scene]
  return (
    <section className="video-hero">
      <video
        ref={videoRef}
        className="video-hero__video"
        src={still ? undefined : video}
        poster={poster}
        autoPlay={!still}
        muted
        loop
        playsInline
        preload={still ? 'none' : 'auto'}
        aria-hidden="true"
      />
      <div className="video-hero__shade" aria-hidden="true" />
      <div className="video-hero__grid" aria-hidden="true" />
      <div ref={veilRef} className="video-hero__veil" aria-hidden="true" />

      <div className="page-container video-hero__inner">
        {/* Viewfinder frame and readouts: decoration, so screen readers skip them */}
        <div className="video-hero__hud" aria-hidden="true">
          <span className="video-hero__corner video-hero__corner--tl" />
          <span className="video-hero__corner video-hero__corner--tr" />
          <span className="video-hero__corner video-hero__corner--bl" />
          <span className="video-hero__corner video-hero__corner--br" />

          <div className="video-hero__readout video-hero__readout--top">
            <span>
              <span className="video-hero__live">● Rec</span>
              <span className="video-hero__rule" />
              Galaxea R1 · Team Robo@EEE
            </span>
            <span className="video-hero__missions">
              Mission {String(scene + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
              <span className="video-hero__bars">
                {SCENES.map((item, index) => (
                  <span key={item.task} className={index <= scene ? 'is-done' : undefined} />
                ))}
              </span>
            </span>
          </div>

          <div className="video-hero__readout video-hero__readout--bottom">
            <span key={scene} className="video-hero__task">
              Task <span className="text-primary">▸</span> {current.task}
              <span className="video-hero__detail"> · {current.detail}</span>
            </span>
            <span className="video-hero__clock">
              T+ <span ref={clockRef}>{still ? '00:06.2' : '00:00.0'}</span>
              <span className="video-hero__progress">
                <span ref={progressRef} style={still ? { transform: 'scaleX(0.4)' } : undefined} />
              </span>
            </span>
          </div>
        </div>

        <div className="video-hero__content">
          <h1 className="display-heading text-hero uppercase break-words">
            NTU
            <br />
            Robo@EEE
          </h1>
          <p className="mt-[20px] font-display text-tagline font-bold text-primary-dark">Assemble • Compete • Execute (ACE)</p>
          <p className="mt-[24px] max-w-[560px] text-lead leading-relaxed text-ink/85">
            A student-led robotics team at NTU, building robots that navigate, pick up and hand over everyday objects.
          </p>
          <div className="mt-[32px] flex flex-wrap gap-[8px]">
            <a href="/competitions/robocup-home-2027" className="btn btn--primary">
              RoboCup@Home 2027
            </a>
            <a href="/team" className="btn btn--outline">
              Meet the Team →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
