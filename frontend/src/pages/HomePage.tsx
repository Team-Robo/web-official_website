import Ace from '../components/about/Ace'
import Origin from '../components/about/Origin'
import Benchmarks from '../components/home/Benchmarks'
// import Hero from '../components/home/Hero'
import VideoHero from '../components/home/VideoHero'
// import Platforms from '../components/home/Platforms'

// The Home page also holds what used to be the About page: About Us (/#about, where /about now leads) and the
// team's approach (Assemble • Compete • Execute)
export default function HomePage() {
  return (
    <>
      {/* Demo: the video hero, with the achievements straight under it as its stat row. For the previous photo hero
          (which also holds the announcement), swap VideoHero for Hero here and in the imports. */}
      <VideoHero />
      <Benchmarks />
      <Origin />
      <Ace />
      {/* Robot Platforms hidden for now. To show it again, uncomment this line and the import at the top. */}
      {/* <Platforms /> */}
    </>
  )
}
