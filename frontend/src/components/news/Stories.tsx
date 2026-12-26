import { stories } from '../../data/site'
import Reveal from '../Reveal'

// The team's stories (`stories` in site.ts): the first one large, the others in a row under it. Each opens a page of the site.
export default function Stories() {
  const [lead, ...others] = stories
  return (
    <section className="page-container section-plain pb-(--section-space)">
      <a href={lead.href} className="story-card">
        <div className="wide-photo">
          <img src={lead.photo.src} alt={lead.photo.alt} style={{ objectPosition: lead.photo.position }} />
        </div>
        <div className="mt-[24px] grid gap-[12px] md:mt-[32px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-[72px]">
          <div>
            <p className="eyebrow eyebrow--accent">{lead.label}</p>
            <h2 className="display-heading mt-[12px] text-h2">{lead.title}</h2>
          </div>
          <div className="lg:pt-[28px]">
            <p className="lead text-body">{lead.text}</p>
            <span className="arrow-link mt-[9px]">
              {lead.link} <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </a>

      <ul className="mt-[64px] grid gap-[48px] md:mt-[88px] md:grid-cols-2 md:gap-[20px] lg:gap-[32px]">
        {others.map((story, index) => (
          <Reveal as="li" key={story.href} delay={index * 100}>
            <a href={story.href} className="story-card">
              <div className="media-tile aspect-[14/9]">
                <img
                  src={story.photo.src}
                  alt={story.photo.alt}
                  loading="lazy"
                  style={{ objectPosition: story.photo.position }}
                />
              </div>
              <p className="eyebrow eyebrow--accent mt-[24px]">{story.label}</p>
              <h2 className="display-heading mt-[10px] text-h3">{story.title}</h2>
              <p className="mt-[12px] leading-relaxed text-body">{story.text}</p>
              <span className="arrow-link mt-[9px]">
                {story.link} <span aria-hidden="true">→</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
