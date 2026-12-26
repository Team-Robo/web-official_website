import { useEffect, useRef } from 'react'
import type { CreateViz, Viz } from './stage'

type CanvasVizProps = {
  create: CreateViz
  playing: boolean
  still: boolean
  /** What the picture shows, for screen readers */
  label: string
  className?: string
  onReadout?: (text: string) => void
}

// A canvas picture that loads its data only once it's nearly on screen, and animates only while `playing`
export default function CanvasViz({ create, playing, still, label, className, onReadout }: CanvasVizProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const vizRef = useRef<Viz>(null)
  const playingRef = useRef(playing)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let gone = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        create(canvas, { still, onReadout }).then(
          (viz) => {
            if (gone) return viz.destroy()
            vizRef.current = viz
            if (playingRef.current) viz.start()
          },
          () => {}, // The text beside the picture still says everything if its data can't be loaded
        )
      },
      { rootMargin: '600px' },
    )
    observer.observe(canvas)
    return () => {
      gone = true
      observer.disconnect()
      vizRef.current?.destroy()
      vizRef.current = null
    }
  }, [create, still, onReadout])

  useEffect(() => {
    playingRef.current = playing
    if (playing) vizRef.current?.start()
    else vizRef.current?.stop()
  }, [playing])

  return <canvas ref={canvasRef} role="img" aria-label={label} className={className} />
}
