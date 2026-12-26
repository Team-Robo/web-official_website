import { guides } from './guides'
import { competitionEvents } from './site'

// What search engines and link previews show for each page. The build writes these into every page's HTML
// (entry-server.tsx). Titles: under about 60 characters, the page's own subject first. Descriptions: one or two plain
// sentences, under about 160 characters. Only facts that are also on the page.
export const siteUrl = 'https://www.teamroboeee.sg'
export const siteName = 'Team Robo@EEE'

export type PageSeo = { title: string; description: string }

export const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: 'Team Robo@EEE | NTU Singapore Student Robotics Team',
    description:
      'Student robotics team at NTU’s School of EEE, Singapore, building embodied AI: robots that see, reason and act. Preparing for RoboCup@Home 2027.',
  },
  '/about': {
    title: 'About Team Robo@EEE, NTU’s Student Robotics Team',
    description:
      'Team Robo@EEE is a student robotics team at NTU’s School of Electrical and Electronic Engineering in Singapore. We competed as MLDA Robo until 2026.',
  },
  '/competitions': {
    title: 'RoboCup@Home and ICRA BARN Challenge | Team Robo@EEE',
    description:
      'The competitions NTU’s Team Robo@EEE enters: RoboCup@Home 2027 in Nuremberg, and the ICRA BARN Challenge, with 2nd place in 2024 and 3rd in 2026.',
  },
  '/technology': {
    title: 'Robot Navigation, Grasping and Hardware | Team Robo@EEE',
    description:
      'The robots and ROS 2 software built by NTU students at Team Robo@EEE, with guides to our autonomous navigation, grasping and RoboCup@Home system.',
  },
  '/technology/hardware': {
    title: 'Our Robots: Galaxea R1, Jackal and In-House | Team Robo@EEE',
    description:
      'See Team Robo@EEE’s robots in 3D: the dual-arm Galaxea R1, our own in-house mobile manipulator, the Clearpath Jackal and the SO-101 learning arm.',
  },
  '/technology/software': {
    title: 'Open-Source ROS 2 Robotics Software | Team Robo@EEE',
    description:
      'Open-source ROS 2 packages from NTU’s Team Robo@EEE: 6-DoF grasping, SAM 3 segmentation, person tracking, semantic mapping and BARN navigation.',
  },
  '/publications': {
    title: 'Robotics Publications | Team Robo@EEE, NTU',
    description:
      'Papers covering Team Robo@EEE’s work: the ICRA BARN Challenge reports on our 2024 and 2026 navigation systems, with PDFs and code.',
  },
  '/team': {
    title: 'Our Team: Students and Faculty Advisors | Team Robo@EEE',
    description: 'Meet the NTU students and faculty advisors behind Team Robo@EEE, across software, hardware and operations.',
  },
  '/sponsors': {
    title: 'Sponsor a University Robotics Team | Team Robo@EEE, NTU',
    description:
      'Who supports Team Robo@EEE at NTU Singapore, and how companies and labs can partner with our student robotics team.',
  },
  '/join': {
    title: 'Join NTU’s Student Robotics Team | Team Robo@EEE',
    description:
      'Any NTU undergraduate can apply to Team Robo@EEE, from any major. No robotics experience needed: we start with a beginner ROS 2 workshop.',
  },
  '/blog': {
    title: 'Blog: Competitions, Robots and Lab Updates | Team Robo@EEE',
    description: 'Stories from Team Robo@EEE at NTU Singapore: competitions, new robots and what we’re building in the lab.',
  },
  ...Object.fromEntries(competitionEvents.map((event) => [event.href, event.seo])),
  ...Object.fromEntries(guides.map((guide) => [guide.href, guide.seo])),
}

export const notFoundSeo: PageSeo = { title: 'Page Not Found | Team Robo@EEE', description: 'This page doesn’t exist, or it has moved.' }

export const pageTitle = (path: string) => (pageSeo[path] ?? notFoundSeo).title
