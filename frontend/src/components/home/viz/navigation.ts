import mapImage from '../../../assets/home/nav-map.png'
import dataUrl from '../../../assets/home/nav.json?url'
import { fitCanvas, themeColors, type CreateViz } from './stage'

// The robot's recorded drive through the lab, on its own map: occupancy map, furniture, Nav2 plans, laser scans and
// the path driven. Everything in nav.json is in metres on the map, and seconds since the recording started.

type Point = [x: number, y: number]
type NavData = {
  window: { xmin: number; xmax: number; ymin: number; ymax: number }
  map: { x0: number; y1: number; res: number; w: number; h: number }
  boxes: Point[][]
  labels: [text: string, x: number, y: number][]
  traj: [t: number, x: number, y: number, yaw: number][]
  plans: [t: number, points: Point[]][]
  scans: [t: number, points: Point[]][]
  t0: number
  t1: number
}

const RATE = 8 // playback speed, shown in the readout
const HOLD = 2.2 // seconds the finished path stays up before it starts over
const PHASES: [from: number, text: string][] = [
  [0, 'Waiting for a raised hand'],
  [17.2, 'Going to the guest'],
  [25.4, 'Taking the request'],
  [37.8, 'Guiding the guest to the sofa'],
  [55.2, 'Taking the next request'],
  [66.3, 'Guiding the guest to the table'],
  [87, 'Task done'],
]
const GOALS = [
  { from: 21.8, to: 25.4, name: 'Guest' },
  { from: 37.8, to: 55.2, name: 'Sofa' },
  { from: 66.3, to: 87, name: 'Table' },
]

export const createNavigation: CreateViz = async (canvas, { still, onReadout }) => {
  const image = new Image()
  image.src = mapImage
  const [data] = await Promise.all([fetch(dataUrl).then((response) => response.json() as Promise<NavData>), image.decode()])
  const colors = themeColors()
  let time = still ? data.t1 : data.t0

  const draw = () => {
    const { context: ctx, size } = surface
    const { window: view, map } = data
    const scale = Math.min(size.width / (view.xmax - view.xmin), size.height / (view.ymax - view.ymin))
    const left = (size.width - scale * (view.xmax - view.xmin)) / 2
    const top = (size.height - scale * (view.ymax - view.ymin)) / 2
    const X = (x: number) => left + (x - view.xmin) * scale
    const Y = (y: number) => top + (view.ymax - y) * scale
    const trace = (points: Point[]) => {
      ctx.beginPath()
      points.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))))
    }

    ctx.clearRect(0, 0, size.width, size.height)
    ctx.globalAlpha = 0.42
    ctx.drawImage(image, X(map.x0), Y(map.y1), map.w * map.res * scale, map.h * map.res * scale)
    ctx.globalAlpha = 1

    // Furniture and its names
    ctx.lineWidth = 1
    ctx.strokeStyle = colors.lineStrong
    ctx.fillStyle = 'rgb(245 245 245 / 0.04)'
    for (const box of data.boxes) {
      trace(box)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    ctx.font = `500 ${Math.max(9, Math.min(11, size.width / 64))}px "Geist Mono", monospace`
    ctx.fillStyle = colors.muted
    ctx.textAlign = 'center'
    const named = new Set<string>()
    for (const [text, x, y] of data.labels) {
      const key = `${text}${Math.round(x)}${Math.round(y)}`
      if (named.has(key)) continue
      named.add(key)
      ctx.fillText(text.toUpperCase(), X(x), Y(y) + 3)
    }

    // What the laser saw at this moment
    const scan = data.scans.findLast(([t]) => t <= time) ?? data.scans[0]
    ctx.fillStyle = 'rgb(245 245 245 / 0.75)'
    for (const [x, y] of scan[1]) ctx.fillRect(X(x) - 1, Y(y) - 1, 2, 2)

    // The route planned at this moment, and where it leads
    const goal = GOALS.find(({ from, to }) => time >= from && time < to)
    const plan = goal && data.plans.findLast(([t]) => t <= time && t >= goal.from - 0.5)
    if (goal && plan) {
      const [goalX, goalY] = plan[1][plan[1].length - 1]
      ctx.strokeStyle = colors.ink
      ctx.lineWidth = 1.5
      ctx.setLineDash([4, 4])
      trace(plan[1])
      ctx.stroke()
      ctx.setLineDash([])
      ctx.beginPath()
      ctx.arc(X(goalX), Y(goalY), 7, 0, 2 * Math.PI)
      ctx.stroke()
      ctx.fillStyle = colors.ink
      ctx.textAlign = 'left'
      ctx.fillText(goal.name.toUpperCase(), X(goalX) + 12, Y(goalY) - 8)
    }

    // The path driven so far, and the robot
    const driven = data.traj.filter(([t]) => t <= time)
    ctx.strokeStyle = colors.cyan
    if (driven.length > 1) {
      ctx.lineWidth = 2.5
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      trace(driven.map(([, x, y]): Point => [x, y]))
      ctx.stroke()
    }
    const [, x, y, yaw] = driven.at(-1) ?? data.traj[0]
    const radius = Math.max(6, 0.33 * scale)
    ctx.fillStyle = 'rgb(0 245 255 / 0.18)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(X(x), Y(y), radius, 0, 2 * Math.PI)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(X(x), Y(y))
    ctx.lineTo(X(x) + Math.cos(yaw) * radius * 1.6, Y(y) - Math.sin(yaw) * radius * 1.6)
    ctx.stroke()

    const phase = PHASES.findLast(([from]) => time >= from) ?? PHASES[0]
    onReadout?.(`${time.toFixed(0).padStart(2, '0')} s · ${phase[1]}${still ? '' : ` · ${RATE}× playback`}`)
  }

  const surface = fitCanvas(canvas, draw)
  draw()

  let frame = 0
  let last = 0
  let held = 0
  const tick = (now: number) => {
    const elapsed = Math.min(0.05, (now - last) / 1000)
    last = now
    if (time < data.t1) time = Math.min(data.t1, time + elapsed * RATE)
    else if ((held += elapsed) > HOLD) {
      time = data.t0
      held = 0
    }
    draw()
    frame = requestAnimationFrame(tick)
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }
  return {
    start: () => {
      if (still || frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    },
    stop,
    destroy: () => {
      stop()
      surface.release()
    },
  }
}
