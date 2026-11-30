import inhousePoster from '../assets/technology/inhouse-poster.webp'
import jackalPoster from '../assets/technology/jackal-poster.webp'
import r1Poster from '../assets/technology/r1-poster.webp'
import { clearpathJackal, galaxeaR1, inhouseRobot, type RobotModel } from './robots'

// `stage` sizes the 3D view: 'tall' (default) for a standing robot, 'wide' (4:3) for a low, wide one
export type RobotVisual = { src: string; alt: string; model?: RobotModel; stage?: 'tall' | 'wide' }

// Picture for each robot in `platforms` (site.ts), by name; a robot not listed here has no picture yet (the text then
// takes the full width). `model` shows an interactive 3D model instead, with `src` as its poster and fallback: a
// render of the model itself (yarn render:posters, tools/render-posters.mjs).
export const robotVisuals: Record<string, RobotVisual> = {
  'In-House Built Robot': { src: inhousePoster, alt: 'Team Robo@EEE in-house mobile manipulator with two arms on a linear lifter', model: inhouseRobot },
  'Galaxea R1': { src: r1Poster, alt: 'Galaxea R1 dual-arm mobile humanoid robot', model: galaxeaR1 },
  'Clearpath Jackal': { src: jackalPoster, alt: 'Clearpath Jackal four-wheeled outdoor robot', model: clearpathJackal, stage: 'wide' },
}
