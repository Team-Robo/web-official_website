import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { guides } from '../data/guides'
import { platforms } from '../data/site'

// Technology overview: what the section holds, with a card for each of its pages (also in the header's dropdown)
const sections = [
  {
    href: '/technology/hardware',
    label: 'Hardware',
    title: 'Our Robots',
    text: 'The robots we compete and develop with, in 3D, with what each one can do and the sensors it carries.',
    tags: platforms.map((platform) => platform.name),
  },
  {
    href: '/technology/software',
    label: 'Software',
    title: 'Open-Source Software',
    text: 'Our navigation, perception and manipulation code: releases, setup instructions and documentation.',
    tags: ['ROS 2', 'Releases', 'Documentation'],
  },
]

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="The Engineering Pipeline"
        title="Robust Hardware, Intelligent Software"
        description="The robots we build on, and the software that helps them see, move and lend a hand."
        descriptionClassName="max-w-[640px]"
        titleClassName="max-w-[780px]"
      />
      <section>
        <div className="page-container grid gap-[24px] section-pad md:grid-cols-2">
          {sections.map((section) => (
            <Reveal as="a" key={section.href} href={section.href} className="tech-card">
              <p className="eyebrow eyebrow--accent">{section.label}</p>
              <h2 className="display-heading mt-[16px] text-h3">
                {section.title} <span className="tech-card__arrow" aria-hidden="true">→</span>
              </h2>
              <p className="mt-[16px] leading-relaxed text-body">{section.text}</p>
              <ul className="mt-[24px] flex flex-wrap gap-[8px]">
                {section.tags.map((tag) => (
                  <li key={tag} className="tech-card__tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="page-container section-pad">
        <h2 className="display-heading text-h2">How It Works</h2>
        <ul className="mt-[32px] grid gap-[40px] md:mt-[40px] md:grid-cols-3 md:gap-[24px]">
          {guides.map((guide) => (
            <Reveal as="li" key={guide.href}>
              <a href={guide.href} className="story-card">
                <div className="media-tile aspect-[14/9]">
                  <img src={guide.photo.src} alt={guide.photo.alt} loading="lazy" />
                </div>
                <h3 className="display-heading mt-[20px] text-h4">{guide.title}</h3>
                <span className="arrow-link mt-[16px]">
                  Read the guide <span aria-hidden="true">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  )
}
