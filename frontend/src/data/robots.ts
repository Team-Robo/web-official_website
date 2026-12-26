// 3D robot models shown with RobotViewer (Technology page). Each model is one .glb in public/models/, already posed
// and coloured, built by a script in tools/ (yarn build:r1, yarn build:jackal, yarn build:inhouse, yarn build:so101): the pose and the colours live there.

export type RobotModel = {
  url: string
  // Starting view, in radians: around the robot (default -0.5, a 3/4 view from the front) and above it (default 0.12)
  view?: { azimuth?: number; elevation?: number }
}

// Galaxea R1, from https://github.com/userguide-galaxea/robot_descriptions (r1_description/, commit 72008ea9)
export const galaxeaR1: RobotModel = {
  url: '/models/r1/r1.glb',
}

// Clearpath Jackal J100, from Clearpath's simplified STEP model
// (https://docs.clearpathrobotics.com/docs_robots/outdoor_robots/jackal/integration_jackal/), with the Hokuyo UST-10LX
// from jackal_description (BSD-3-Clause), see tools/build-jackal-assets.mjs. Low and wide, so it's seen from higher
// up, showing the top plate.
export const clearpathJackal: RobotModel = {
  url: '/models/jackal/jackal.glb',
  view: { elevation: 0.42 },
}

// The team's own robot, from its SolidWorks assembly (robo_main.STEP, tools/build-inhouse-assets.mjs)
export const inhouseRobot: RobotModel = {
  url: '/models/inhouse/inhouse.glb',
}

// SO-101 follower arm, from https://github.com/TheRobotStudio/SO-ARM100 (Simulation/SO101/, commit 141aea7b,
// Apache-2.0), see tools/build-so101-assets.mjs
export const so101Arm: RobotModel = {
  url: '/models/so101/so101.glb',
  view: { azimuth: -1, elevation: 0.3 },
}
