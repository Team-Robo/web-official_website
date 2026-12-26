import inhousePoster from '../assets/technology/inhouse-poster.webp'
import inhouseSpin from '../assets/technology/inhouse-spin.webp'
import jackalPoster from '../assets/technology/jackal-poster.webp'
import jackalSpin from '../assets/technology/jackal-spin.webp'
import r1Poster from '../assets/technology/r1-poster.webp'
import r1Spin from '../assets/technology/r1-spin.webp'
import so101Poster from '../assets/technology/so101-poster.webp'
import so101Spin from '../assets/technology/so101-spin.webp'
import { clearpathJackal, galaxeaR1, inhouseRobot, so101Arm, type RobotModel } from './robots'

// `stage` sizes the 3D view: 'tall' (default) for a standing robot, 'wide' (4:3) for a low, wide one.
// `spin` is the 360° view for browsers without WebGL: SPIN.frames pictures all around the robot in one image,
// SPIN.columns per row, rendered with the posters (yarn render:posters). Dragging steps through them.
export type RobotVisual = { src: string; alt: string; model?: RobotModel; spin?: string; stage?: 'tall' | 'wide' }

// Must match SPIN_FRAMES and SPIN_COLUMNS in tools/render-posters.mjs
export const SPIN = { frames: 24, columns: 6 }

// Picture for each robot in `platforms` (site.ts), by name; a robot not listed here has no picture yet (the text then
// takes the full width). `model` shows an interactive 3D model instead, with `src` as its poster and fallback: a
// render of the model itself (yarn render:posters, tools/render-posters.mjs).
export const robotVisuals: Record<string, RobotVisual> = {
  'In-House Built Robot': { src: inhousePoster, alt: 'Team Robo@EEE in-house mobile manipulator with two arms on a linear lifter', model: inhouseRobot, spin: inhouseSpin },
  'Galaxea R1': { src: r1Poster, alt: 'Galaxea R1 dual-arm mobile humanoid robot', model: galaxeaR1, spin: r1Spin },
  'Clearpath Jackal': { src: jackalPoster, alt: 'Clearpath Jackal four-wheeled outdoor robot', model: clearpathJackal, spin: jackalSpin, stage: 'wide' },
  'SO-101': { src: so101Poster, alt: 'SO-101 small 3D-printed robot arm with a gripper', model: so101Arm, spin: so101Spin, stage: 'wide' },
}
