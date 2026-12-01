// The 360° view for browsers without WebGL: pictures of the 3D model from all around, all in one image
// (robotVisuals.ts, rendered by tools/render-posters.mjs). Dragging sideways, or ←/→ when focused, steps through
// them, so the robot turns as it would in the 3D view (no zoom). Sits exactly where the poster is.

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { SPIN } from '../../data/robotVisuals'

type RobotSpinProps = {
  src: string
  alt: string
  onReady: () => void
}

const rows = Math.ceil(SPIN.frames / SPIN.columns)
const wrap = (frame: number) => ((frame % SPIN.frames) + SPIN.frames) % SPIN.frames

export default function RobotSpin({ src, alt, onReady }: RobotSpinProps) {
  // Width / height of one frame, known once the image has loaded (nothing shows until then)
  const [aspect, setAspect] = useState<number>()
  const [frame, setFrame] = useState(0)
  const drag = useRef<{ x: number; frame: number }>(undefined)

  const ready = useRef(onReady)
  useEffect(() => {
    ready.current = onReady
  })

  useEffect(() => {
    let cancelled = false
    const image = new Image()
    image.src = src
    image
      .decode()
      .then(() => {
        if (cancelled) return
        setAspect(image.naturalWidth / SPIN.columns / (image.naturalHeight / rows))
        ready.current()
      })
      .catch(() => {}) // the poster stays
    return () => {
      cancelled = true
    }
  }, [src])

  if (!aspect) return null

  // Like the 3D view: dragging the box's height turns the robot once around
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, frame }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const turns = (event.clientX - drag.current.x) / event.currentTarget.clientHeight
    setFrame(wrap(drag.current.frame + Math.round(turns * SPIN.frames)))
  }
  const onPointerUp = () => {
    drag.current = undefined
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (step === undefined) return
    event.preventDefault()
    setFrame((current) => wrap(current + step))
  }

  const column = frame % SPIN.columns
  const row = Math.floor(frame / SPIN.columns)
  return (
    <div
      className="robot-viewer__spin"
      role="img"
      aria-label={`${alt}, drag or use the arrow keys to turn it`}
      tabIndex={0}
      style={{
        aspectRatio: aspect,
        backgroundImage: `url(${src})`,
        backgroundSize: `${SPIN.columns * 100}% ${rows * 100}%`,
        backgroundPosition: `${(column / (SPIN.columns - 1)) * 100}% ${(row / Math.max(rows - 1, 1)) * 100}%`,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    />
  )
}
