import { barnRepositories, repositoryCount, softwareLayers } from '../../data/home'
import { softwarePortalUrl } from '../../data/links'
import Reveal from '../Reveal'

// The one light section of the page: the team's public code, and how it fits together
export default function OpenSource() {
  return (
    <section className="home-section home-section--light">
      <div className="page-container grid gap-[56px] lg:grid-cols-12 lg:items-center lg:gap-x-[32px]">
        <Reveal className="section-head lg:col-span-5">
          <p className="eyebrow">Open source</p>
          <h2 className="display-heading text-h2">{repositoryCount} Open-Source Repositories</h2>
          <p className="lead">
            Every part of our robot’s software has its own repository. Take the whole thing, or just the piece you need.
          </p>
          <div className="actions mt-[8px]">
            <a href="/technology/software" className="btn btn--dark">
              Browse the Code
            </a>
            <a href={softwarePortalUrl} target="_blank" rel="noreferrer" className="arrow-link">
              Developer docs <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>

        <Reveal as="figure" className="layers lg:col-span-6 lg:col-start-7">
          <ol className="layers__grid">
            {softwareLayers.map((layer, index) => (
              <li key={layer.name} className="layers__column">
                <p className="layers__name">
                  <span className="layers__number">{index + 1}</span>
                  {layer.name}
                  {layer.repositories && <span className="layers__count">{layer.repositories}</span>}
                </p>
                <ul className="contents">
                  {layer.parts.map((part) => (
                    <li key={part} className="layers__part">
                      {part}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <figcaption className="caption mt-[24px]">
            Numbers are public repositories per layer · plus {barnRepositories} BARN Challenge stacks
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
