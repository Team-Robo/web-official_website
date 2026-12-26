import dataUrl from '../../../assets/home/grasp.json?url'
import { fitCanvas, themeColors, type CreateViz } from './stage'

// The apple as the robot's wrist camera measured it (a point cloud), the box F2G-Pose estimated around it, and the 12
// grasps MoveIt Task Constructor checked: they appear one by one, then the feasible one lights up. Drag to turn it.
// Everything in grasp.json is in metres, in the robot's own frame.

type Vec = [number, number, number]
type Grasp = { p: Vec; a: Vec; c: Vec; win?: boolean | number } // position, approach direction, closing direction
type GraspData = { c: Vec; pts: Vec[]; box: { c: Vec; R: Vec[]; s: Vec }; cands: Grasp[] }

const CAMERA_DISTANCE = 0.5
const VIEW_RADIUS = 0.115
const GRASPS_PER_SECOND = 10
const DECIDED_AFTER = 1.7
const START_YAW = -0.35
const START_PITCH = 0.95
// The box's 12 edges, as pairs of its 8 corners
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]

const along = (from: Vec, direction: Vec, distance: number): Vec => [
  from[0] + direction[0] * distance,
  from[1] + direction[1] * distance,
  from[2] + direction[2] * distance,
]

export const createGrasp: CreateViz = async (canvas, { still }) => {
  const data: GraspData = await fetch(dataUrl).then((response) => response.json())
  const colors = themeColors()
  let yaw = START_YAW
  let pitch = START_PITCH
  let elapsed = still ? Infinity : 0

  const { c: center, R, s: boxSize } = data.box
  const corners = [-1, 1].flatMap((i) =>
    [-1, 1].flatMap((j) =>
      [-1, 1].map((k): Vec => {
        const offset = [(i * boxSize[0]) / 2, (j * boxSize[1]) / 2, (k * boxSize[2]) / 2]
        return [0, 1, 2].map((row) => center[row] + R[row][0] * offset[0] + R[row][1] * offset[1] + R[row][2] * offset[2]) as Vec
      }),
    ),
  )

  const draw = () => {
    const { context: ctx, size } = surface
    const focal = (Math.min(size.width, size.height) * 0.5 * CAMERA_DISTANCE) / VIEW_RADIUS
    const [cosYaw, sinYaw, cosPitch, sinPitch] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)]
    // A 3D point → its place on the canvas, and its distance
    const project = (point: Vec): Vec => {
      const [x, y, z] = [point[0] - data.c[0], point[1] - data.c[1], point[2] - data.c[2]]
      const forward = x * cosYaw - y * sinYaw
      const side = x * sinYaw + y * cosYaw
      const depth = CAMERA_DISTANCE + forward * cosPitch + z * sinPitch
      const up = -forward * sinPitch + z * cosPitch
      return [size.width / 2 - (focal * side) / depth, size.height * 0.54 - (focal * up) / depth, depth]
    }
    const line = (from: Vec, to: Vec) => {
      ctx.moveTo(from[0], from[1])
      ctx.lineTo(to[0], to[1])
    }

    ctx.clearRect(0, 0, size.width, size.height)

    // The point cloud, far to near: closer points are larger and brighter
    const points = data.pts.map(project).sort((a, b) => b[2] - a[2])
    const far = points[0][2]
    const near = points[points.length - 1][2]
    for (const [x, y, depth] of points) {
      const distance = (depth - near) / (far - near || 1)
      const dot = 3.4 - 1.4 * distance
      ctx.fillStyle = `rgb(245 245 245 / ${(0.95 - distance * 0.6).toFixed(2)})`
      ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot)
    }

    const box = corners.map(project)
    ctx.strokeStyle = colors.lineStrong
    ctx.lineWidth = 1
    ctx.beginPath()
    for (const [a, b] of EDGES) line(box[a], box[b])
    ctx.stroke()

    // A gripper: two fingers, the palm between them and the wrist behind it
    const gripper = ({ p, a, c }: Grasp, color: string, width: number) => {
      const left = along(p, c, 0.043)
      const right = along(p, c, -0.043)
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.lineCap = 'round'
      ctx.beginPath()
      line(project(along(left, a, 0.03)), project(left))
      line(project(left), project(right))
      line(project(right), project(along(right, a, 0.03)))
      line(project(p), project(along(p, a, -0.035)))
      ctx.stroke()
    }
    const decided = elapsed > DECIDED_AFTER
    const shown = data.cands.slice(0, Math.min(data.cands.length, Math.floor(elapsed * GRASPS_PER_SECOND)))
    const checking = 'rgb(194 194 194 / 0.75)'
    for (const grasp of shown) if (!grasp.win) gripper(grasp, decided ? 'rgb(143 143 143 / 0.5)' : checking, 1.25)
    for (const grasp of shown) if (grasp.win) gripper(grasp, decided ? colors.cyan : checking, decided ? 2.75 : 1.25)
  }

  const surface = fitCanvas(canvas, draw)
  draw()

  let frame = 0
  let started = 0
  let released = -Infinity
  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null

  const tick = (now: number) => {
    elapsed = Math.max(0, now - started) / 1000
    // Sways gently, except while (and just after) someone turns it
    if (!drag && now - released > 2500) yaw = START_YAW + Math.sin((now - started) / 3200) * 0.55
    draw()
    frame = requestAnimationFrame(tick)
  }
  const stop = () => {
    if (!frame) return
    cancelAnimationFrame(frame)
    frame = 0
    elapsed = Infinity
    draw()
  }

  const events = new AbortController()
  const listen = <K extends keyof HTMLElementEventMap>(type: K, handler: (event: HTMLElementEventMap[K]) => void) =>
    canvas.addEventListener(type, handler, { signal: events.signal })
  const release = () => {
    drag = null
    released = performance.now()
  }
  listen('pointerdown', (event) => {
    drag = { x: event.clientX, y: event.clientY, yaw, pitch }
    canvas.setPointerCapture(event.pointerId)
  })
  listen('pointermove', (event) => {
    if (!drag) return
    yaw = drag.yaw - (event.clientX - drag.x) * 0.01
    pitch = Math.min(1.4, Math.max(-0.2, drag.pitch + (event.clientY - drag.y) * 0.008))
    if (!frame) draw()
  })
  listen('pointerup', release)
  listen('pointercancel', release)

  return {
    start: () => {
      if (still || frame) return
      started = performance.now()
      released = -Infinity
      frame = requestAnimationFrame(tick)
    },
    stop,
    destroy: () => {
      cancelAnimationFrame(frame)
      events.abort()
      surface.release()
    },
  }
}
