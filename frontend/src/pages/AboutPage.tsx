import teamPhoto from '../assets/home/hero.webp'
import Ace from '../components/about/Ace'
import Origin from '../components/about/Origin'
import PageHero from '../components/PageHero'

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        description="Team Robo@EEE is a student robotics team at the School of Electrical and Electronic Engineering, Nanyang Technological University (NTU), Singapore."
        image={{ src: teamPhoto, alt: 'Team Robo members posing together in the lab' }}
      />
      <Origin />
      <Ace />
    </>
  )
}
