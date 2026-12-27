import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SoftwareSubnav from '../components/software/SoftwareSubnav'
import { githubOrgUrl } from '../data/links'
import { softwarePaths, softwareRepositories } from '../data/software'

// Technology → Software: clean landing page leading into the two dedicated subpages (Repositories & Architecture)
export default function TechnologySoftwarePage() {
  return (
    <>
      <SoftwareSubnav currentPath={softwarePaths.hub} />

      <PageHero
        eyebrow="Technology · Software"
        title="Open-Source Software"
        description="Open-source robotics for RoboCup@Home and the ICRA BARN Challenge."
        descriptionClassName="max-w-[640px]"
      >
        <a href={githubOrgUrl} target="_blank" rel="noreferrer" className="btn btn--outline mt-[28px]">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </PageHero>

      <section>
        <div className="page-container section-pad">
          <div className="grid gap-[24px] md:grid-cols-2">
            <Reveal as="a" href={softwarePaths.repositories} className="tech-card">
              <p className="eyebrow eyebrow--accent">{softwareRepositories.length} Repositories</p>
              <h2 className="display-heading mt-[14px] text-h3">
                Repositories <span className="tech-card__arrow" aria-hidden="true">→</span>
              </h2>
              <p className="mt-[14px] leading-relaxed text-body">
                Browse our 22 modular ROS packages and 3 ICRA BARN Challenge navigation stacks by subsystem.
              </p>
            </Reveal>

            <Reveal as="a" href={softwarePaths.architecture} className="tech-card" delay={80}>
              <p className="eyebrow eyebrow--accent">RoboCup@Home · BARN Challenge</p>
              <h2 className="display-heading mt-[14px] text-h3">
                Architecture <span className="tech-card__arrow" aria-hidden="true">→</span>
              </h2>
              <p className="mt-[14px] leading-relaxed text-body">
                Explore system data flows, component breakdowns, and ROS interfaces for our competition stacks.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
