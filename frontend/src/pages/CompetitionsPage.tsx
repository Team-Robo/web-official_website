import guestPhoto from '../assets/competitions/r1-meets-guest.webp'
import bagPhoto from '../assets/competitions/r1-takes-bag.webp'
import track1Left from '../assets/competitions/track-1-left.webp'
import track1RightBottom from '../assets/competitions/track-1-right-bottom.webp'
import track1RightTop from '../assets/competitions/track-1-right-top.webp'
import applePhoto from '../assets/competitions/r1-holds-apple.webp'
import ChallengeRow from '../components/competitions/ChallengeRow'
import Milestones from '../components/competitions/Milestones'
import AchievementCards from '../components/AchievementCards'
import Track from '../components/competitions/Track'
import TrackPhotos from '../components/competitions/TrackPhotos'
import PageHero from '../components/PageHero'
import { competitionEvents } from '../data/site'

// Each track's title links to an event page: the current RoboCup@Home event, and the latest BARN year (events are
// listed newest first)
const barnEvent = competitionEvents.find((event) => event.name.startsWith('ICRA BARN'))
const robocupEvent = competitionEvents.find((event) => event.name.startsWith('RoboCup@Home'))

export default function CompetitionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global Arenas"
        title="Competing in Prestigious International Robotics Competitions"
        titleClassName="max-w-[1240px]"
        description={
          <>
            We are preparing for <strong className="font-[600] text-ink">RoboCup@Home 2027</strong>, for domestic
            service robots. From 2024 to 2026 we competed in the{' '}
            <strong className="font-[600] text-ink">IEEE ICRA BARN Challenge</strong>, for high-speed autonomous
            navigation.
          </>
        }
        descriptionClassName="max-w-[640px]"
      />

      <Track
        number="01"
        title="RoboCup@Home"
        href={robocupEvent?.href}
        description="The largest international league for service robots."
        figure="2027"
        figureLabel="Our debut, Nuremberg"
        media={
          <TrackPhotos
            main={{ src: applePhoto, alt: 'Our Galaxea R1 robot holding an apple over a table, beside a team member', className: 'object-[35%_center]' }}
            top={{ src: bagPhoto, alt: 'Our Galaxea R1 robot taking a bag from a team member' }}
            bottom={{ src: guestPhoto, alt: 'Our Galaxea R1 robot facing a team member in the lab' }}
          />
        }
        results={<ChallengeRow />}
      />

      <Track
        id="barn"
        number="02"
        title="IEEE ICRA BARN Challenge"
        href={barnEvent?.href}
        description={
          <>
            High-speed autonomous navigation in unmapped, cluttered environments. Standardised{' '}
            <strong className="font-[600] text-ink">Clearpath Jackal</strong> platform - a pure software
            pipeline competition testing real-time SLAM and predictive velocity profiling.
          </>
        }
        figure="3rd"
        figureLabel="ICRA 2026 · Vienna"
        media={
          <TrackPhotos
            main={{ src: track1Left, alt: 'MLDA Robo members at ICRA 2026 standing beside the Jackal' }}
            top={{ src: track1RightTop, alt: 'Clearpath Jackal robot driving through a narrow cardboard corridor', className: 'object-[center_70%]' }}
            bottom={{ src: track1RightBottom, alt: 'Team members tuning the Jackal inside the cardboard BARN arena' }}
          />
        }
        results={<AchievementCards />}
      />

      <Milestones />
    </>
  )
}
