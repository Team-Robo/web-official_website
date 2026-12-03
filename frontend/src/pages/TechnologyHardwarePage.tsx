import PageHero from '../components/PageHero'
import Deployments from '../components/technology/Deployments'
// import Gallery from '../components/technology/Gallery'

// Technology → Hardware: the team's robots, each with its 3D model and specs (platforms in site.ts)
export default function TechnologyHardwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Technology · Hardware"
        title="Our Robots"
        description="The platforms we build on, for autonomous navigation and domestic service robotics. Drag a model to turn it around."
        descriptionClassName="max-w-[640px]"
      />
      <Deployments />
      {/* Prototype Gallery hidden for now. To show it again, uncomment this line and the import at the top. */}
      {/* <Gallery /> */}
    </>
  )
}
