import jackalPhoto from '../assets/competitions/track-1-right-top.webp'
import wristView from '../assets/home/perceive-wrist.webp'
import handoverPhoto from '../assets/home/handover.webp'
import { barnPaperUrl, barnResultsUrl, githubRepo, softwarePortalUrl } from './links'

// Technology → the three technical guides, each drawn by pages/GuidePage.tsx. They say only what our papers, code and
// the BARN organisers' reports say; `sources` lists where each fact comes from. To add a guide, add an entry here,
// a link in navLinks (site.ts) and its keywords in searchIndex.ts.
export type GuideSection = {
  title: string
  text?: string[]
  /** Numbered steps, in order */
  steps?: { title: string; text: string }[]
  table?: { caption: string; head: string[]; rows: string[][] }
}
export type GuideLink = { label: string; href: string }
export type Guide = {
  href: string
  title: string
  /** The page's answer in a few sentences, under the title */
  summary: string
  /** Date first published, YYYY-MM-DD */
  published: string
  photo: { src: string; alt: string; width: number; height: number; caption: string }
  sections: GuideSection[]
  sources: GuideLink[]
  related: GuideLink[]
  seo: { title: string; description: string }
}

const TDP: GuideLink = { label: 'Robo@EEE 2027 Team Description Paper (PDF)', href: '/papers/teamrobontu_robocup_home2027.pdf' }

export const guides: Guide[] = [
  {
    href: '/technology/autonomous-navigation',
    title: 'Autonomous Navigation in Tight Spaces',
    summary:
      'For the ICRA BARN Challenge, we use model predictive control (MPC) to steer a Clearpath Jackal through gaps only centimetres wider than the robot. It took our team to 2nd place in 2024 and 3rd in 2026.',
    published: '2026-12-26',
    photo: {
      src: jackalPhoto,
      alt: 'A Clearpath Jackal robot at the BARN Challenge',
      width: 1280,
      height: 852,
      caption: 'The Clearpath Jackal, the robot every BARN Challenge team drives.',
    },
    sections: [
      {
        title: 'What the BARN Challenge Tests',
        text: [
          'BARN stands for Benchmark Autonomous Robot Navigation. Every team gets the same robot, and its software has to cross an obstacle course without touching anything. Teams qualify in simulation, then the best ones race on real courses at ICRA, the IEEE robotics conference.',
          'At the 2026 finals, 200 cardboard boxes made up three courses. Each had one clear way through, with a few centimetres to spare on either side.',
        ],
      },
      {
        title: 'Our Results',
        table: {
          caption: 'Physical finals: successful runs out of the nine that count. We raced as MLDA Robo; the organisers’ tables list us as MLDA_EEE in 2024 and Team Robo in 2026.',
          head: ['Year', 'Where', 'Result', 'Successful runs'],
          rows: [
            ['2026', 'Vienna', '3rd', '3 of 9'],
            ['2025', 'Atlanta', 'Finalist, 10th in simulation', '–'],
            ['2024', 'Yokohama', '2nd', '5 of 9'],
          ],
        },
      },
      {
        title: '2024: One Controller, Several Modes',
        text: [
          'Model predictive control plans a short stretch of movement, follows the first moment of it, then plans again. Ours followed the route from ROS move_base and solved each plan with CasADi.',
          'One setting could not suit every situation, so the controller switched between modes. Each uses the same maths with different limits and starting points.',
        ],
        steps: [
          { title: 'Safe', text: 'Nothing is close, so the robot drives fast.' },
          { title: 'Obstacle present', text: 'Something is detected 1 m away.' },
          { title: 'Close obstacle', text: 'Something is detected 0.5 m away.' },
          {
            title: 'Reversing',
            text: 'The route points more than 90° away from where the robot faces, usually at a dead end. It backs out instead of spinning on the spot, which could clip a wall.',
          },
        ],
      },
      {
        title: '2026: Planning for Things That Move',
        text: [
          'For 2026 we built a nonlinear MPC (NMPC) that handles still and moving obstacles together. The organisers’ report notes that ours was the only team that explicitly designed for moving obstacles.',
          'The planner looks 2 seconds ahead in 20 steps of 0.1 seconds, and is solved with acados.',
        ],
        steps: [
          { title: 'Find the walls', text: 'At each step, it picks the closest still obstacles on the left and right.' },
          { title: 'Track what moves', text: 'Laser scans follow up to ten moving obstacles, estimating where each is and how fast it is going.' },
          { title: 'Look ahead', text: 'Each one’s path is predicted over the same 2 seconds.' },
          { title: 'Go behind, or back up', text: 'If an obstacle is moving faster than the robot, it passes behind. If there isn’t room to go around, it reverses.' },
        ],
      },
      {
        title: 'What We Learned',
        text: [
          'Simulation is only half the job. In 2026 we scored 0.4515 in simulation, against a maximum of 0.5, but finished 3 of 9 runs on the real courses. None of our timed runs cleared the third and hardest course, in 2024 or 2026.',
        ],
      },
    ],
    sources: [
      { label: 'Fifth BARN Challenge report, ICRA 2026 (PDF)', href: barnPaperUrl(2026) },
      { label: 'Third BARN Challenge report, ICRA 2024 (PDF)', href: barnPaperUrl(2024) },
      { label: 'BARN Challenge 2025 results', href: barnResultsUrl(2025) },
      { label: 'Code: 2026 mode-switching MPC', href: githubRepo('core-mode_switching_mpc_2026') },
      { label: 'Code: 2024 entry', href: githubRepo('mlda-barn-2024') },
    ],
    related: [
      { label: 'ICRA BARN 2026', href: '/competitions/icra-barn-2026' },
      { label: 'Publications', href: '/publications' },
      { label: 'Our RoboCup@Home robot', href: '/technology/robocup-home-system' },
    ],
    seo: {
      title: 'Autonomous Navigation for the BARN Challenge | Team Robo@EEE',
      description:
        'How NTU’s Team Robo@EEE used mode-switching MPC and nonlinear MPC to place 2nd (2024) and 3rd (2026) in the ICRA BARN Challenge, with code.',
    },
  },
  {
    href: '/technology/robocup-home-system',
    title: 'How Our RoboCup@Home Robot Works',
    summary:
      'Our robot turns a spoken request, such as “bring me an apple”, into a series of actions. Behaviour trees on ROS 2 connect speech, vision, navigation and grasping, and retry when a step fails.',
    published: '2026-12-26',
    photo: {
      src: handoverPhoto,
      alt: 'The Galaxea R1 robot holding out an apple to a person standing at a table',
      width: 1200,
      height: 900,
      caption: 'The Galaxea R1 handing over an apple in our lab.',
    },
    sections: [
      {
        title: 'From a Request to an Apple',
        text: ['Each task is a behaviour tree: a plan that calls one skill after another and knows what to do if one fails. Here is “bring me an apple”.'],
        steps: [
          { title: 'Listen', text: 'Whisper turns speech into text on the robot itself, and the Qwen3-8B language model turns the text into a command.' },
          { title: 'Remember who asked', text: 'The robot links the request to that person, so it knows who to come back to.' },
          { title: 'Look it up and go', text: 'A map of the room’s furniture says where to look. Nav2 plans the way there.' },
          { title: 'Pick it up', text: 'The robot finds the apple, plans a grasp and lifts it.' },
          { title: 'Bring it back', text: 'It returns to the person and hands it over. If any step fails, it looks again or asks.' },
        ],
      },
      {
        title: 'Knowing Who Is Who',
        text: [
          'A face is the surest way to tell people apart, but guests turn away. We match each recognised face to a body being tracked, so the robot still knows who it is following from behind.',
          'It also knows when to doubt itself. Its confidence fades over 10 seconds until it sees the face again. When two people overlap too closely, it stops reassigning names for 2 seconds so it doesn’t swap them.',
        ],
      },
      {
        title: 'Finding a Free Seat',
        text: [
          'The robot keeps a 3D map of the seats it has seen, even when people or bags cover them. It calls a seat free only when it can see the empty surface. Not spotting anyone isn’t enough.',
        ],
      },
      {
        title: 'Putting Things Where They Belong',
        text: [
          'When tidying, the robot reads a cabinet’s shelves and free space from its depth camera. It then compares the object in its hand with what is on each shelf, and places it beside similar things.',
          'It isn’t limited to a fixed list of objects. If nothing on the shelves is similar, it uses an empty space and says why.',
        ],
      },
      {
        title: 'The Robots',
        table: {
          caption: 'The same software is designed to run on both robots. From our 2027 Team Description Paper.',
          head: ['', 'Galaxea R1 (primary)', 'Our own robot (backup)'],
          rows: [
            ['Base', 'Three steerable wheels, moves in any direction', 'Four mecanum wheels, moves in any direction'],
            ['Arms', 'Two, 6 degrees of freedom', 'Two OpenArm v1, 7 degrees of freedom'],
            ['Computer', 'NVIDIA Jetson AGX Orin', 'NVIDIA Jetson AGX Orin'],
            ['LiDAR', 'Livox Mid-360', 'Slamtec RPLIDAR S3'],
            ['Software', 'ROS 2 Humble', 'ROS 2 Humble'],
          ],
        },
      },
    ],
    sources: [
      TDP,
      { label: 'Software release portal', href: softwarePortalUrl },
      { label: 'Code: person identity', href: githubRepo('public-perc-person_identity') },
      { label: 'Code: seat detection', href: githubRepo('public-perc-seating_detection') },
      { label: 'Code: cabinet perception', href: githubRepo('public-perc-cabinet_perception') },
    ],
    related: [
      { label: 'RoboCup@Home 2027', href: '/competitions/robocup-home-2027' },
      { label: 'How it grasps objects', href: '/technology/robot-grasping' },
      { label: 'Our robots in 3D', href: '/technology/hardware' },
    ],
    seo: {
      title: 'How Our RoboCup@Home Robot Works | Team Robo@EEE, NTU',
      description:
        'Inside the RoboCup@Home 2027 robot from NTU’s Team Robo@EEE: ROS 2 behaviour trees linking speech, person tracking, Nav2 navigation and grasping.',
    },
  },
  {
    href: '/technology/robot-grasping',
    title: 'Teaching a Robot to Grasp New Objects',
    summary:
      'Name an object, and our robot finds it, works out its full 3D shape and plans a 6-DoF grasp: where the gripper goes and at what angle. It doesn’t need a 3D model of the object beforehand.',
    published: '2026-12-26',
    photo: {
      src: wristView,
      alt: 'An apple on a table seen from the robot’s wrist camera',
      width: 1280,
      height: 720,
      caption: 'What the wrist camera sees before a grasp, from one of our pick-and-place runs.',
    },
    sections: [
      {
        title: 'Why Grasping Is Hard',
        text: [
          'A camera only sees the front of an object. Seen from far away, its depth reading is noisy too. A grasp planned from that one view can hit a side the robot never saw.',
          'Other methods avoid this with a ready-made 3D model of every object, or by moving the camera all around it, which takes time. We estimate the hidden side, then take one closer look.',
        ],
      },
      {
        title: 'From a Word to a Grasp',
        steps: [
          { title: 'Find it', text: 'SAM 3 takes the object’s name and marks it in the head camera’s picture.' },
          { title: 'Fill in the back', text: 'F2G-Pose estimates the object’s position, size and hidden surface, and what stands around it.' },
          { title: 'Look closer', text: 'The wrist camera moves in along a view planned to avoid those obstacles.' },
          { title: 'Join the views', text: 'The close-up and the estimated back become one 3D shape. Points that could belong to something else are marked as uncertain.' },
          { title: 'Suggest grasps', text: 'GraspGenX, a diffusion model that knows the shape of our gripper, proposes many 6-DoF grasps.' },
          { title: 'Drop the bad ones', text: 'Out go grasps that are too wide, don’t hold from two opposite sides, or would hit an obstacle.' },
          { title: 'Check the arm can do it', text: 'The robot must be able to reach both the grasp and a point just before it. MoveIt Task Constructor then plans the approach, the grip and the lift.' },
        ],
      },
      {
        title: 'Try It Yourself',
        text: [
          'The pipeline is open source, for ROS 2 Humble. Our grasping workspace supports the grippers on both our robots, and can use either GraspGenX or AnyGrasp to suggest grasps. Some models need their own downloads or licences, which its README explains.',
        ],
      },
      {
        title: 'What’s Next',
        text: ['Shiny objects are still difficult, because they confuse depth cameras. They are on our list for future work.'],
      },
    ],
    sources: [
      TDP,
      { label: 'Code: grasping workspace', href: githubRepo('public-core-grasp') },
      { label: 'Code: F2G-Pose for ROS 2', href: githubRepo('public-manip-f2g_pose_ros2') },
      { label: 'Code: SAM 3 for ROS 2', href: githubRepo('public-perc-sam_segmenter') },
      { label: 'Code: Galaxea R1 manipulation', href: githubRepo('public-manip-R1') },
    ],
    related: [
      { label: 'Our RoboCup@Home robot', href: '/technology/robocup-home-system' },
      { label: 'Open-source software', href: '/technology/software' },
      { label: 'Navigation in tight spaces', href: '/technology/autonomous-navigation' },
    ],
    seo: {
      title: '6-DoF Robot Grasping with ROS 2 and SAM 3 | Team Robo@EEE',
      description:
        'How NTU’s Team Robo@EEE plans 6-DoF grasps for objects named in plain words, using SAM 3, F2G-Pose, GraspGenX and MoveIt. Open source, ROS 2.',
    },
  },
]
