import Benchmarks from '../components/home/Benchmarks'
import CompetitionTiles from '../components/home/CompetitionTiles'
import FilmHero from '../components/home/FilmHero'
import OpenSource from '../components/home/OpenSource'
import People from '../components/home/People'
import SkillsStory from '../components/home/SkillsStory'

// Its sections set their own background (.home-section in home.css), so they sit in one <div>, which keeps them out of
// the automatic alternation of the other pages.
export default function HomePage() {
  return (
    <div>
      <FilmHero />
      <Benchmarks />
      <SkillsStory />
      <CompetitionTiles />
      <OpenSource />
      <People />
    </div>
  )
}
