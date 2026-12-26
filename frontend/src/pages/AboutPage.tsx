import teamPhoto from '../assets/home/hero.webp'
import Ace from '../components/about/Ace'
import Origin from '../components/about/Origin'
import PageHero from '../components/PageHero'

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        description="Team Robo@EEE brings together NTU students to develop autonomous robots through hands-on engineering and international competition."
        image={{ src: teamPhoto, alt: 'Team Robo members posing together in the lab' }}
      />
      <Origin />
      <Ace />
    </>
  )
}
