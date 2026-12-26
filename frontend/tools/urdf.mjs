// Shared by the builds of robots described by a URDF (build-r1-assets.mjs, build-so101-assets.mjs): reads the links and
// joints, and works out where every link is for a pose.

import * as THREE from 'three'

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]
const tuple = (value, fallback) => (value ? value.trim().split(/\s+/).map(Number) : fallback)
const firstTag = (xml, name) => xml.match(new RegExp(`<${name}\\b[^>]*>`))?.[0]
const blocks = (xml, name) => [...xml.matchAll(new RegExp(`<${name}\\b([^>]*)>([\\s\\S]*?)</${name}>`, 'g'))]

// <origin xyz rpy> as a matrix; rpy applied like urdf-loader (Euler order 'ZYX')
function originMatrix(xml) {
  const tag = firstTag(xml, 'origin') ?? ''
  const [x, y, z] = tuple(attr(tag, 'xyz'), [0, 0, 0])
  const [r, p, yaw] = tuple(attr(tag, 'rpy'), [0, 0, 0])
  const quaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(r, p, yaw, 'ZYX'))
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), quaternion, new THREE.Vector3(1, 1, 1))
}

// Every link with its visuals (mesh name, place, material name) and every joint
export function parseUrdf(text) {
  const xml = text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<transmission\b[\s\S]*?<\/transmission>/g, '') // these name joints again
    .replace(/<link\b([^>]*)\/>/g, '<link$1></link>') // a link without any shape
  const links = new Map()
  for (const [, attrs, body] of blocks(xml, 'link')) {
    const visuals = blocks(body, 'visual').map(([, , visual]) => {
      const mesh = firstTag(visual, 'mesh')
      if (attr(mesh, 'scale')) throw new Error('Mesh scale is not supported')
      return { matrix: originMatrix(visual), mesh: attr(mesh, 'filename').match(/([\w-]+)\.stl$/i)[1], material: attr(firstTag(visual, 'material') ?? '', 'name') }
    })
    links.set(attr(attrs, 'name'), visuals)
  }
  const joints = blocks(xml, 'joint').map(([, attrs, body]) => {
    const limit = firstTag(body, 'limit') ?? ''
    return {
      name: attr(attrs, 'name'),
      type: attr(attrs, 'type'),
      parent: attr(firstTag(body, 'parent'), 'link'),
      child: attr(firstTag(body, 'child'), 'link'),
      origin: originMatrix(body),
      axis: new THREE.Vector3(...tuple(attr(firstTag(body, 'axis') ?? '', 'xyz'), [1, 0, 0])).normalize(),
      lower: Number(attr(limit, 'lower') ?? 0),
      upper: Number(attr(limit, 'upper') ?? 0),
    }
  })
  return { links, joints }
}

// The joint's own motion for `value`, as urdf-loader does it: revolute/continuous rotate about the axis (revolute
// clamped to its limits), prismatic slides along the axis (clamped), fixed doesn't move
function jointMotion(joint, value) {
  const motion = new THREE.Matrix4()
  if (!value || joint.type === 'fixed') return motion
  const clamped = joint.type === 'continuous' ? value : Math.min(joint.upper, Math.max(joint.lower, value))
  if (joint.type === 'prismatic') return motion.makeTranslation(joint.axis.clone().multiplyScalar(clamped))
  return motion.makeRotationAxis(joint.axis, clamped)
}

// World matrix of every link for the pose, with URDF's Z-up turned into three.js' Y-up
export function linkMatrices({ links, joints }, pose) {
  const parentJoint = new Map(joints.map((joint) => [joint.child, joint]))
  const zUpToYUp = new THREE.Matrix4().makeRotationX(-Math.PI / 2)
  const matrices = new Map()
  const matrixOf = (link) => {
    if (matrices.has(link)) return matrices.get(link)
    const joint = parentJoint.get(link)
    const matrix = joint
      ? matrixOf(joint.parent).clone().multiply(joint.origin).multiply(jointMotion(joint, pose[joint.name]))
      : zUpToYUp.clone()
    matrices.set(link, matrix)
    return matrix
  }
  for (const link of links.keys()) matrixOf(link)
  for (const name of Object.keys(pose)) {
    if (!joints.some((joint) => joint.name === name)) throw new Error(`POSE: no joint called ${name}`)
  }
  return matrices
}
