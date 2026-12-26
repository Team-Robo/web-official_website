import barn2024Arena from '../assets/competitions/barn-2024-arena.webp'
import barn2024Gundam from '../assets/competitions/barn-2024-gundam.webp'
import barn2024Lab from '../assets/competitions/barn-2024-lab.webp'
import barn2024Organisers from '../assets/competitions/barn-2024-organisers.webp'
import barn2024TeamPhoto from '../assets/competitions/icra-barn-2024-team.webp'
import barn2026TeamPhoto from '../assets/competitions/icra-barn-2026-team.webp'
import robocupTeamPhoto from '../assets/competitions/robocup-home-team.webp'
import inhouseRobotRender from '../assets/about/inhouse-robot.webp'
import barn2026Stage from '../assets/competitions/barn-2026-stage.webp'
import applePhoto from '../assets/home/r1-apple.webp'
import inhouseLinePhoto from '../assets/news/inhouse-line.webp'
import setsOffPhoto from '../assets/news/r1-sets-off.webp'
import {
  barnChallengeUrl,
  barnPaperUrl,
  barnResultsUrl,
  githubOrgUrl,
  githubRepo,
  instagramHandle,
  instagramUrl,
  linkedinUrl,
  mailTeam,
  softwarePortalUrl,
  softwareRepositoriesUrl,
  teamEmail,
  youtubeUrl,
} from './links'

// `children` = dropdown under the link in the header
export type NavLink = { label: string; href: string; children?: NavLink[] }

// "Team and Contact" on an event page: one card per group (Principal Investigator, Team Leaders and Contact), each
// listing its people with their role, email (a mailto link) and profile links (shown as icons)
export type EventPerson = { name: string; role?: string; email?: string; github?: string; linkedin?: string; website?: string; researchGroup?: string }
export type EventContactGroup = { title: string; people: EventPerson[] }

// One page per competition, listed in the header's "Competitions" dropdown (newest first).
// `comingSoon` shows a placeholder page until the page is written. Otherwise each field adds a section, in this
// order (leave a field out to hide its section):
//   `details`       one line under the title (league · dates · place)
//   `overview`      paragraphs under the title
//   `teamPhoto`     a photo of the team, beside the title and text (`width`/`height`: the file's size in pixels)
//   `photos`        three more photos, the first one large; `credit` names the photographer (with a link) if they ask for it
//   `robots`        "Meet Our Robot": robots by their name in `platforms`, with buttons to switch between them (3D
//                   model…); `description` replaces the Technology page's description on this page only
//   `video`         a YouTube video: `url` = any YouTube link (Share link or embed link)
//   `paper`         the Team Description Paper: `url` = the PDF, e.g. put it in frontend/public/papers/ and set
//                   url: '/papers/teamrobontu_robocup_home2027.pdf'. Without `url` the button shows, disabled, as "PDF coming soon"
//   `softwarePortal` true shows the link to the software release portal (softwarePortal, further down)
//   `results`       a link to the official results (organisers' leaderboard), with a line of text, under the title
//   `code`          the team's software release for that year on GitHub, a button next to the results
//   `report`        the organisers' paper on that year's competition: a "Read the Paper" section
//   `contacts`      "Team and Contact": principal investigators, team leader, contact people, plus a link to the Team page
export type EventPhoto = { src: string; alt: string }
export type PhotoCredit = { name: string; url: string; license: string; licenseUrl: string }

// Photos from Than Duc Huy's post on the 2024 team. Its licence allows reuse as long as the author is credited, so keep
// the credit wherever they appear.
export const barn2024Credit: PhotoCredit = {
  name: 'Than Duc Huy',
  url: 'https://than-duc-huy.github.io/posts/mlda-robo/',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
}

export type CompetitionEvent = {
  name: string
  href: string
  /** Title and description for search engines (see data/seo.ts) */
  seo: { title: string; description: string }
  /** The guides that explain our approach (data/guides.ts) */
  guides?: NavLink[]
  comingSoon?: boolean
  details?: string
  overview?: string[]
  teamPhoto?: { src: string; alt: string; width: number; height: number }
  photos?: { title: string; main: EventPhoto; top: EventPhoto; bottom: EventPhoto; credit?: PhotoCredit }
  robots?: { name: string; description?: string }[]
  video?: { url: string; description: string; uploaded: string; duration: string } // from its YouTube page; duration as PT<min>M<s>S
  paper?: { label: string; description: string; url?: string }
  softwarePortal?: boolean
  results?: { url: string; text: string }
  code?: string
  report?: { url: string; description: string }
  contacts?: EventContactGroup[]
}

// Shared text of the IEEE ICRA BARN Challenge pages
const RESULTS_TEXT = 'The full results of the simulation qualifier and the physical finals can be viewed on the official BARN Challenge website.'
const PAPER_TEXT =
  'This paper covers the simulation qualifier and physical finals, including the results, the top teams’ navigation approaches, and lessons from the competition. Our team contributed to it.'

// The RoboCup's dates and place, for search engines: https://athome.robocup.org/call-for-participation-robocuphome-2027/
export const robocupDates = {
  href: '/competitions/robocup-home-2027',
  start: '2027-06-15',
  end: '2027-06-21',
  officialUrl: 'https://athome.robocup.org/',
}

const navigationGuide: NavLink = { label: 'How our navigation works', href: '/technology/autonomous-navigation' }

// In the order of the header's Competitions dropdown: the upcoming competition first, then past ones, newest first
export const competitionEvents: CompetitionEvent[] = [
  {
    name: 'RoboCup@Home 2027',
    href: '/competitions/robocup-home-2027',
    seo: {
      title: 'RoboCup@Home 2027 | Team Robo@EEE, NTU Singapore',
      description:
        'NTU’s Team Robo@EEE is entering the RoboCup@Home 2027 Open Platform League in Nuremberg. See our robots, qualification video and team description paper.',
    },
    guides: [
      { label: 'How our robot works', href: '/technology/robocup-home-system' },
      { label: 'How it grasps objects', href: '/technology/robot-grasping' },
    ],
    details: 'Open Platform League · 15–21 June 2027 · Nuremberg, Germany',
    overview: [
      'Our first RoboCup. After three years of racing robots through obstacle courses, we’re bringing one home: to greet guests, fetch things and lend a hand.',
    ],
    teamPhoto: {
      src: robocupTeamPhoto,
      alt: 'Team Robo@EEE members standing with the Galaxea R1 robot in the lab',
      width: 1744,
      height: 1126,
    },
    robots: [
      {
        name: 'Galaxea R1',
        description:
          'We develop on the Galaxea R1, a dual-arm robot with an omnidirectional base, head and wrist depth cameras, 360° LiDAR, and an onboard NVIDIA Jetson AGX Orin.',
      },
      {
        name: 'In-House Built Robot',
        description: 'We build our own robot with a four-wheel mecanum base, a lifting torso, and two OpenArm manipulators.',
      },
    ],
    video: {
      url: 'https://youtu.be/DskrnVo0jPc?si=y72OqyJZfqJVg0I4',
      description: 'RoboCup@Home 2027 Qualification Video',
      uploaded: '2026-12-04T20:45:50-08:00',
      duration: 'PT6M27S',
    },
    paper: {
      label: 'Team Description Paper 2027',
      url: '/papers/teamrobontu_robocup_home2027.pdf',
      description:
        'Read about our robot’s design, how its hardware and software work together, and the research behind our RoboCup@Home entry.',
    },
    softwarePortal: true,
    contacts: [
      {
        title: 'Principal Investigator',
        people: [
          {
            name: 'Asst. Prof. Yoonchang Sung',
            linkedin: 'https://www.linkedin.com/in/yoonchangsung',
            website: 'https://yoonchangsung.com/',
            researchGroup: 'https://algrobogroup.github.io/',
          },
          {
            name: 'Asst. Prof. Ziwei Wang',
            linkedin: 'https://www.linkedin.com/in/ziwei-wang-752a43325',
            website: 'https://ziweiwangthu.github.io/',
            researchGroup: 'https://pine-lab-ntu.github.io/',
          },
        ],
      },
      {
        title: 'Team Leaders and Contact',
        people: [
          {
            name: 'Ong Dun Yan',
            role: 'Team Lead',
            email: 'ONGD0017@e.ntu.edu.sg',
            github: 'https://github.com/dunyanong',
            linkedin: 'https://www.linkedin.com/in/dunyan',
          },
          {
            name: 'Hu Ming Jie',
            role: 'Deputy Team Lead',
            email: 'MHU005@e.ntu.edu.sg',
            github: 'https://github.com/humjie',
            linkedin: 'https://www.linkedin.com/in/humingjie',
          },
        ],
      },
    ],
  },
  {
    name: 'ICRA BARN 2026',
    href: '/competitions/icra-barn-2026',
    seo: {
      title: '3rd Place, ICRA BARN Challenge 2026 | Team Robo@EEE, NTU',
      description:
        'NTU’s MLDA Robo, now Team Robo@EEE, placed 3rd in the physical finals of the ICRA 2026 BARN Challenge in Vienna. Results, paper and code.',
    },
    guides: [navigationGuide],
    teamPhoto: {
      src: barn2026TeamPhoto,
      alt: 'The MLDA Robo team on stage at the ICRA 2026 competitions award ceremony in Vienna, under the slide announcing third place in the 5th BARN Challenge',
      width: 2102,
      height: 1576,
    },
    details: '3rd Place · Physical finals at ICRA 2026 · Vienna, Austria',
    results: { url: barnResultsUrl(2026), text: RESULTS_TEXT },
    code: githubRepo('the_barn_challenge_robo'),
    report: { url: barnPaperUrl(2026), description: PAPER_TEXT },
  },
  {
    name: 'ICRA BARN 2025',
    href: '/competitions/icra-barn-2025',
    seo: {
      title: 'ICRA BARN Challenge 2025 Finalist | Team Robo@EEE, NTU',
      description:
        'NTU’s MLDA Robo, now Team Robo@EEE, was a finalist in the ICRA 2025 BARN Challenge in Atlanta, 10th in simulation. Results and code.',
    },
    guides: [navigationGuide],
    details: 'Finalist (10th in Simulation) · ICRA 2025 · Atlanta, USA',
    results: { url: barnResultsUrl(2025), text: RESULTS_TEXT },
    code: githubRepo('mlda-barn-2025'),
  },
  {
    name: 'ICRA BARN 2024',
    href: '/competitions/icra-barn-2024',
    seo: {
      title: '2nd Place, ICRA BARN Challenge 2024 | Team Robo@EEE, NTU',
      description:
        'NTU’s MLDA Robo, now Team Robo@EEE, placed 2nd in the physical finals of the ICRA 2024 BARN Challenge in Yokohama. Photos, paper and code.',
    },
    guides: [navigationGuide],
    teamPhoto: {
      src: barn2024TeamPhoto,
      alt: 'Three team members at the ICRA 2024 welcome wall in Pacifico Yokohama, Japan',
      width: 1462,
      height: 816,
    },
    photos: {
      title: 'At ICRA 2024',
      main: { src: barn2024Organisers, alt: 'Team members and the BARN Challenge organisers behind a Clearpath Jackal robot' },
      top: { src: barn2024Arena, alt: 'The 2024 BARN Challenge teams lined up behind the cardboard arena' },
      bottom: { src: barn2024Gundam, alt: 'Three team members posing with the giant Gundam robot’s head and hand' },
      credit: barn2024Credit,
    },
    details: '2nd Place · Physical finals at ICRA 2024 · Yokohama, Japan',
    results: { url: barnResultsUrl(2024), text: RESULTS_TEXT },
    code: githubRepo('mlda-barn-2024'),
    report: { url: barnPaperUrl(2024), description: PAPER_TEXT },
  },
]

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  {
    label: 'Competitions',
    href: '/competitions',
    children: competitionEvents.map((event) => ({ label: event.name, href: event.href })),
  },
  {
    label: 'Technology',
    href: '/technology',
    children: [
      { label: 'Hardware', href: '/technology/hardware' },
      { label: 'Software', href: '/technology/software' },
      { label: 'Navigation', href: '/technology/autonomous-navigation' },
      { label: 'Grasping', href: '/technology/robot-grasping' },
      { label: 'RoboCup@Home Robot', href: '/technology/robocup-home-system' },
      { label: 'Publications', href: '/publications' },
    ],
  },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Blog', href: '/blog' },
  { label: 'Join Us', href: '/join' },
]

// The footer's page links (no dropdowns there)
export const footerLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Competitions', href: '/competitions' },
  { label: 'Technology', href: '/technology' },
]

export type SocialIcon = 'email' | 'instagram' | 'youtube' | 'linkedin' | 'github' | 'website' | 'group'

export type ContactLink = NavLink & { icon: SocialIcon }

// `label` is used as the icon's accessible name and hover tooltip
export const contactLinks: ContactLink[] = [
  { icon: 'email', label: `Email: ${teamEmail}`, href: `mailto:${teamEmail}` },
  { icon: 'instagram', label: `Instagram: ${instagramHandle}`, href: instagramUrl },
  { icon: 'youtube', label: 'Team Robo on YouTube', href: youtubeUrl },
  { icon: 'linkedin', label: 'LinkedIn: Robo@EEE', href: linkedinUrl },
  { icon: 'github', label: 'GitHub: Team-Robo', href: githubOrgUrl },
]

// IEEE ICRA BARN Challenge results, one entry per year, newest first: the only place to edit them. Shown as cards (`benchmarks`,
// components/AchievementCards.tsx) on both the Home page's Achievements and the Competitions page's BARN track.
// Each card links to that year's page under Competitions (/competitions/icra-barn-<year>, in competitionEvents),
// which has the official results and, for 2024 and 2026, the organisers' paper.
type BarnResult = { year: number; result: string; place: string; team: string }

const barnHistory: BarnResult[] = [
  // 3rd overall at the physical finals (Jun 2026), credited to MLDA Robo as the team asked (Dec 2026). The
  // organisers' own results and award slide say "Team Robo"
  { year: 2026, result: '3rd', place: 'Physical finals, Vienna', team: 'MLDA Robo Team' },
  // The organisers' 2025 leaderboard lists the team (as MLDA-NTU) 10th in the simulation round
  { year: 2025, result: 'Finalist', place: '10th in simulation, Atlanta', team: 'MLDA Robo Team' },
  { year: 2024, result: '2nd', place: 'Physical finals, Yokohama', team: 'MLDA Robo Team' },
]

export type Benchmark = { event: string; result: string; place: string; team?: string; href: string }

export const benchmarks: Benchmark[] = barnHistory.map((entry) => ({
  event: `ICRA BARN ${entry.year}`,
  result: entry.result,
  place: entry.place,
  team: `as ${entry.team}`,
  href: `/competitions/icra-barn-${entry.year}`,
}))

// The Home page's first figure, before the BARN results. The team qualified in Dec 2026; replace this with the
// result after the competition (June 2027).
export const robocupDebut: Benchmark = {
  event: 'RoboCup@Home',
  result: '2027',
  place: 'Our debut, Nuremberg',
  href: '/competitions/robocup-home-2027',
}

// `description` is shown on the Home page cards and the Technology page; `label`, `specs` (one line per entry) and the
// optional `highlights` (a short title and one sentence each, listed under the description) on the Technology page
export type PlatformHighlight = { title: string; text: string }
export type Platform = { track: string; name: string; description: string; label: string; specs: string[]; highlights?: PlatformHighlight[] }

export const platforms: Platform[] = [
  {
    track: 'RoboCup',
    name: 'Galaxea R1',
    description:
      'A dual-arm mobile robot used as a baseline for integrating perception, manipulation, navigation and human–robot interaction for RoboCup@Home.',
    label: 'RoboCup@Home Robot 1',
    specs: ['Livox Mid-360 · Holonomic Base', 'Stereo Depth · Dual 6-DoF Arms'],
    // From Galaxea's R1 robot description (URDF): 3 steerable wheel modules, 4 torso joints, two 6-DoF arms with
    // grippers, a ZED stereo camera in the head and a RealSense camera on each wrist
    highlights: [
      {
        title: 'Drives in any direction',
        text: 'Three wheels that each steer on their own let it slide sideways, cut diagonally or spin on the spot.',
      },
      {
        title: 'A torso that bends and twists',
        text: 'Four torso joints let it lean, crouch and turn its upper body up to 175° each way, reaching low and high without moving its base.',
      },
      {
        title: 'Two arms, three sets of eyes',
        text: 'Two 6-DoF arms with grippers, a stereo camera in the head and a depth camera on each wrist, so it sees exactly what its hands are doing.',
      },
    ],
  },
  {
    track: 'RoboCup',
    name: 'In-House Built Robot',
    description:
      'An in-house mobile manipulator being developed for RoboCup@Home, with a modular design supporting integration, maintenance and iterative testing.',
    label: 'RoboCup@Home Robot 2',
    // Matches the CAD assembly (robo_main.STEP, Nov 2026): two OpenArm arms on a linear lifter, a lidar, a ZED 2i,
    // two RealSense D455 (front plate and arm lifter) and a 48 V 35 Ah battery
    specs: ['Jetson AGX Orin · Mecanum Drive', 'Dual 7-DoF OpenArm · Linear Lifter', '2D Lidar · ZED 2i · 2× RealSense D455', '48 V 35 Ah Battery'],
    // Also from the CAD assembly: aluminium-extrusion frame, three electronics shelves with the team's own circuit
    // boards, the sensors' positions, and the battery (48 V × 35 Ah ≈ 1.7 kWh)
    highlights: [
      {
        title: 'Two arms on a lift',
        text: 'Two 7-DoF OpenArm arms ride on a linear lifter, so both hands rise and lower together to work at a table or reach a shelf.',
      },
      {
        title: 'Eyes at every height',
        text: 'A ZED 2i stereo camera and a touchscreen up top, a RealSense D455 on the arm lift, another at the front and a 2D lidar on the deck.',
      },
      {
        title: 'Built by us, layer by layer',
        text: 'An aluminium-extrusion frame holding three electronics shelves, circuit boards designed by the team and a 48 V 35 Ah battery (about 1.7 kWh).',
      },
    ],
  },
  {
    track: 'BARN Challenge',
    name: 'Clearpath Jackal',
    description:
      'Our platform for BARN navigation development, supporting obstacle perception, path planning and motion-control testing in constrained environments.',
    label: 'BARN Challenge Platform',
    specs: ['High-torque 4WD · Hokuyo UST-10LX'],
    highlights: [
      {
        title: 'Power for every add-on',
        text: '12 V at 10 A (120 W), plus 24–29 V at 20 A unregulated: enough to run a GPU computer, a LiDAR and cameras all at once.',
      },
      {
        title: '20 kg of payload',
        text: 'Strong enough to carry a more powerful computer, bolted straight onto the mounting plates.',
      },
      {
        title: 'A brain we can upgrade',
        text: 'A standard Mini-ITX board with a PCIe 3.0 x16 slot, so the onboard computer can be swapped out or expanded as our software grows.',
      },
    ],
  },
  {
    track: 'Robot Learning',
    name: 'SO-101',
    description: 'A small open-source arm we teach by demonstration: a person moves one arm, and the robot learns to copy it.',
    label: 'Robot Learning Arm',
    // From the arm's repository (github.com/TheRobotStudio/SO-ARM100): 5 arm joints and a gripper, a servo each
    specs: ['5 Joints + Gripper · STS3215 Servos', '3D-Printed Body · LeRobot'],
    highlights: [
      {
        title: 'Learns by copying',
        text: 'A person guides the leader arm, and the follower arm repeats the movement.',
      },
      {
        title: 'Open source, 3D printed',
        text: 'Designed by TheRobotStudio with Hugging Face, so anyone can print and build one.',
      },
      {
        title: 'Ready for AI',
        text: 'Works with LeRobot, Hugging Face’s open-source robot learning library.',
      },
    ],
  },
]

// Competitions page — the RoboCup@Home challenges, under its photos. Names and tasks follow the RoboCup@Home 2027
// draft rulebook: https://github.com/RoboCupAtHome/RuleBook
export const robocupChallenges = [
  { name: 'Human Robot Interaction', text: 'Notice when a guest needs help, go over and sort it out.' },
  { name: 'Pick and Place', text: 'Clear the dining table, then set it for breakfast.' },
  { name: 'General Purpose Service Robot', text: 'Listen to spoken requests, then carry them out.' },
  { name: 'Doing Laundry', text: 'Fold T-shirts and trousers, and stack them neatly.' },
]

// About page — the team's story, oldest first. `href` makes the title a link; `position` picks the part of the photo
// that stays in view when it is cropped.
export type StoryStage = {
  year: string
  title: string
  text: string
  href?: string
  photo: { src: string; alt: string; position?: string; credit?: PhotoCredit }
}

export const teamStory: StoryStage[] = [
  {
    year: '2024–2026',
    title: 'MLDA Robo',
    text: 'We started under MLDA@EEE with the ICRA BARN Challenge, from Yokohama to Atlanta and Vienna.',
    photo: { src: barn2024Lab, alt: 'Four MLDA Robo members in front of a whiteboard full of equations', position: '35% 50%', credit: barn2024Credit },
  },
  {
    year: '2026',
    title: 'Team Robo@EEE',
    text: 'We became our own team in NTU EEE, with our own lab access, faculty mentors and long-term equipment support.',
    photo: { src: inhouseRobotRender, alt: '3D render of the robot the team is designing and building itself' },
  },
  {
    year: '2027',
    title: 'RoboCup@Home',
    text: 'Next stop: our RoboCup debut in Nuremberg.',
    href: '/competitions/robocup-home-2027',
    photo: { src: applePhoto, alt: 'Galaxea R1 robot holding an apple beside a team member' },
  },
]

export type Milestone = { date: string; title: string; description: string; highlight?: boolean }

// Newest first
export const milestones: Milestone[] = [
  {
    date: 'Jun 2027',
    title: 'RoboCup@Home Physical Competition',
    description: 'Compete in the international RoboCup@Home physical competition.',
    highlight: true,
  },
  {
    date: 'Dec 2026',
    title: 'RoboCup@Home Qualification Submission',
    description: 'Submit the Team Description Paper (TDP), qualification video, and team website to the RoboCup committee.',
  },
  {
    date: 'Aug 2026',
    title: 'Open Recruitment & Expansion',
    description:
      'Conducted an open recruitment drive and ROS 2 workshop, expanding Team Robo to 33 members across software, hardware, and operations.',
  },
  {
    date: 'Jun 2026',
    title: 'Team Independence',
    description:
      'Spun off from MLDA@EEE to operate as an independent robotics team under NTU EEE, simultaneously launching our RoboCup@Home track.',
  },
  {
    date: 'Jun 2026',
    title: '3rd Place at IEEE ICRA BARN Challenge',
    description:
      'As MLDA Robo, placed 3rd overall in the 2026 IEEE ICRA BARN Challenge physical finals for autonomous navigation in highly constrained environments.',
  },
]

// Team page. Department tabs across the top; the first tab opens by default. Which tabs a year has is
// set in `academicYears` below. The people themselves come from the backend: see data/teamMembers.ts.
export type TeamDepartment = { id: string; name: string; description: string }

export const teamDepartments: TeamDepartment[] = [
  { id: 'leads', name: 'Leads', description: "Steering the team's vision, strategy and coordination across every department." },
  { id: 'software', name: 'Software', description: 'Building the perception, navigation and manipulation stack that makes our robots autonomous.' },
  { id: 'hardware', name: 'Hardware', description: 'Designing and building the mechanical and embedded systems inside every robot.' },
  { id: 'business', name: 'Business Development', description: 'Building relationships with the sponsors and partners who keep the team competing.' },
  { id: 'finance', name: 'Financial Controller', description: "Managing the team's budget, purchases and sponsorship funds." },
  { id: 'branding', name: 'Branding, Marketing & Website', description: 'Shaping the Team Robo brand across social media, events and this website.' },
  { id: 'members', name: 'Members', description: 'The members who built, tested and competed with our robots that year.' },
  { id: 'advisors', name: 'Advisors', description: 'Faculty and student advisors guiding the team with research expertise and experience.' },
]

// The department tabs by year (ids from teamDepartments, in tab order): the current teams, or just Leads, Members and
// Advisors for earlier years
const departmentTabs = ['leads', 'software', 'hardware', 'business', 'finance', 'branding', 'advisors']
const earlierYearTabs = ['leads', 'members', 'advisors']

// Team page — the row of years: every year listed here is shown, even before its members are added to the backend.
// `name` must match the members' `year` exactly. A year found only in the member data is added with `departmentTabs`.
export type AcademicYear = { name: string; departments: string[] }

export const academicYears: AcademicYear[] = [
  { name: 'AY26/27 Sem 1', departments: departmentTabs },
  { name: 'AY25/26', departments: earlierYearTabs },
  { name: 'AY24/25', departments: earlierYearTabs },
  { name: 'AY23/24', departments: earlierYearTabs },
]

export const departmentsForYear = (year: string | undefined) => {
  const ids = academicYears.find((y) => y.name === year)?.departments ?? departmentTabs
  return ids.map((id) => teamDepartments.find((d) => d.id === id)).filter((d): d is TeamDepartment => d !== undefined)
}

// Sponsors page, "Collaborations". Logos come from src/assets/sponsors/ by position (partner-1 = first card, …);
// `mark` is the short wordmark shown in the logo tile when a partner has no logo file; `href` makes the logo and
// name links to the partner's website
export type CorePartner = { name: string; mark: string; description: string; href?: string }

export const corePartners: CorePartner[] = [
  {
    name: 'MLDA@EEE',
    mark: 'MLDA',
    href: 'https://www.ntu.edu.sg/eee/student-life/mlda',
    description:
      'The student club where our team began. They gave us the use of our first robot platform, the Clearpath Jackal.',
  },
  {
    name: 'Garage@EEE',
    mark: 'GARAGE',
    href: 'https://www.garage-eee.com/',
    description:
      'The student innovation club that gives us a workspace and tools, through its Advancement Route programme.',
  },
]

// Sponsor cards — logos come from src/assets/sponsors/ by position (sponsor-1 = first card, …).
// To add a sponsor: add an entry here and a matching sponsor-N.webp logo.
export type Sponsor = { name: string; href?: string }

export const sponsors: Sponsor[] = [
  { name: 'NTU School of Electrical and Electronic Engineering', href: 'https://www.ntu.edu.sg/eee' },
  { name: 'NTU College of Engineering', href: 'https://www.ntu.edu.sg/engineering' },
]

// Where "Apply to Team Robo Now" goes — swap in the application form URL (e.g. a Google/Microsoft Form) when ready
export const applyUrl = mailTeam('Application to Team Robo')

// Join Us page — FAQ for first-time visitors. Answers that mention roles or eligibility
// should be checked by the team whenever recruitment details change.
// `list` adds a bullet list under the answer (`numbered: true` for 1, 2, 3, …), and `note` a paragraph after it.
export type Faq = { question: string; answer: string; list?: string[]; numbered?: boolean; note?: string }

export const faqs: Faq[] = [
  {
    question: 'What is Team Robo?',
    answer:
      'We’re a student robotics team at NTU, backed by the School of EEE. We’re preparing for RoboCup@Home 2027, and competed in the ICRA BARN Challenge from 2024 to 2026.',
  },
  {
    question: 'Who can join? Do I have to be an EEE student?',
    answer:
      'Any NTU undergraduate, from any major. We have students from EEE, MAE, CCDS and more, in both technical and non-technical roles.',
  },
  {
    question: 'Do I need prior robotics experience?',
    answer:
      'No. We run a beginner ROS 2 workshop before the recruitment assignment. Some coding or CAD helps, but you don’t need it.',
  },
  {
    question: 'What does the selection process look like?',
    answer: 'There are four steps:',
    list: [
      'Publicity & Sign-ups, where interested students register and receive timeline details.',
      'An Introductory Workshop, such as a hands-on crash course on ROS 2 fundamentals to get newcomers started.',
      'A Practical Assignment, tailored tasks for software & hardware team.',
      'A Team Interview with our leads and members to match you with the division that fits you best.',
    ],
    numbered: true,
  },
  {
    question: 'What roles are available?',
    answer: 'We are currently recruiting for the following non-technical and operations roles:',
    list: ['Business Development Member', 'Branding & Marketing Lead', 'Branding & Marketing Member', 'Secretary'],
    note: `Interested in any of these positions—or looking to contribute to our technical divisions or another role? Reach out to us at ${teamEmail}.`,
  },
  {
    question: 'I have more questions. How can I reach you?',
    answer: `Email us at ${teamEmail}. We are happy to chat before you apply!`,
  },
]

// Blog page — the first story is shown large, the others in a row under it. Each one opens a page of this site (`link` is
// the text of that link). `position` picks the part of the photo that stays in view when it is cropped.
export type Story = {
  label: string
  title: string
  text: string
  href: string
  link: string
  photo: { src: string; alt: string; position?: string }
}

export const stories: Story[] = [
  {
    label: 'RoboCup@Home · June 2027',
    title: 'We’re Going to RoboCup@Home',
    text: 'Our first RoboCup, in Nuremberg, with a robot that helps around the house.',
    href: '/competitions/robocup-home-2027',
    link: 'See the competition',
    photo: { src: setsOffPhoto, alt: 'Our Galaxea R1 robot setting off from the doorway of the lab', position: '50% 60%' },
  },
  {
    label: 'ICRA BARN · June 2026',
    title: 'Third in Vienna',
    text: 'Competing as MLDA Robo, we placed third in the physical finals of the BARN Challenge.',
    href: '/competitions/icra-barn-2026',
    link: 'See the results',
    photo: { src: barn2026Stage, alt: 'The MLDA Robo team on stage at the ICRA 2026 award ceremony in Vienna' },
  },
  {
    label: 'In-house robot',
    title: 'We’re Building Our Own',
    text: 'Two arms on a lifting body, on wheels that can move in any direction. Designed by our own members.',
    href: '/technology/hardware',
    link: 'See it in 3D',
    photo: { src: inhouseLinePhoto, alt: 'Line drawing of the head, shoulders and arms of our in-house robot' },
  },
]

// Technology → Software page: a link to the team's software release portal, which lists and documents all the
// public repositories (built from github.com/Team-Robo/web-software_release).
export const softwarePortal = {
  url: softwarePortalUrl,
  repositoriesUrl: softwareRepositoriesUrl,
  intro:
    'Explore the software we develop at Robo@EEE. Browse our releases, find setup instructions and documentation, and try the software in your own robotics projects.',
  // The Software page links each featured card to its repository in github.com/Team-Robo.
  featured: [
    {
      area: 'Person perception',
      title: 'Person identity fusion',
      repo: 'public-perc-person_identity',
      description: 'Links face identities with body tracks to maintain a consistent identity for each person.',
    },
    {
      area: 'Grasping',
      title: '6-DoF grasping workspace',
      repo: 'public-core-grasp',
      description: 'Combines object segmentation, point clouds, and ranked grasp generation.',
    },
    {
      area: 'Navigation & mapping',
      title: 'Semantic mapping',
      repo: 'public-nav-semantic_map',
      description: 'Aligns OpenUSD scenes with 2D SLAM maps for object lookup in map coordinates.',
    },
    {
      area: 'Competition software',
      title: 'BARN Challenge 2026',
      repo: 'the_barn_challenge_robo',
      description: 'Provides the simulation and evaluation setup for our autonomous navigation entry at ICRA.',
    },
    {
      area: 'System tools',
      title: 'Resource-aware node scheduler',
      repo: 'public-core-node_scheduler',
      description: 'Coordinates task-specific ROS 2 nodes across computers within GPU memory budgets.',
    },
    {
      area: 'Manipulation',
      title: 'Galaxea R1 manipulation',
      repo: 'public-manip-R1',
      description: 'Provides hand–eye calibration and connects MoveIt 2 pick planning to mock and hardware execution.',
    },
  ],
}

// Publications page, newest first (grouped by year on the page). `authors` in the paper's order, all shown alike.
// `summary` says what the paper covers about our work, from its own text.
// `links` are the buttons under each entry (PDF, DOI, challenge page, code…).
export type Publication = {
  year: number
  title: string
  authors: string[]
  venue: string
  summary: string
  links: { label: string; href: string }[]
}

export const publications: Publication[] = [
  {
    year: 2026,
    title: 'Autonomous Ground Navigation in Highly Constrained Spaces: Lessons Learned from the Fifth BARN Challenge at ICRA 2026',
    authors: [
      'Xuesu Xiao', 'Zifan Xu', 'Saad Abdul Ghani', 'Daeun Song', 'Alexandyr Card', 'Nhat Le', 'Peter Stone',
      'Yunting Ji', 'Zihao Mao', 'Wenchao Zhang', 'Xiangyi Meng', 'Shenglin Li', 'Hahjin Lee', 'Jiyoung Park',
      'Young J. Kim', 'Dun Yan Ong', 'Jin You Chan', 'Jason Wai Hao Yee', 'Wenda Chang', 'Khiem Nguyen', 'Yinuo Qu',
      'Yoonchang Sung',
    ],
    venue: 'BARN Challenge at ICRA 2026 · Submitted to IEEE RAM',
    summary:
      'Placed 3rd in the physical finals as MLDA Robo Team. The report presents our real-time Nonlinear Model Predictive Control (NMPC) framework for universal obstacle avoidance.',
    links: [
      { label: 'PDF', href: barnPaperUrl(2026) },
      { label: 'Challenge', href: barnChallengeUrl(2026) },
      { label: 'Code', href: githubRepo('the_barn_challenge_robo') },
    ],
  },
  {
    year: 2024,
    title: 'Autonomous Ground Navigation in Highly Constrained Spaces: Lessons Learned From the Third BARN Challenge at ICRA 2024',
    authors: [
      'Xuesu Xiao', 'Zifan Xu', 'Aniket Datar', 'Garrett Warnell', 'Peter Stone', 'Joshua Julian Damanik', 'Jaewon Jung',
      'Chala Adane Deresa', 'Than Duc Huy', 'Chen Jinyu', 'Chen Yichen', 'Joshua Adrian Cahyono', 'Jingda Wu',
      'Longfei Mo', 'Mingyang Lv', 'Bowen Lan', 'Qingyang Meng', 'Weizhi Tao', 'Li Cheng',
    ],
    venue: 'IEEE Robotics & Automation Magazine, vol. 31, no. 3, pp. 197–204, Sept. 2024',
    summary:
      'Placed 2nd in the physical finals as MLDA Robo Team. The article describes our classical approach: model predictive control (MPC) with mode-switching logic for different scenarios.',
    links: [
      { label: 'PDF', href: barnPaperUrl(2024) },
      { label: 'DOI', href: 'https://doi.org/10.1109/MRA.2024.3427891' },
      { label: 'Challenge', href: barnChallengeUrl(2024) },
      { label: 'Code', href: githubRepo('mlda-barn-2024') },
    ],
  },
]
