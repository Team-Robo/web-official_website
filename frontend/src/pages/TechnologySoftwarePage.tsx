import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { githubRepo } from '../data/links'
import { softwarePortal } from '../data/site'

// Technology → Software: the team's public code. A few repositories as cards (softwarePortal.featured in site.ts),
// then a link to the full list on the software release portal
export default function TechnologySoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Technology · Software"
        title="Open-Source Software"
        description={softwarePortal.intro}
        descriptionClassName="max-w-[640px]"
      >
        <a href={softwarePortal.url} target="_blank" rel="noreferrer" className="btn btn--primary mt-[32px]">
          Visit our Software Release Portal <span aria-hidden="true">↗</span>
        </a>
      </PageHero>

      <section>
        <div className="page-container section-pad">
          <h2 className="display-heading text-h2">Featured Repositories</h2>
          <p className="mt-[16px] max-w-[640px] leading-relaxed text-body">
            Software from our RoboCup@Home and ICRA BARN Challenge projects.
          </p>

          <ul className="mt-[40px] grid gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {softwarePortal.featured.map((item) => (
              <Reveal as="li" key={item.repo}>
                <a href={githubRepo(item.repo)} target="_blank" rel="noreferrer" className="tech-card h-full">
                  <p className="eyebrow eyebrow--accent">{item.area}</p>
                  <h3 className="display-heading mt-[14px] text-h4">
                    {item.title} <span className="tech-card__arrow" aria-hidden="true">↗</span>
                  </h3>
                  <code className="repo-chip mt-[14px]">{item.repo}</code>
                  <p className="mt-[16px] leading-relaxed text-body">{item.description}</p>
                </a>
              </Reveal>
            ))}
          </ul>

          <div className="mt-[48px] flex justify-center">
            <a href={softwarePortal.repositoriesUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
              View more repositories <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
