// Builds the web asset for the SO-101 3D viewer (Technology page) from the arm's URDF + STL files: the follower arm.
//
// Source: https://github.com/TheRobotStudio/SO-ARM100, folder Simulation/SO101/,
//         commit 141aea7bcac2744d92998e30268c413202a56f96 (Apache-2.0, TheRobotStudio).
//
// Before running, put so101_new_calib.urdf and the .stl files it uses (assets/) in tools/so101-source/ (git-ignored,
// 16 MB). Then: yarn build:so101
//
// Output: public/models/so101/so101.glb, made the same way as the R1's (see build-r1-assets.mjs). After a change here,
// also re-render the poster: yarn build, then yarn render:posters.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readStl, ready, simplifiedGeometry, writeRobotGlb } from './robot-model.mjs'
import { linkMatrices, parseUrdf } from './urdf.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = join(root, 'tools/so101-source')
const OUT_FILE = join(root, 'public/models/so101/so101.glb')

// Display pose, in radians (0 = the middle of each joint's range): reaching forward, gripper slightly open
const POSE = { shoulder_pan: 0, shoulder_lift: -0.35, elbow_flex: 0.25, wrist_flex: 0.75, wrist_roll: 0, gripper: 0.6 }

// Looks by the URDF's material names
const LOOKS = {
  '3d_printed': { name: 'printed', color: '#b9bab8', metalness: 0, roughness: 0.6 },
  sts3215: { name: 'servo', color: '#1f1f21', metalness: 0.3, roughness: 0.5 },
}

await ready
const urdf = parseUrdf(readFileSync(join(SOURCE, 'so101_new_calib.urdf'), 'utf8'))
const matrices = linkMatrices(urdf, POSE)
const groups = new Map()
for (const [link, visuals] of urdf.links) {
  for (const visual of visuals) {
    const look = LOOKS[visual.material]
    if (!look) throw new Error(`No look for material ${visual.material}`)
    const stl = readStl(join(SOURCE, 'assets', `${visual.mesh}.stl`))
    const geometry = await simplifiedGeometry(stl.positions, null, { ratio: 0.3 })
    geometry.applyMatrix4(matrices.get(link).clone().multiply(visual.matrix))
    groups.set(look, [...(groups.get(look) ?? []), geometry])
  }
}
await writeRobotGlb(groups, OUT_FILE)
