import { useState } from 'react'
import perceive from '../../../assets/home/perceive.json'
import photo from '../../../assets/home/perceive-wrist.webp'

const points = perceive.poly.map((point) => point.join(',')).join(' ')
const labelX = Math.min(...perceive.poly.map(([x]) => x))
const labelY = Math.min(...perceive.poly.map(([, y]) => y)) - 46

// What the wrist camera saw, with the outline the robot itself drew around the apple. Two buttons switch the
// robot's view on and off; the outline draws itself each time the step comes up (`playing`).
export default function PerceptionViz({ playing }: { playing: boolean }) {
  const [view, setView] = useState<'camera' | 'perception'>('perception')
  return (
    <>
      <svg
        className={`perceive ${view === 'camera' ? 'perceive--camera' : ''} ${playing ? 'perceive--draw' : ''}`}
        viewBox="200 0 960 720"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Wrist camera view of a table with an apple, a banana, a cup and bowls; the apple is outlined by the robot’s segmentation mask"
      >
        <image href={photo} width={perceive.w} height={perceive.h} />
        <rect className="perceive__dim" width={perceive.w} height={perceive.h} />
        {/* pathLength: the drawing animation counts the outline as 100 long */}
        <polygon className="perceive__mask" points={points} pathLength={100} />
        <g className="perceive__label">
          <rect x={labelX} y={labelY} rx="3" width="92" height="30" />
          <text x={labelX + 14} y={labelY + 21}>
            apple
          </text>
        </g>
      </svg>
      <div className="stage__ui">
        <div className="segmented" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'camera'} onClick={() => setView('camera')}>
            Camera
          </button>
          <button type="button" aria-pressed={view === 'perception'} onClick={() => setView('perception')}>
            Perception
          </button>
        </div>
      </div>
    </>
  )
}
