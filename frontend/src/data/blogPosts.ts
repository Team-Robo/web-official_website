import jackalPhoto from '../assets/competitions/track-1-right-top.webp'
import wristView from '../assets/home/perceive-wrist.webp'
import handoverPhoto from '../assets/home/handover.webp'
import graspingPipeline from '../assets/blog/grasping-pipeline.webp'
import cabinetView from '../assets/blog/robocup-cabinet.webp'
import semanticMap from '../assets/blog/robocup-semantic-map.webp'
import { barnPaperUrl, barnResultsUrl, githubRepo } from './links'

export const blogPaths = {
  navigation: '/blog/autonomous-navigation',
  grasping: '/blog/robot-grasping',
  robocupHome: '/blog/robocup-home-system',
} as const

type ArticleImage = { src: string; alt: string; width: number; height: number; caption: string }

type ArticleSection = {
  title: string
  paragraphs: string[]
  steps?: { title: string; text: string }[]
  table?: { caption: string; columns: string[]; rows: string[][] }
  figure?: ArticleImage
}

type ArticleSource = { label: string; href: string }

export type BlogPost = {
  href: (typeof blogPaths)[keyof typeof blogPaths]
  topic: string
  title: string
  summary: string
  published: string
  photo: ArticleImage
  sections: ArticleSection[]
  sources: ArticleSource[]
  seo: { title: string; description: string }
}

const teamPaper = { label: 'Team Robo@EEE’s RoboCup@Home 2027 Team Description Paper (PDF)', href: '/papers/teamrobontu_robocup_home2027.pdf' }

export const blogPosts: BlogPost[] = [
  {
    href: blogPaths.navigation,
    topic: 'Autonomous Navigation',
    title: 'Autonomous Navigation in Tight Spaces',
    summary:
      'A gap can be wide enough to drive through and still be too tight for a turn. Here’s how we taught a Clearpath Jackal to look ahead, slow down and back out at the BARN Challenge.',
    published: '2026-12-26',
    photo: {
      src: jackalPhoto,
      alt: 'A yellow Clearpath Jackal facing a corridor between cardboard boxes at the BARN Challenge',
      width: 1280,
      height: 852,
      caption: 'A Clearpath Jackal at the entrance to a cardboard obstacle course. Teams compete on the same robot platform.',
    },
    sections: [
      {
        title: 'The corner is the test',
        paragraphs: [
          'Picture a yellow Jackal at the entrance to a corridor made of cardboard boxes. From above, you can draw a line through the gap. Now imagine steering around the first corner. The front of the robot starts to swing towards the opening while the back is still next to the wall. Both ends have to clear the boxes.',
          'That is the problem behind the Benchmark Autonomous Robot Navigation challenge, or BARN, held at the IEEE International Conference on Robotics and Automation (ICRA). Teams qualify in simulation, and finalists run physical courses on a Clearpath Jackal. At the 2026 finals, the organisers used about 200 cardboard boxes to build three courses in Vienna.',
          'The gap between a computer-generated route and an actual drive is a question of timing. A planner can identify the opening several metres away. The controller has to decide when there is room to turn, how fast it can go and what to do when the first plan leads into a dead end.',
        ],
      },
      {
        title: 'Why we plan in short bursts',
        paragraphs: [
          'Our 2024 entry used model predictive control (MPC). At each update, the controller predicts a short stretch of movement and picks a sequence of commands that follows the route while respecting its limits. It applies the first command and plans again using the next observation. That lets it correct small errors before they build up over a whole turn.',
          'The ROS move_base stack supplied the route, and CasADi helped solve the short-horizon control problem. We used several modes so the same controller could behave differently in clear space and near a wall. The obstacle modes used distance thresholds of 1 metre and 0.5 metres, with tighter limits close to the boxes.',
          'We also gave the Jackal a reversing mode. Near a wall, if the route pointed more than 90 degrees away from where it was facing, the controller could back towards the previous opening. That lets the robot turn where there is space to swing its corners.',
        ],
      },
      {
        title: 'What changed in Vienna',
        paragraphs: [
          'In 2026, we used nonlinear MPC with the acados solver. It looked two seconds ahead in 20 steps. At each point in the prediction, it considered the nearest stationary obstacles to the left and right. That made the clearance around the robot part of the steering decision throughout the planned motion.',
          'We also built the controller to handle moving obstacles. Repeated LiDAR scans let it estimate the positions and velocities of up to ten moving obstacles over the same horizon. The controller could plan to pass behind a faster object or reverse when there was too little room. The Vienna finals used stationary obstacles, so our placing there measures performance on those courses.',
        ],
      },
      {
        title: 'What the runs told us',
        paragraphs: [
          'In Vienna, our simulation score was 0.4515 out of 0.5. In the timed physical finals we completed three of nine scoring runs. The most difficult course stopped every one of our timed attempts in both Vienna and Yokohama. A strong simulation result gives us a starting point for testing on hardware, where sensor readings, wheel motion and tight clearances interact.',
          'When we watch a run back, one question is especially useful. At which point did the robot run out of room to recover? The answer might lie several commands before the box it touched. Measuring clearance during the turn, then repeating it from a slightly different starting pose, can reveal where the controller needs more margin.',
        ],
        table: {
          caption: 'Results from the organisers. The physical finals reports list us as MLDA_EEE in 2024 and Team Robo in 2026.',
          columns: ['Year', 'Venue', 'Result', 'Successful scoring runs'],
          rows: [
            ['2024', 'Yokohama, Japan', '2nd in the physical finals', '5 of 9'],
            ['2025', 'Atlanta, USA', 'Finalist, 10th in simulation', '—'],
            ['2026', 'Vienna, Austria', '3rd in the physical finals', '3 of 9'],
          ],
        },
      },
    ],
    sources: [
      { label: 'ICRA 2026 BARN Challenge report (PDF)', href: barnPaperUrl(2026) },
      { label: 'ICRA 2025 BARN Challenge leaderboard', href: barnResultsUrl(2025) },
      { label: 'ICRA 2024 BARN Challenge report (PDF)', href: barnPaperUrl(2024) },
      { label: '2026 nonlinear MPC code', href: githubRepo('core-mode_switching_mpc_2026') },
      { label: '2024 navigation code', href: githubRepo('mlda-barn-2024') },
    ],
    seo: {
      title: 'Autonomous Navigation for the BARN Challenge | Team Robo@EEE',
      description:
        'See how NTU’s Team Robo@EEE used model predictive control to steer a Clearpath Jackal through tight spaces at the ICRA BARN Challenge.',
    },
  },
  {
    href: blogPaths.grasping,
    topic: 'Robot Grasping',
    title: 'Teaching a Robot to Grasp New Objects',
    summary:
      'From the robot’s wrist camera, an apple is surrounded by bowls, a cup and cutlery. Here’s how we turn that crowded view into a grasp the arm can actually reach.',
    published: '2026-12-26',
    photo: {
      src: wristView,
      alt: 'A red robot gripper approaches an apple beside cups, bowls and cutlery in a wrist-camera view',
      width: 1280,
      height: 720,
      caption: 'A frame from our wrist camera during a lab pick-and-place run. The gripper needs enough room to approach and close around the apple.',
    },
    sections: [
      {
        title: 'Spotting the apple is the easy part',
        paragraphs: [
          'From the robot’s head camera, the apple is one of several objects on the table. The camera measures the surface facing it, while the apple itself hides the far side. That hidden space matters when the fingers close or the wrist moves past a bowl.',
          'Our RoboCup@Home system estimates the hidden surface from the first view, then takes one close-up with the wrist camera. It builds the geometry for planning on the fly, starting with the camera images and the object’s name.',
        ],
      },
      {
        title: 'From a word to a rough shape',
        paragraphs: [
          'The task starts with a name such as “apple”. SAM 3 marks its pixels in the head camera’s colour image. F2G-Pose uses that outline together with the depth readings to estimate the apple’s position, orientation, size and hidden surface. The first pass also gives the wrist camera a rough picture of the clutter it has to avoid.',
        ],
      },
      {
        title: 'One closer look from the wrist',
        paragraphs: [
          'The arm chooses a close viewpoint it can reach while avoiding the detected obstacles. It can change the angle of approach and rotate the camera around its viewing axis. That rotation can make a useful view reachable when the arm has little room to manoeuvre.',
          'At close range, we shrink the object outline slightly to get a more reliable set of target pixels. Depth samples near the boundary might belong to the apple, the tabletop or a neighbouring object, so we mark them as uncertain. We combine the measured points with the estimated back surface in one 3D point cloud and carry the uncertainty into the collision checks.',
        ],
      },
      {
        title: 'How we choose where to put the fingers',
        paragraphs: [
          'A grasp specifies where the gripper goes and how it is angled in 3D. For this apple, a side grip and a diagonal grip would give the fingers different amounts of clearance. GraspGenX proposes several poses using the geometry of our gripper and the fused point cloud.',
        ],
        steps: [
          { title: 'Filter the grips', text: 'We discard poses that exceed the gripper opening, lack contact on opposing sides or intersect obstacles or uncertain points. We suppress near-duplicate poses so the remaining candidates include distinct ways to reach in.' },
          { title: 'Check both arm poses', text: 'We solve for the arm’s joint angles at the grasp and at a point a short distance back along the approach. A usable option needs room for the arm to get into position and for the fingers to close.' },
          { title: 'Plan the pick and lift', text: 'MoveIt Task Constructor plans the approach and a straight insertion before the fingers close. It then models the apple as attached to the gripper and checks the vertical lift with the apple included.' },
        ],
        figure: {
          src: graspingPipeline,
          alt: 'Grasping pipeline showing the camera views of an apple, its estimated point cloud, candidate grips and the planned arm motion',
          width: 2400,
          height: 1459,
          caption: 'The apple pick from start to finish in Figure 4 of our Team Description Paper. The highlighted blocks show the parts our team developed.',
        },
      },
      {
        title: 'Where a closer view still falls short',
        paragraphs: [
          'Reflective objects can still leave holes or noisy readings in the depth image. The extra view improves detail where the sensor can measure it, and reliable grasping on reflective surfaces remains an open problem in our team paper.',
          'The linked ROS 2 Humble workspace documents the supported grippers, grasp models and model downloads for trying the pipeline.',
        ],
      },
    ],
    sources: [
      teamPaper,
      { label: 'Team Robo@EEE grasping workspace', href: githubRepo('public-core-grasp') },
      { label: 'F2G-Pose for ROS 2', href: githubRepo('public-manip-f2g_pose_ros2') },
      { label: 'SAM 3 segmenter for ROS 2', href: githubRepo('public-perc-sam_segmenter') },
      { label: 'Galaxea R1 manipulation code', href: githubRepo('public-manip-R1') },
    ],
    seo: {
      title: '6-DoF Robot Grasping with ROS 2 and SAM 3 | Team Robo@EEE',
      description:
        'See how NTU’s Team Robo@EEE uses a wrist camera, SAM 3, F2G-Pose and GraspGenX to plan six-degree-of-freedom grasps for new objects.',
    },
  },
  {
    href: blogPaths.robocupHome,
    topic: 'RoboCup@Home',
    title: 'How Our RoboCup@Home Robot Works',
    summary:
      'When a guest asks for an apple, our Galaxea R1 has to remember who asked, find the table and make the pick. A behaviour tree ties those skills together and gives the robot a way to recover.',
    published: '2026-12-26',
    photo: {
      src: handoverPhoto,
      alt: 'A Galaxea R1 holds out a red apple in its gripper towards a person at a lab table',
      width: 1200,
      height: 900,
      caption: 'Our Galaxea R1 during a lab handover for RoboCup@Home. Fetching the apple is one part of bringing it back to the right person.',
    },
    sections: [
      {
        title: 'What happens after “bring me an apple”',
        paragraphs: [
          'At our lab table, a red apple makes a good test. The robot has to reach through clutter, lift the apple and bring it back to the person who asked. We developed this system at NTU Singapore for the 2027 RoboCup@Home Open Platform League, our first entry in the competition.',
        ],
        steps: [
          { title: 'Listen and remember', text: 'Whisper transcribes the request onboard. In the system described in our team paper, Qwen3-8B parses the words into a task command. The robot associates the request with the guest.' },
          { title: 'Go to the table', text: 'The robot looks up where to search in its semantic map and sends Nav2 to the table.' },
          { title: 'Pick it up and return', text: 'The cameras locate the apple in the current scene. The arm plans and executes the grasp, and the robot returns to the guest for the handover.' },
        ],
      },
      {
        title: 'Giving the task a way to recover',
        paragraphs: [
          'We write the task as a behaviour tree on ROS 2. Each step calls a skill and uses its result to choose the next action. Once navigation reports that the robot reached the table, perception can search for the apple. A missed detection can trigger another scan or a question for the guest.',
          'The same structure lets us test skills individually and reuse a sequence, such as greeting and seating guests, in several tasks. Speech also has its own queue. An urgent alert can interrupt a reply spoken by Piper, and the robot can resume that reply afterwards.',
        ],
      },
      {
        title: 'How “the table” becomes a destination',
        paragraphs: [
          'A room model labels furniture, doors and windows. The robot also has an occupancy map of the room that it uses to navigate. Matching a few wall corners lets us rotate, scale and shift the room model into the navigation map. Now the footprint of each table or sofa is in coordinates that Nav2 can use.',
          'As the robot drives, LiDAR updates its view of nearby obstacles, and wheel and inertial measurements help it estimate its motion. The table in the map gives it a place to look. The camera view at the table gives the grasping system the apple’s current position.',
        ],
        figure: {
          src: semanticMap,
          alt: 'An occupancy map with coloured outlines labelling tables, sofas, doors, windows and storage',
          width: 1600,
          height: 806,
          caption: 'Figure 2 of our Team Description Paper shows the labelled room model aligned to the robot’s map.',
        },
      },
      {
        title: 'Returning to the right person',
        paragraphs: [
          'When the robot recognises an enrolled guest’s face, it associates the name with the body it is tracking. The body track can keep following the guest’s movement after they turn away. Their estimated 3D position and walking speed also feed the navigation module that follows people.',
          'Confidence in the name decays over ten seconds without a new face observation. When two people overlap closely in the camera view, the robot halves both confidence scores and pauses reassignment for two seconds. Seeing a face again can correct the assignment. Longer occlusions remain a challenge.',
        ],
      },
      {
        title: 'How the robot checks whether a seat is free',
        paragraphs: [
          'The robot maps individual places on a sofa and remembers their positions in 3D when a person or bag hides one. Before offering a seat, it looks for visible evidence of an empty seating surface. That lets it guide a guest to an available place on a partly occupied sofa.',
        ],
      },
      {
        title: 'Where does a spice jar belong?',
        paragraphs: [
          'Tidying adds another kind of decision. From an angled depth-camera view, our cabinet module estimates the shelves and dividers, then records what sits in each section and where there is room. In the paper’s example, the upper-right group contains snacks and the lower-right group contains pantry items.',
          'A familiar snack can match by category. An item outside the known list, such as a spice jar, can be compared with the shelf groups by appearance and meaning. A small vision-language model helps resolve close choices. If the item fits none of the groups, the robot can use an empty section and explain that choice aloud.',
        ],
        figure: {
          src: cabinetView,
          alt: 'Two shelves divided into four sections, with snacks at upper right, pantry items at lower right and an empty region marked blue at lower left',
          width: 771,
          height: 608,
          caption: 'The cabinet example in Figure 3 of our Team Description Paper. The blue lower-left section is available for items that fit none of the existing groups.',
        },
      },
      {
        title: 'Two platforms for the same set of skills',
        paragraphs: [
          'The Galaxea R1 is our development platform. We’re also building a mobile robot with two OpenArm arms and a mecanum base. The ROS 2 architecture is designed to support both platforms, and the competition choice depends on integration and reliability.',
        ],
        table: {
          caption: 'Platforms described in the RoboCup@Home 2027 Team Description Paper.',
          columns: ['Component', 'Galaxea R1', 'In-house robot'],
          rows: [
            ['Base', 'Three steerable wheels', 'Four mecanum wheels'],
            ['Arms', 'Two 6-degree-of-freedom arms', 'Two 7-degree-of-freedom OpenArm v1 arms'],
            ['Computer', 'NVIDIA Jetson AGX Orin', 'NVIDIA Jetson AGX Orin'],
            ['LiDAR', 'Livox Mid-360', 'Slamtec RPLIDAR S3'],
            ['Software', 'ROS 2 Humble', 'ROS 2 Humble'],
          ],
        },
      },
    ],
    sources: [
      teamPaper,
      { label: 'RoboCup@Home 2027 Open Platform League', href: 'https://athome.robocup.org/call-for-participation-robocuphome-2027/' },
      { label: 'Person identity fusion code', href: githubRepo('public-perc-person_identity') },
      { label: 'Seat detection code', href: githubRepo('public-perc-seating_detection') },
      { label: 'Cabinet perception code', href: githubRepo('public-perc-cabinet_perception') },
    ],
    seo: {
      title: 'How Our RoboCup@Home Robot Works | Team Robo@EEE, NTU',
      description:
        'Follow a request for an apple through NTU’s RoboCup@Home robot, from onboard speech and person tracking to ROS 2 navigation, grasping and handover.',
    },
  },
]

export const blogArticleLinks = blogPosts.map(({ href, title }) => ({ href, label: title }))
