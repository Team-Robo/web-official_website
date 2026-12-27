import type { PageSeo } from './seo'

// Integrated Software Portal data (ported from Team-Robo/web-software_release).
// Single source of truth for /technology/software, /technology/software/repositories,
// /technology/software/architecture, and all architecture guide subpages.

export const softwarePaths = {
  hub: '/technology/software',
  repositories: '/technology/software/repositories',
  architecture: '/technology/software/architecture',
  robocupHome: '/technology/software/architecture/robocup-home',
  hri: '/technology/software/architecture/robocup-home/hri',
  grasping: '/technology/software/architecture/robocup-home/grasping',
  semanticMapping: '/technology/software/architecture/robocup-home/semantic-mapping',
  systemTools: '/technology/software/architecture/robocup-home/system-tools',
  barnChallenge: '/technology/software/architecture/barn-challenge',
} as const

export type SoftwareCategoryId =
  | 'audio'
  | 'person-perception'
  | 'scene-perception'
  | 'manipulation'
  | 'navigation'
  | 'tools-ui'
  | 'barn'

export type SoftwareCategory = {
  id: SoftwareCategoryId
  name: string
}

export const softwareCategories: SoftwareCategory[] = [
  { id: 'audio', name: 'Audio' },
  { id: 'person-perception', name: 'Person perception' },
  { id: 'scene-perception', name: 'Scene and object perception' },
  { id: 'manipulation', name: 'Manipulation' },
  { id: 'navigation', name: 'Navigation and mapping' },
  { id: 'tools-ui', name: 'Developer tools and robot UI' },
  { id: 'barn', name: 'BARN Challenge' },
]

export type SoftwareRepository = {
  id: string
  category: SoftwareCategoryId
  title: string
  repo: string
  description: string
  guideHref: string
  guideAnchor?: string
  guideLabel: string
}

export const softwareRepositories: SoftwareRepository[] = [
  // Audio (2)
  {
    id: 'public-audio-speech_input',
    category: 'audio',
    title: 'Speech recognition',
    repo: 'public-audio-speech_input',
    description: 'Transcribes microphone audio offline with Whisper and voice activity detection.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-1',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-audio-speech_output',
    category: 'audio',
    title: 'Speech synthesis',
    repo: 'public-audio-speech_output',
    description: 'Speaks text on the CPU with Piper voices and priority-based interruption.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-1',
    guideLabel: 'Audio & HRI',
  },
  // Person perception (7)
  {
    id: 'public-perc-person_pose',
    category: 'person-perception',
    title: 'Pose estimation',
    repo: 'public-perc-person_pose',
    description: 'Estimates 2D body keypoints in camera images.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-2',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_body',
    category: 'person-perception',
    title: 'Body tracking',
    repo: 'public-perc-person_body',
    description: 'Tracks people across frames using whole-body appearance embeddings.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-2',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_face',
    category: 'person-perception',
    title: 'Face recognition',
    repo: 'public-perc-person_face',
    description: 'Enrols and recognises faces on demand using a local database.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-2',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_identity',
    category: 'person-perception',
    title: 'Identity fusion',
    repo: 'public-perc-person_identity',
    description: 'Associates face identities and body tracks.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-2',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_position',
    category: 'person-perception',
    title: '3D person tracking',
    repo: 'public-perc-person_position',
    description: "Estimates a tracked person's 3D position and velocity from RGB-D data.",
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-3',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_follow_target',
    category: 'person-perception',
    title: 'Follow target',
    repo: 'public-perc-person_follow_target',
    description: 'Reacquires a selected person for following.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-3',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-perc-person_description',
    category: 'person-perception',
    title: 'Appearance description',
    repo: 'public-perc-person_description',
    description: 'Reports appearance attributes that pass a confidence threshold.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-4',
    guideLabel: 'Audio & HRI',
  },
  // Scene and object perception (5)
  {
    id: 'public-perc-seating_detection',
    category: 'scene-perception',
    title: 'Seat occupancy',
    repo: 'public-perc-seating_detection',
    description: 'Locates seats in 3D and classifies their occupancy.',
    guideHref: softwarePaths.hri,
    guideAnchor: 'part-5',
    guideLabel: 'Audio & HRI',
  },
  {
    id: 'public-core-mac_registration',
    category: 'scene-perception',
    title: 'Object pose registration',
    repo: 'public-core-mac_registration',
    description: 'Estimates the 6-DoF pose of a known object by registering depth point clouds.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-2',
    guideLabel: 'Grasping & manipulation',
  },
  {
    id: 'public-perc-yolo_segmenter',
    category: 'scene-perception',
    title: 'YOLO segmentation',
    repo: 'public-perc-yolo_segmenter',
    description: 'Segments and tracks object instances using a C++ CUDA pipeline.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-1',
    guideLabel: 'Grasping & manipulation',
  },
  {
    id: 'public-perc-sam_segmenter',
    category: 'scene-perception',
    title: 'SAM3 segmentation',
    repo: 'public-perc-sam_segmenter',
    description: 'Segments objects from text prompts using SAM3.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-1',
    guideLabel: 'Grasping & manipulation',
  },
  {
    id: 'public-manip-f2g_pose_ros2',
    category: 'scene-perception',
    title: 'F2G-Pose',
    repo: 'public-manip-f2g_pose_ros2',
    description: 'Estimates object shape and pose and supports fusion across camera views.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-2',
    guideLabel: 'Grasping & manipulation',
  },
  // Manipulation (2)
  {
    id: 'public-core-grasp',
    category: 'manipulation',
    title: 'Grasping workspace',
    repo: 'public-core-grasp',
    description: 'Combines segmentation, point clouds and ranked grasp generation.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-3',
    guideLabel: 'Grasping & manipulation',
  },
  {
    id: 'public-manip-r1',
    category: 'manipulation',
    title: 'Galaxea R1 motion planning',
    repo: 'public-manip-R1',
    description: 'Provides MoveIt 2 configuration, calibration and a trajectory execution bridge.',
    guideHref: softwarePaths.grasping,
    guideAnchor: 'part-4',
    guideLabel: 'Grasping & manipulation',
  },
  // Navigation and mapping (2)
  {
    id: 'public-nav-semantic_map',
    category: 'navigation',
    title: 'Semantic map alignment',
    repo: 'public-nav-semantic_map',
    description: 'Aligns OpenUSD scenes with ROS occupancy maps and exports semantic geometry.',
    guideHref: softwarePaths.semanticMapping,
    guideLabel: 'Semantic mapping',
  },
  {
    id: 'public-nav-optuna_barn',
    category: 'navigation',
    title: 'Planner tuning',
    repo: 'public-nav-optuna_barn',
    description: 'Tunes navigation planner parameters with closed-loop Optuna trials.',
    guideHref: softwarePaths.barnChallenge,
    guideLabel: 'BARN Challenge',
  },
  // Developer tools and robot UI (4)
  {
    id: 'public-ui-robot_dashboard',
    category: 'tools-ui',
    title: 'Robot dashboard',
    repo: 'public-ui-robot_dashboard',
    description: 'Provides web controls and ROS 2 graph, topic and behaviour-tree introspection.',
    guideHref: softwarePaths.systemTools,
    guideAnchor: 'part-2',
    guideLabel: 'System tools & UI',
  },
  {
    id: 'public-core-node_scheduler',
    category: 'tools-ui',
    title: 'Node scheduler',
    repo: 'public-core-node_scheduler',
    description: 'Coordinates node lifecycles and GPU memory budgets across machines.',
    guideHref: softwarePaths.systemTools,
    guideAnchor: 'part-1',
    guideLabel: 'System tools & UI',
  },
  {
    id: 'public-tools-robot_recorder',
    category: 'tools-ui',
    title: 'Robot recorder',
    repo: 'public-tools-robot_recorder',
    description: 'Records synchronised ROS 2 data and exports multi-pane diagnostic video.',
    guideHref: softwarePaths.systemTools,
    guideAnchor: 'part-3',
    guideLabel: 'System tools & UI',
  },
  {
    id: 'public-ui-robot_face',
    category: 'tools-ui',
    title: 'Robot face',
    repo: 'public-ui-robot_face',
    description: 'Streams robot expressions to a browser display.',
    guideHref: softwarePaths.systemTools,
    guideAnchor: 'part-4',
    guideLabel: 'System tools & UI',
  },
  // BARN Challenge (3, newest first)
  {
    id: 'the_barn_challenge_robo',
    category: 'barn',
    title: 'BARN Challenge 2026',
    repo: 'the_barn_challenge_robo',
    description: "Team Robo's official ICRA 2026 BARN Challenge navigation stack and evaluation setup.",
    guideHref: softwarePaths.barnChallenge,
    guideLabel: 'BARN Challenge',
  },
  {
    id: 'mlda-barn-2025',
    category: 'barn',
    title: 'BARN Challenge 2025',
    repo: 'mlda-barn-2025',
    description: "Team Robo's official ICRA 2025 BARN Challenge navigation stack and evaluation setup.",
    guideHref: softwarePaths.barnChallenge,
    guideLabel: 'BARN Challenge',
  },
  {
    id: 'mlda-barn-2024',
    category: 'barn',
    title: 'BARN Challenge 2024',
    repo: 'mlda-barn-2024',
    description: "Team Robo's official ICRA 2024 BARN Challenge navigation stack and evaluation setup.",
    guideHref: softwarePaths.barnChallenge,
    guideLabel: 'BARN Challenge',
  },
]

// Structured inline content so guides render safely with React (no raw HTML strings)
export type RichSegment =
  | string
  | { code: string }
  | { strong: string }
  | { copy: string }
  | { link: { label: string; href: string; code?: boolean; external?: boolean } }

export type DiagramNode = {
  label: string
  sub?: string
  href?: string
  anchor?: string
}

export type DiagramStage = {
  title: string
  chained?: boolean
  nodes: DiagramNode[]
}

export type ArchitectureDiagramData = {
  cols: 3 | 4
  caption: string
  stages: DiagramStage[]
  arrows: string[]
  feedback?: string
}

export type GuideComponentPart = {
  id: string
  title: string
  repos: string[]
  what: RichSegment[]
  how: RichSegment[]
}

export type GuideStepSection = {
  heading: string
  items: RichSegment[][]
  cta: { label: string; repo: string }
}

export type GuideInterfaceRow = {
  part: RichSegment[]
  pkg: RichSegment[]
  iface: RichSegment[]
}

export type StackGuideTableRow = {
  name: string
  href: string
  covers: string
  reuse: RichSegment[]
}

export type CompetitionStackCard = {
  year: string
  title: string
  repo: string
  description: string
}

export type SoftwareGuide = {
  href: string
  navLabel: string
  stack: string
  title: string
  summary: string
  seo: PageSeo
  keywords: string[]
  breadcrumbs: { label: string; href?: string }[]
  toc: { id: string; label: string }[]
  diagramHeading: string
  diagram: ArchitectureDiagramData
  guideTable?: StackGuideTableRow[]
  parts?: GuideComponentPart[]
  steps?: GuideStepSection
  interfaces?: GuideInterfaceRow[]
  competitionRepos?: CompetitionStackCard[]
  note?: RichSegment[]
  prev?: { label: string; href: string }
  next?: { label: string; href: string }
}

export const softwareGuides: SoftwareGuide[] = [
  {
    href: softwarePaths.robocupHome,
    navLabel: 'RoboCup@Home',
    stack: 'ROS 2 Humble · Ubuntu 22.04',
    title: 'RoboCup@Home architecture',
    summary:
      "Team Robo's service-robot stack runs on ROS 2 Humble (Ubuntu 22.04). You can reuse complete pipelines or individual ROS 2 nodes.",
    seo: {
      title: 'RoboCup@Home ROS 2 Architecture | Team Robo@EEE',
      description:
        'Overview of Team Robo@EEE’s ROS 2 Humble service-robot architecture: audio & HRI, 6-DoF grasping, semantic mapping, and operator tools.',
    },
    keywords: [
      'robocup@home',
      'ros 2 humble',
      'service robot',
      'architecture',
      'behavior tree',
      'speech',
      'perception',
      'grasping',
      'semantic map',
      'system tools',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'RoboCup@Home' },
    ],
    toc: [
      { id: 'data-flow', label: 'Data flow' },
      { id: 'stack-guides', label: 'Stack guides' },
    ],
    diagramHeading: 'Data flow',
    diagram: {
      cols: 3,
      caption: 'Click any subsystem node to open its architecture guide.',
      stages: [
        {
          title: '1. Sensors & Scene',
          nodes: [
            { label: 'Microphone array' },
            { label: 'RGB-D cameras' },
            { label: 'OpenUSD scene & 2D SLAM map' },
          ],
        },
        {
          title: '2. Perception & Mapping',
          nodes: [
            { label: 'Speech recognition', sub: 'Whisper + Silero VAD', href: softwarePaths.hri },
            { label: 'Person & seat perception', sub: 'Pose, Re-ID, Face, 3D Seats', href: softwarePaths.hri },
            { label: 'Semantic map', sub: 'OpenUSD ↔ 2D SLAM', href: softwarePaths.semanticMapping },
            { label: 'Object perception', sub: 'YOLO / SAM3 + F2G-Pose', href: softwarePaths.grasping },
          ],
        },
        {
          title: '3. Coordination & Output',
          nodes: [
            { label: 'Task coordination', sub: 'Behavior Tree / Task Planner' },
            { label: 'Grasping & MoveIt 2', sub: 'GraspGenX / AnyGrasp / MTC', href: softwarePaths.grasping },
            { label: 'Speech synthesis', sub: 'Piper CPU voices', href: softwarePaths.hri },
            { label: 'System tools & UI', sub: 'Scheduler, Dashboard, Recorder, Face', href: softwarePaths.systemTools },
          ],
        },
      ],
      arrows: ['inputs', 'ROS 2 interfaces'],
      feedback: 'Bidirectional control: Task coordination ⇄ System tools & UI',
    },
    guideTable: [
      {
        name: 'Audio & HRI',
        href: softwarePaths.hri,
        covers: 'Offline speech I/O, person tracking and identity fusion, appearance description, and seat occupancy',
        reuse: ['Run standalone speech or perception nodes, or connect the person-tracking chain to your behavior tree.'],
      },
      {
        name: 'Grasping & manipulation',
        href: softwarePaths.grasping,
        covers:
          'YOLO and SAM3 segmentation, F2G-Pose, GraspGenX and AnyGrasp, and Galaxea R1 motion planning with MoveIt 2 and MTC',
        reuse: [
          'Configure ',
          { code: 'public-core-grasp' },
          ' for your RGB-D camera and gripper, or reuse individual segmenters and ',
          { code: 'mac_registration' },
          '.',
        ],
      },
      {
        name: 'Semantic mapping',
        href: softwarePaths.semanticMapping,
        covers: 'OpenUSD scene alignment with a 2D SLAM map',
        reuse: ['Run ', { code: 'semantic_map' }, ' alongside your ROS 2 navigation stack.'],
      },
      {
        name: 'System tools & UI',
        href: softwarePaths.systemTools,
        covers: 'Node scheduling across machines, operator dashboard, synchronized bag recording, and robot face display',
        reuse: ['Configure any of the four standalone ROS 2 packages through YAML.'],
      },
    ],
    note: [
      'Browse the full ',
      { link: { label: 'repository catalog →', href: softwarePaths.repositories } },
    ],
    next: { label: 'Audio & HRI', href: softwarePaths.hri },
  },

  {
    href: softwarePaths.hri,
    navLabel: 'Audio & HRI',
    stack: 'ROS 2 Humble · RoboCup@Home',
    title: 'Audio & HRI',
    summary:
      'Modular ROS 2 Humble packages for on-device speech interaction, multi-person tracking and identity fusion, appearance description, and 3D seat occupancy detection. Each part communicates over standard ROS 2 topics, services, and actions so you can run the full chain or adopt individual nodes.',
    seo: {
      title: 'Audio & HRI Architecture (ROS 2) | Team Robo@EEE',
      description:
        'Modular ROS 2 Humble packages for offline Whisper speech recognition, Piper TTS, person tracking, face/body identity fusion, and 3D seat occupancy.',
    },
    keywords: [
      'audio',
      'hri',
      'speech',
      'whisper',
      'silero vad',
      'piper',
      'tts',
      'person pose',
      'body tracking',
      'face recognition',
      'identity fusion',
      'follow target',
      'seat occupancy',
      'clip',
      'boxmot',
      'insightface',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'RoboCup@Home', href: softwarePaths.robocupHome },
      { label: 'Audio & HRI' },
    ],
    toc: [
      { id: 'data-flow', label: 'Data flow' },
      { id: 'part-1', label: '1. Speech I/O' },
      { id: 'part-2', label: '2. Person Re-ID & Fusion' },
      { id: 'part-3', label: '3. 3D Tracking' },
      { id: 'part-4', label: '4. Appearance' },
      { id: 'part-5', label: '5. Seat Occupancy' },
      { id: 'ros-interfaces', label: 'ROS Interfaces' },
    ],
    diagramHeading: 'Data flow',
    diagram: {
      cols: 3,
      caption: 'Click any block to jump directly to its component breakdown below.',
      stages: [
        {
          title: '1. Sensors',
          nodes: [{ label: 'Microphone Array' }, { label: 'Head RGB-D Camera' }],
        },
        {
          title: '2. Audio & Perception',
          nodes: [
            { label: 'Speech Recognition', sub: 'Silero VAD + whisper.cpp', anchor: 'part-1' },
            { label: 'Pose, Body, Face & Identity', sub: 'RTMDet/RTMPose · BoxMOT · InsightFace', anchor: 'part-2' },
            { label: '3D Position & Follow Target', sub: 'Aligned depth + embedding re-ID', anchor: 'part-3' },
            { label: 'Appearance & Seat Occupancy', sub: 'CLIP / VLM · 3D seat registry', anchor: 'part-4' },
          ],
        },
        {
          title: '3. Coordination & Output',
          nodes: [
            { label: 'Behavior Tree / Task Planner' },
            { label: 'Speech Synthesis (Piper TTS)', sub: 'CPU voices + priority interrupt', anchor: 'part-1' },
          ],
        },
      ],
      arrows: ['streams', 'topics & actions'],
    },
    parts: [
      {
        id: 'part-1',
        title: 'Part 1: Offline Speech I/O',
        repos: ['public-audio-speech_input', 'public-audio-speech_output'],
        what: [
          'Runs voice activity detection (Silero VAD) and ',
          { code: 'whisper.cpp' },
          ' speech-to-text locally, and synthesizes speech on CPU with Piper (',
          { code: 'sherpa-onnx' },
          ') with priority-based interruption and resumable playback.',
        ],
        how: [
          'Both packages are ',
          { strong: 'completely standalone' },
          ' — connect a USB microphone and speaker, launch the nodes, and send goals to ',
          { code: '/speech/listen' },
          ' and ',
          { code: '/speech/speak' },
          ' from any ROS 2 client or behavior tree.',
        ],
      },
      {
        id: 'part-2',
        title: 'Part 2: Person Detection, Re-ID & Identity Fusion',
        repos: [
          'public-perc-person_pose',
          'public-perc-person_body',
          'public-perc-person_face',
          'public-perc-person_identity',
        ],
        what: [
          { code: 'person_pose' },
          ' (MMDeploy RTMDet + RTMPose) detects COCO-17 body keypoints; ',
          { code: 'person_body' },
          ' (BoxMOT) assigns persistent whole-body track IDs and appearance embeddings; ',
          { code: 'person_face' },
          ' (InsightFace) handles on-demand enrollment and recognition against a local ',
          { code: 'face_db.json' },
          '; ',
          { code: 'person_identity' },
          ' fuses face IDs and body tracks using timestamped head-region matching.',
        ],
        how: [
          { code: 'person_pose' },
          ' runs ',
          { strong: 'standalone' },
          ' on any RGB image topic (',
          { code: '/camera/color/image_raw' },
          '). Add ',
          { code: 'person_body' },
          ' or ',
          { code: 'person_face' },
          ' as needed, and add ',
          { code: 'person_identity' },
          ' when you want unified per-person IDs that survive turn-arounds and occlusion.',
        ],
      },
      {
        id: 'part-3',
        title: 'Part 3: 3D Person Tracking & Follow Target',
        repos: ['public-perc-person_position', 'public-perc-person_follow_target'],
        what: [
          { code: 'person_position' },
          ' projects tracked bodies into 3D coordinates and velocities using aligned depth; ',
          { code: 'person_follow_target' },
          ' locks onto a single chosen person and reacquires them after occlusion using body embeddings.',
        ],
        how: [
          'Feed an aligned RGB-D depth topic plus ',
          { code: 'person_body' },
          ' and ',
          { code: 'person_pose' },
          ' outputs, then pass ',
          { code: '/perception/person_follow_target/position' },
          ' directly into your own navigation controller.',
        ],
      },
      {
        id: 'part-4',
        title: 'Part 4: Visual Appearance Description',
        repos: ['public-perc-person_description'],
        what: [
          'Classifies hair color, clothing color, glasses, and hat on tracked people using CLIP zero-shot classification (default, with optional local Qwen2.5-VL or Groq API backends). Only attributes above the confidence threshold are reported.',
        ],
        how: [
          'Run alongside the person-tracking nodes and call ',
          { code: '/perception/people/describe' },
          ' whenever your task planner needs a structured visual description of a person.',
        ],
      },
      {
        id: 'part-5',
        title: 'Part 5: 3D Seat Occupancy Detection',
        repos: ['public-perc-seating_detection'],
        what: [
          'Detects chairs, couches, and benches in 3D on CPU from RGB-D depth, maintains a persistent seat registry across occlusions, and classifies each seat as ',
          { code: 'FREE' },
          ', ',
          { code: 'PERSON' },
          ', ',
          { code: 'OBJECT' },
          ', or ',
          { code: 'UNKNOWN' },
          '.',
        ],
        how: [
          'Runs ',
          { strong: 'standalone' },
          ' with any RealSense/RGB-D camera (optionally using ',
          { code: 'person_pose' },
          ' for hip keypoints, or falling back to YOLO). Call ',
          { code: '/perception/seats/detect' },
          ' to get 3D poses of unoccupied seats.',
        ],
      },
    ],
    interfaces: [
      {
        part: ['Speech I/O'],
        pkg: [{ code: 'public-audio-speech_input' }, ' / ', { code: 'output' }],
        iface: [{ copy: '/speech/listen' }, ' (action), ', { copy: '/speech/speak' }, ' (action)'],
      },
      {
        part: ['Person pose & tracking'],
        pkg: [{ code: 'public-perc-person_pose' }, ' / ', { code: 'body' }],
        iface: [{ copy: '/perception/people/poses' }, ', ', { copy: '/perception/people/bodies' }],
      },
      {
        part: ['Face & identity'],
        pkg: [{ code: 'public-perc-person_face' }, ' / ', { code: 'identity' }],
        iface: [
          { copy: '/perception/people/identities/enroll' },
          ' (action), ',
          { copy: '/perception/people/identities' },
        ],
      },
      {
        part: ['3D follow target'],
        pkg: [{ code: 'public-perc-person_position' }, ' / ', { code: 'follow_target' }],
        iface: [
          { copy: '/perception/people/positions' },
          ', ',
          { copy: '/perception/person_follow_target/position' },
        ],
      },
      {
        part: ['Appearance'],
        pkg: [{ code: 'public-perc-person_description' }],
        iface: [{ copy: '/perception/people/describe' }, ' (service)'],
      },
      {
        part: ['Seat occupancy'],
        pkg: [{ code: 'public-perc-seating_detection' }],
        iface: [{ copy: '/perception/seats/detect' }, ' (service), ', { copy: '/perception/seats' }],
      },
    ],
    prev: { label: 'RoboCup@Home overview', href: softwarePaths.robocupHome },
    next: { label: 'Grasping & manipulation', href: softwarePaths.grasping },
  },

  {
    href: softwarePaths.grasping,
    navLabel: 'Grasping & manipulation',
    stack: 'ROS 2 Humble · RoboCup@Home',
    title: 'Grasping & manipulation',
    summary:
      'End-to-end ROS 2 Humble perception, 6-DoF grasp synthesis, pose registration, and arm motion planning. The grasping workspace (public-core-grasp) is decoupled from robot-specific arm controllers so you can reuse the perception and grasp synthesis pipeline on any robot arm and gripper.',
    seo: {
      title: 'Grasping & Manipulation Architecture (ROS 2) | Team Robo@EEE',
      description:
        'Decoupled ROS 2 grasping stack: YOLO and SAM 3 segmentation, F2G-Pose, MAC registration, GraspGenX, AnyGrasp, and MoveIt 2 / MTC for Galaxea R1.',
    },
    keywords: [
      'grasping',
      'manipulation',
      '6-dof',
      'yolo',
      'sam3',
      'sam 3',
      'f2g-pose',
      'mac registration',
      'graspgenx',
      'anygrasp',
      'moveit 2',
      'mtc',
      'galaxea r1',
      'public-core-grasp',
      'public-manip-r1',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'RoboCup@Home', href: softwarePaths.robocupHome },
      { label: 'Grasping & manipulation' },
    ],
    toc: [
      { id: 'data-flow', label: 'Data flow' },
      { id: 'part-1', label: '1. Segmentation' },
      { id: 'part-2', label: '2. Shape & Pose' },
      { id: 'part-3', label: '3. Grasping Workspace' },
      { id: 'part-4', label: '4. Galaxea R1 Arm' },
      { id: 'ros-interfaces', label: 'ROS Interfaces' },
    ],
    diagramHeading: 'Data flow',
    diagram: {
      cols: 3,
      caption: 'Decoupled 3-stage grasping pipeline. Click any block to jump to its details.',
      stages: [
        {
          title: '1. Perception',
          chained: true,
          nodes: [
            { label: 'RGB-D Camera' },
            { label: 'YOLO / SAM3 Masks', anchor: 'part-1' },
            { label: 'Aligned Target Cloud', anchor: 'part-3' },
          ],
        },
        {
          title: '2. Grasp Synthesis',
          chained: true,
          nodes: [
            { label: 'F2G-Pose (Optional)', anchor: 'part-2' },
            { label: 'GraspGenX / AnyGrasp', anchor: 'part-3' },
            { label: 'Collision & Aperture Filter', anchor: 'part-3' },
          ],
        },
        {
          title: '3. Arm Execution',
          chained: true,
          nodes: [
            { label: 'MoveIt 2 / MTC (Galaxea R1)', anchor: 'part-4' },
            { label: 'HDAS Bridge / Mock Controller', anchor: 'part-4' },
          ],
        },
      ],
      arrows: ['cloud', 'grasps'],
    },
    parts: [
      {
        id: 'part-1',
        title: 'Part 1: Targeted Object Segmentation',
        repos: ['public-perc-yolo_segmenter', 'public-perc-sam_segmenter'],
        what: [
          { code: 'yolo_segmenter' },
          ' provides continuous C++ ONNX/TensorRT instance segmentation with ByteTrack tracking; ',
          { code: 'sam_segmenter' },
          ' provides on-demand text-prompted segmentation using SAM 3 (C++ GGML or Python worker).',
        ],
        how: [
          'Both are tracked as submodules inside ',
          { code: 'public-core-grasp' },
          ' and can also be built independently (with ',
          { code: 'core_r1_interfaces' },
          ' and ',
          { code: 'grasp_pipeline' },
          ') to publish ',
          { code: '/perc/grasp/instances' },
          ' for any RGB camera stream.',
        ],
      },
      {
        id: 'part-2',
        title: 'Part 2: 3D Shape Completion & Known-Object Pose',
        repos: ['public-manip-f2g_pose_ros2', 'public-core-mac_registration'],
        what: [
          { code: 'f2g_pose_ros2' },
          ' reconstructs a complete 3D object shape and 6-DoF pose from a single head-camera view and optionally fuses it with a live wrist-camera point cloud via ICP. ',
          { code: 'mac_registration' },
          ' aligns a known reference object cloud against live depth clouds using Maximal Cliques (MAC) with quality gating.',
        ],
        how: [
          'Use ',
          { code: 'f2g_pose_ros2' },
          ' standalone (',
          { code: 'direct_head' },
          ' mode) or inside ',
          { code: 'public-core-grasp' },
          ' (',
          { code: 'fusion' },
          ' mode). ',
          { code: 'mac_registration' },
          ' is ',
          { strong: 'completely standalone' },
          ' on any ',
          { code: 'sensor_msgs/PointCloud2' },
          ' topic.',
        ],
      },
      {
        id: 'part-3',
        title: 'Part 3: Grasping Workspace (public-core-grasp)',
        repos: ['public-core-grasp'],
        what: [
          'Bundles 5 core packages — ',
          {
            link: {
              label: 'src/core-r1_interface',
              href: 'https://github.com/Team-Robo/public-core-grasp/tree/main/src/core-r1_interface',
              code: true,
              external: true,
            },
          },
          ', ',
          {
            link: {
              label: 'src/perc-object_pointcloud',
              href: 'https://github.com/Team-Robo/public-core-grasp/tree/main/src/perc-object_pointcloud',
              code: true,
              external: true,
            },
          },
          ', ',
          {
            link: {
              label: 'src/manip-grasp_bringup',
              href: 'https://github.com/Team-Robo/public-core-grasp/tree/main/src/manip-grasp_bringup',
              code: true,
              external: true,
            },
          },
          ', ',
          {
            link: {
              label: 'src/manip-graspgenx_ros2',
              href: 'https://github.com/Team-Robo/public-core-grasp/tree/main/src/manip-graspgenx_ros2',
              code: true,
              external: true,
            },
          },
          ', and ',
          {
            link: {
              label: 'src/manip-anygrasp_ros2',
              href: 'https://github.com/Team-Robo/public-core-grasp/tree/main/src/manip-anygrasp_ros2',
              code: true,
              external: true,
            },
          },
          ' — plus the YOLO, SAM3, F2G-Pose, and AnyGrasp SDK submodules. Extracts aligned target + scene clouds, runs either GraspGenX (default C++ TensorRT/CUDA) or AnyGrasp, filters candidates against gripper geometry and collisions, and visualizes results in Rerun.',
        ],
        how: [
          'Clone recursively, create the Conda environment from ',
          { code: 'environment.yml' },
          ', point the launch file at your RGB-D camera topics, and select a gripper profile (',
          { code: 'galaxea_g1' },
          ', ',
          { code: 'openarm_1_0' },
          ', or add your own parallel-jaw JSON profile). In the grasp frame, ',
          { code: '+Z' },
          ' is the approach axis and ',
          { code: '+X' },
          ' is the closing axis.',
        ],
      },
      {
        id: 'part-4',
        title: 'Part 4: Arm Motion Planning & Execution (Galaxea R1)',
        repos: ['public-manip-R1'],
        what: [
          'Provides the ',
          { code: 'r1_v2_1_0' },
          ' URDF, MoveIt 2 configuration (',
          { code: 'r1_moveit_config' },
          '), MoveIt Task Constructor pick-and-place planner (',
          { code: 'robot_mtc' },
          ' / ',
          { code: 'r1_mtc_api' },
          '), Python manipulation client (',
          { code: 'r1_api' },
          '), and hand–eye camera calibration tools (',
          { code: 'calibration' },
          ' + ',
          { code: 'moveit_calibration' },
          ').',
        ],
        how: [
          'Galaxea R1 users can run mock or hardware execution directly via the launch files. Teams with other arms can adapt ',
          { code: 'robot_mtc' },
          '’s robot-profile YAML layout and ',
          { code: 'r1_api' },
          '’s ',
          { code: 'GraspClient' },
          ' to connect ',
          { code: 'public-core-grasp' },
          ' to their own MoveIt 2 setup.',
        ],
      },
    ],
    interfaces: [
      {
        part: ['Segmentation'],
        pkg: [{ code: 'public-perc-yolo_segmenter' }, ' / ', { code: 'sam_segmenter' }],
        iface: [{ copy: '/perc/grasp/instances' }, ' (', { code: 'InstanceSegmentation' }, ')'],
      },
      {
        part: ['Point cloud & grasp'],
        pkg: [{ code: 'public-core-grasp' }],
        iface: [
          { copy: '/perc/grasp/target_cloud' },
          ', ',
          { copy: 'GetGrasps' },
          ' (srv), ',
          { copy: '/manip/grasp/result' },
        ],
      },
      {
        part: ['Known-object pose'],
        pkg: [{ code: 'public-core-mac_registration' }],
        iface: [{ copy: '~/input_cloud' }, ', ', { copy: '~/pose' }, ' (', { code: 'Detection3D' }, ')'],
      },
      {
        part: ['Arm execution'],
        pkg: [{ code: 'public-manip-R1' }],
        iface: ['MoveIt 2 ', { copy: 'move_group' }, ', ', { copy: 'PlanPick' }, ' / MTC services'],
      },
    ],
    prev: { label: 'Audio & HRI', href: softwarePaths.hri },
    next: { label: 'Semantic mapping', href: softwarePaths.semanticMapping },
  },

  {
    href: softwarePaths.semanticMapping,
    navLabel: 'Semantic mapping',
    stack: 'ROS 2 Humble · RoboCup@Home',
    title: 'Semantic mapping',
    summary:
      "The ROS 2 Humble semantic_map package aligns an OpenUSD scene with a robot's 2D SLAM occupancy map. It exposes object geometry for lookup and ray-casting in the robot's map frame.",
    seo: {
      title: 'Semantic Mapping Architecture (ROS 2) | Team Robo@EEE',
      description:
        'Align OpenUSD (.usda) scenes with 2D ROS SLAM occupancy maps for TF transforms, ray-casting, and semantic object queries.',
    },
    keywords: [
      'semantic mapping',
      'semantic_map',
      'openusd',
      'usda',
      'slam',
      'occupancy map',
      'raycast',
      'rviz',
      'public-nav-semantic_map',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'RoboCup@Home', href: softwarePaths.robocupHome },
      { label: 'Semantic mapping' },
    ],
    toc: [
      { id: 'data-flow', label: 'Data flow' },
      { id: 'reuse-steps', label: 'Reuse on a ROS 2 robot' },
      { id: 'ros-interfaces', label: 'Key ROS interfaces' },
    ],
    diagramHeading: 'Data flow',
    diagram: {
      cols: 4,
      caption: 'Aligning OpenUSD scene geometry with a 2D SLAM map for TF transforms and scene queries.',
      stages: [
        {
          title: '1. Inputs',
          nodes: [{ label: 'OpenUSD scene (.usda)' }, { label: '2D SLAM occupancy map' }],
        },
        {
          title: '2. Parse',
          nodes: [{ label: 'usd_parser', sub: 'Object and wall boxes' }],
        },
        {
          title: '3. Align',
          nodes: [{ label: 'Landmark alignment', sub: 'landmark_picker + align_node' }],
        },
        {
          title: '4. Runtime',
          nodes: [{ label: 'semantic_map.py', sub: 'TF and scene queries' }],
        },
      ],
      arrows: ['boxes', 'matches', 'alignment.yaml'],
    },
    steps: {
      heading: 'Reuse on a ROS 2 robot',
      items: [
        ['Export object and wall bounding boxes from a ', { code: '.usda' }, ' scene with ', { code: 'usd_parser' }, '.'],
        [
          'Select landmarks in the exported geometry with ',
          { code: 'landmark_picker.py' },
          ', then match them to the 2D occupancy map in RViz with ',
          { code: 'align_node.py' },
          ' to save ',
          { code: 'alignment.yaml' },
          '.',
        ],
        [
          'Run ',
          { code: 'semantic_map.py' },
          ' alongside your navigation stack with the exported geometry and saved alignment.',
        ],
      ],
      cta: { label: 'Semantic map setup instructions', repo: 'public-nav-semantic_map' },
    },
    interfaces: [
      {
        part: ['Static TF ', { copy: 'map -> usd_world' }],
        pkg: [{ code: 'public-nav-semantic_map' }],
        iface: ['Relates scene coordinates to the SLAM map frame.'],
      },
      {
        part: [{ copy: '/semantic_boxes' }, ' topic'],
        pkg: [{ code: 'public-nav-semantic_map' }],
        iface: ['Publishes scene bounding boxes as RViz markers.'],
      },
      {
        part: [{ copy: '/semantic_raycast' }, ' service'],
        pkg: [{ code: 'public-nav-semantic_map' }],
        iface: ['Queries objects along a ray.'],
      },
      {
        part: [{ copy: '/semantic_find' }, ' service'],
        pkg: [{ code: 'public-nav-semantic_map' }],
        iface: ['Looks up objects in the aligned scene.'],
      },
    ],
    note: [
      'For planner tuning in Gazebo, see ',
      { link: { label: 'BARN Challenge architecture →', href: softwarePaths.barnChallenge } },
    ],
    prev: { label: 'Grasping & manipulation', href: softwarePaths.grasping },
    next: { label: 'System tools & UI', href: softwarePaths.systemTools },
  },

  {
    href: softwarePaths.systemTools,
    navLabel: 'System tools & UI',
    stack: 'ROS 2 Humble · RoboCup@Home',
    title: 'System tools & UI',
    summary:
      'Robot-agnostic ROS 2 Humble tooling for multi-machine lifecycle orchestration, web-based operator control, compressed diagnostic recording, and an animated robot face display. All four packages work standalone and are configured through YAML files.',
    seo: {
      title: 'System Tools & Robot UI Architecture (ROS 2) | Team Robo@EEE',
      description:
        'Standalone ROS 2 Humble tools: profile-based multi-machine node scheduler, FastAPI + React robot dashboard, synchronized MCAP recorder, and animated robot face.',
    },
    keywords: [
      'system tools',
      'node scheduler',
      'robot dashboard',
      'robot recorder',
      'robot face',
      'mcap',
      'rosbag',
      'fastapi',
      'gpu budget',
      'public-core-node_scheduler',
      'public-ui-robot_dashboard',
      'public-tools-robot_recorder',
      'public-ui-robot_face',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'RoboCup@Home', href: softwarePaths.robocupHome },
      { label: 'System tools & UI' },
    ],
    toc: [
      { id: 'data-flow', label: 'Data flow' },
      { id: 'part-1', label: '1. Node Scheduler' },
      { id: 'part-2', label: '2. Robot Dashboard' },
      { id: 'part-3', label: '3. Robot Recorder' },
      { id: 'part-4', label: '4. Robot Face' },
      { id: 'ros-interfaces', label: 'ROS Interfaces' },
    ],
    diagramHeading: 'Data flow',
    diagram: {
      cols: 3,
      caption: 'All four packages operate standalone and connect to your managed ROS 2 nodes via YAML configs.',
      stages: [
        {
          title: 'Part 1: Orchestration',
          chained: true,
          nodes: [
            { label: 'Node Scheduler (SetProfile)', anchor: 'part-1' },
            { label: 'Per-Machine Process Agents', anchor: 'part-1' },
            { label: 'Managed ROS 2 Nodes' },
          ],
        },
        {
          title: 'Part 2 & 4: Operator & Display',
          nodes: [
            { label: 'Robot Dashboard (FastAPI + React)', anchor: 'part-2' },
            { label: 'Robot Face (Web UI)', anchor: 'part-4' },
          ],
        },
        {
          title: 'Part 3: Diagnostics',
          chained: true,
          nodes: [
            { label: 'Robot Recorder (JPEG + MCAP)', anchor: 'part-3' },
            { label: 'Bag Replay & Video Export', anchor: 'part-3' },
          ],
        },
      ],
      arrows: ['Control, graph & mission state', 'Topics & TF'],
    },
    parts: [
      {
        id: 'part-1',
        title: 'Part 1: Profile-Based Node Scheduler',
        repos: ['public-core-node_scheduler'],
        what: [
          'Starts, stops, activates, pauses, or unloads ROS 2 nodes across one or more machines based on named task ',
          { strong: 'profiles' },
          ' (e.g., ',
          { code: 'find_seat' },
          '), respecting node dependency graphs and per-machine GPU memory budgets.',
        ],
        how: [
          'Try it immediately with the included ',
          { code: 'demo_fakes.yaml' },
          ' config, then copy ',
          { code: 'robot.yaml' },
          ' to declare your own nodes, machines, GPU budgets, and profiles. Call the ',
          { code: 'SetProfile' },
          ' action from your behavior tree or CLI.',
        ],
      },
      {
        id: 'part-2',
        title: 'Part 2: Web Robot Dashboard',
        repos: ['public-ui-robot_dashboard'],
        what: [
          'Serves a FastAPI backend and React/Vite UI from a single ROS 2 node for process start/stop/restart, software e-stop, live ROS 2 graph/topic/rate inspection, parameter hotloading, and behavior tree visualization.',
        ],
        how: [
          { strong: 'Standalone' },
          ' — edit ',
          { code: 'config/targets.yaml' },
          ' with your robot’s launch targets (and optionally ',
          { code: 'config/behavior_trees.yaml' },
          ' for BT visualization), launch ',
          { code: 'dashboard.launch.py' },
          ', and open the web UI from any browser on the LAN.',
        ],
      },
      {
        id: 'part-3',
        title: 'Part 3: Synchronized Robot Recorder',
        repos: ['public-tools-robot_recorder'],
        what: [
          'Compresses live camera streams to JPEG on the robot and records synchronized perception, speech, BT, and navigation/TF topics into MCAP/SQLite3 bags, with built-in replay (',
          { code: 'play.py' },
          ') and multi-pane video export (',
          { code: 'export_video.py' },
          ').',
        ],
        how: [
          { strong: 'Standalone' },
          ' — run ',
          { code: 'ros2 run robot_recorder record' },
          ', or pass ',
          { code: '--config my_topics.yaml' },
          ' to customize topic groups for your own robot’s namespaces.',
        ],
      },
      {
        id: 'part-4',
        title: 'Part 4: Animated Robot Face Display',
        repos: ['public-ui-robot_face'],
        what: [
          'Subscribes to behavior tree mission status and e-stop topics, maps active states to emotions via ',
          { code: 'config/expressions.yaml' },
          ', and renders an animated face page (',
          { code: ':8770/' },
          ') plus a debug view (',
          { code: ':8770/debug' },
          ').',
        ],
        how: [
          { strong: 'Standalone' },
          ' — edit ',
          { code: 'config/expressions.yaml' },
          ' to map your own task/node names to expressions, launch ',
          { code: 'robot_face.launch.py' },
          ', and open ',
          { code: 'http://<robot>:8770/' },
          ' in any kiosk browser.',
        ],
      },
    ],
    interfaces: [
      {
        part: ['Node scheduler'],
        pkg: [{ code: 'public-core-node_scheduler' }],
        iface: [
          { copy: '~/set_profile' },
          ' (',
          { code: 'SetProfile' },
          ' action), ',
          { copy: '~/set_target' },
          ' (srv), ',
          { copy: '~/status' },
        ],
      },
      {
        part: ['Robot dashboard'],
        pkg: [{ code: 'public-ui-robot_dashboard' }],
        iface: ['HTTP/WebSocket UI (', { copy: ':8080' }, '), ROS 2 graph & parameter introspection'],
      },
      {
        part: ['Robot recorder'],
        pkg: [{ code: 'public-tools-robot_recorder' }],
        iface: [{ copy: 'ros2 bag record' }, ' (MCAP/SQLite3) + on-the-fly ', { copy: '/compressed' }, ' JPEG topics'],
      },
      {
        part: ['Robot face'],
        pkg: [{ code: 'public-ui-robot_face' }],
        iface: [
          { copy: '/behaviour_tree/mission_status' },
          ', ',
          { copy: '/behaviour_tree/active_leaf' },
          ', ',
          { copy: '/robot_face/state' },
        ],
      },
    ],
    prev: { label: 'Semantic mapping', href: softwarePaths.semanticMapping },
    next: { label: 'BARN Challenge architecture', href: softwarePaths.barnChallenge },
  },

  {
    href: softwarePaths.barnChallenge,
    navLabel: 'BARN Challenge',
    stack: 'ROS 1 Noetic · ICRA BARN Challenge',
    title: 'BARN Challenge architecture',
    summary:
      "Team Robo's Optuna tuner runs on ROS 1 Noetic. It evaluates move_base planner settings in BARN Gazebo worlds and records the results of each trial.",
    seo: {
      title: 'BARN Challenge Architecture & Optuna Tuner | Team Robo@EEE',
      description:
        'ROS 1 Noetic Optuna hyperparameter tuning for move_base planners in BARN Gazebo worlds, plus Team Robo’s 2024–2026 ICRA BARN navigation stacks.',
    },
    keywords: [
      'barn challenge',
      'icra barn',
      'optuna',
      'ros 1 noetic',
      'move_base',
      'gazebo',
      'planner tuning',
      'dwa',
      'eband',
      'public-nav-optuna_barn',
      'the_barn_challenge_robo',
      'mlda-barn-2025',
      'mlda-barn-2024',
    ],
    breadcrumbs: [
      { label: 'Software', href: softwarePaths.hub },
      { label: 'Architecture', href: softwarePaths.architecture },
      { label: 'BARN Challenge' },
    ],
    toc: [
      { id: 'data-flow', label: 'Tuning workflow' },
      { id: 'reuse-steps', label: 'Reuse the tuner' },
      { id: 'competition-repos', label: 'Competition repositories' },
    ],
    diagramHeading: 'Tuning workflow',
    diagram: {
      cols: 4,
      caption: 'Closed-loop Optuna tuning workflow evaluating move_base planner settings in BARN Gazebo worlds.',
      stages: [
        { title: '1. Study', nodes: [{ label: 'Optuna study', sub: 'run_optuna.py' }] },
        { title: '2. Planner', nodes: [{ label: 'move_base planner', sub: 'DWA / eBand / MPC' }] },
        { title: '3. Simulation', nodes: [{ label: 'BARN worlds in Gazebo' }] },
        { title: '4. Logs', nodes: [{ label: 'CSV and SQLite results', sub: 'optuna-dashboard' }] },
      ],
      arrows: ['dynamic_reconfigure', 'Velocity commands', 'Trial logs'],
      feedback: 'Feedback loop: BARN worlds in Gazebo → Trial metrics → Optuna study',
    },
    steps: {
      heading: 'Reuse the tuner',
      items: [
        [
          'Build the benchmark in a ROS 1 Noetic workspace. ',
          {
            link: {
              label: 'BARN benchmark repository ↗',
              href: 'https://github.com/Daffan/the-barn-challenge',
              external: true,
            },
          },
        ],
        [
          'Define the planner’s dynamically reconfigurable parameters and the worlds to test in a YAML file under ',
          { code: 'configs/' },
          '. Start with an example such as ',
          { code: 'dwa.yaml' },
          ' or ',
          { code: 'eband.yaml' },
          '.',
        ],
        [
          'Run ',
          { code: 'run_optuna.py' },
          ' with your launch file, study name, and YAML config. Review the CSV results or open the SQLite study in ',
          { code: 'optuna-dashboard' },
          '.',
        ],
      ],
      cta: { label: 'Optuna tuning repository', repo: 'public-nav-optuna_barn' },
    },
    // Newest first (2026 → 2025 → 2024)
    competitionRepos: [
      {
        year: 'ICRA 2026',
        title: '2026 BARN Challenge',
        repo: 'the_barn_challenge_robo',
        description: "Team Robo's official ICRA 2026 BARN Challenge navigation stack and evaluation setup.",
      },
      {
        year: 'ICRA 2025',
        title: '2025 BARN Challenge',
        repo: 'mlda-barn-2025',
        description: "Team Robo's official ICRA 2025 BARN Challenge navigation stack and evaluation setup.",
      },
      {
        year: 'ICRA 2024',
        title: '2024 BARN Challenge',
        repo: 'mlda-barn-2024',
        description: "Team Robo's official ICRA 2024 BARN Challenge navigation stack and evaluation setup.",
      },
    ],
    prev: { label: 'RoboCup@Home architecture', href: softwarePaths.robocupHome },
  },
]

// Navigation / search / breadcrumb metadata for all subpages under /technology/software
export const softwareSubpageLinks = [
  { label: 'Repositories', href: softwarePaths.repositories },
  { label: 'Architecture', href: softwarePaths.architecture },
  ...softwareGuides.map((guide) => ({ label: guide.navLabel, href: guide.href })),
]

export const softwareSubpageSeo: Record<string, PageSeo> = {
  [softwarePaths.repositories]: {
    title: 'Open-Source Repositories | Team Robo@EEE',
    description:
      'Browse all 25 open-source robotics repositories from NTU’s Team Robo@EEE across audio, perception, manipulation, mapping, operator tools, and ICRA BARN.',
  },
  [softwarePaths.architecture]: {
    title: 'Software Architecture Guides | Team Robo@EEE',
    description:
      'System architecture guides and ROS interfaces for Team Robo@EEE’s RoboCup@Home (ROS 2 Humble) and ICRA BARN Challenge (ROS 1 Noetic) software stacks.',
  },
  ...Object.fromEntries(softwareGuides.map((guide) => [guide.href, guide.seo])),
}
