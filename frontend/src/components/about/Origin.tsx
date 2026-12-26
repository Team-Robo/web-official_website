import { teamStory } from '../../data/site'
import PhotoCreditLine from '../PhotoCreditLine'
import Reveal from '../Reveal'

// The team's story: what we do in large type, then one photo per stage, oldest first (data: teamStory in site.ts)
export default function Origin() {
  return (
    <section className="page-container section-pad">
      <Reveal className="grid gap-[24px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-[72px]">
        <h2 className="statement">
          <span className="block">Build robots.</span> <span className="block">Learn together.</span>
        </h2>
        <p className="lead text-body">
          We make robots that work in the real world, and pick up the skills by designing, testing and fixing them
          ourselves.
        </p>
      </Reveal>

      <ol className="mt-[48px] grid gap-[48px] sm:grid-cols-3 sm:gap-[20px] md:mt-[72px] lg:gap-[32px]">
        {teamStory.map((stage, index) => (
          <Reveal as="li" key={stage.year} delay={index * 100}>
            <div className="media-tile aspect-[14/9]">
              <img src={stage.photo.src} alt={stage.photo.alt} style={{ objectPosition: stage.photo.position }} />
            </div>
            <p className="eyebrow eyebrow--accent mt-[20px] md:mt-[24px]">{stage.year}</p>
            <h3 className="display-heading mt-[8px] text-h4 sm:max-lg:text-base">
              {stage.href ? (
                <a href={stage.href} className="tap-link group transition-colors hover:text-primary-dark">
                  {stage.title}{' '}
                  <span aria-hidden="true" className="inline-block text-primary-dark transition-transform group-hover:translate-x-[4px]">
                    →
                  </span>
                </a>
              ) : (
                stage.title
              )}
            </h3>
            <p className="mt-[10px] max-w-[44ch] leading-relaxed text-body sm:max-lg:text-sm">{stage.text}</p>
            {stage.photo.credit && <PhotoCreditLine credit={stage.photo.credit} />}
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
