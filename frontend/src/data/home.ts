// Text and figures of the Home page's own sections (the achievements come from barnHistory in site.ts)

// Members this semester: "Built by 32 Students". Check it every semester.
export const memberCount = 32

export const hero = {
  eyebrow: 'Team Robo@EEE · NTU Singapore',
  title: 'Robots that understand the physical world',
  lead: 'We are NTU students working on embodied AI: robots that perceive the space around them, reason about it, and act reliably when conditions change.',
}

// The four shots of assets/home/film.mp4: where each ends (seconds), its caption, and how much the footage was sped up
// in the edit. The speed is always shown, so keep these in step with the film if it is ever re-cut.
export const filmShots = [
  { until: 3.98, caption: 'Galaxea R1 drives to the sofa it was asked to go to', speed: '2×' },
  { until: 8.48, caption: 'Finds the apple and picks it up', speed: '2.5×' },
  { until: 12.28, caption: 'Hands the apple to a person', speed: '2×' },
  { until: 16.033, caption: 'Takes a bag from a guest', speed: '2×' },
]

export const skillsIntro = {
  eyebrow: 'Recorded on our Galaxea R1',
  title: 'One Robot, Four Skills',
  lead: 'Everything here comes from the robot’s own recordings.',
}

// `data` names the tools under the text; `caption` says which recording the picture comes from
export const skills = [
  {
    name: 'Perceive',
    title: 'Finds What It’s Asked For',
    text: 'Ask for an apple, and SAM 3 finds it in the wrist camera’s view, so the arm knows what to reach for.',
    data: 'SAM 3 · prompt “apple” · wrist depth camera',
    caption: 'Wrist camera, pick-and-place run · mask recorded on the robot',
  },
  {
    name: 'Navigate',
    title: 'Knows Its Way Around',
    text: 'It sees a raised hand, then guides the guest to the sofa and the table. Nav2 plans the route, and AMCL tracks where the robot is.',
    data: 'Nav2 · AMCL · Livox Mid-360 · semantic map',
    caption: 'GPSR run, 3 Dec 2026 · occupancy map, Nav2 plans and laser scans from the robot’s log',
  },
  {
    name: 'Grasp',
    title: 'Plans a Grasp That Works',
    text: 'F2G-Pose works out the apple’s shape and position. MoveIt then checks 12 ways to grab it and uses the one that works.',
    data: 'F2G-Pose · 12 grasps checked · 1 feasible · left arm',
    caption: 'Pick-and-place run, 19 Nov 2026 · point cloud and grasp candidates from the robot’s log',
  },
  {
    name: 'Hand Over',
    title: 'Brings It to You',
    text: 'The last step is the human one. The robot carries the apple to the person and holds it out for them to take.',
    data: 'Recorded at 1.5× speed',
    caption: 'Pick-and-place run · real footage, 1.5× speed',
  },
]

export const builtOn = ['ROS 2 Humble', 'BehaviorTree.CPP', 'Nav2', 'AMCL', 'SAM 3', 'F2G-Pose', 'MoveIt Task Constructor', 'Whisper', 'Piper']

// How the software fits together, left to right. `repositories` = public repositories in that layer
// (github.com/Team-Robo, the ones named public-…); the BARN Challenge ones are counted separately.
export const softwareLayers: { name: string; repositories?: number; parts: string[] }[] = [
  { name: 'Sensors', parts: ['Microphone array', 'RGB-D cameras', 'LiDAR'] },
  { name: 'Perception', repositories: 15, parts: ['Speech in & out', 'People & seats', 'Objects & cabinets'] },
  { name: 'Planning', repositories: 5, parts: ['HRI coordination', 'Grasping & MoveIt 2', 'Semantic map & FAR'] },
  { name: 'Ops & UI', repositories: 4, parts: ['Node scheduler', 'Dashboard & face', 'Robot recorder'] },
]
export const barnRepositories = 3
export const repositoryCount = softwareLayers.reduce((sum, layer) => sum + (layer.repositories ?? 0), barnRepositories)

export const supporters = ['NTU School of EEE', 'NTU College of Engineering', 'Garage@EEE', 'MLDA@EEE']
