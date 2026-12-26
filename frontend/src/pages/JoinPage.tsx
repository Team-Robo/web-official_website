import teamPhoto from '../assets/team/workshop.webp'
import ApplyCta from '../components/join/ApplyCta'
import Faq from '../components/join/Faq'
import PageHero from '../components/PageHero'

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Become an Autonomist"
        title="Join Team Robo"
        description="Like robots? Come build them with us. We need coders, builders, designers and organisers."
        descriptionClassName="max-w-[680px]"
        image={{ src: teamPhoto, alt: 'Students together after a Team Robo workshop' }}
      >
        <ApplyCta />
      </PageHero>
      <Faq />
    </>
  )
}
