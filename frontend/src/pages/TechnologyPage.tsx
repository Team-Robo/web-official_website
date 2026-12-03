import PageHero from '../components/PageHero'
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
        description="Our platforms support autonomous navigation and domestic service robotics. We integrate perception, planning, control and interaction systems, progressing from simulation to full-robot testing."
        descriptionClassName="max-w-[640px]"
        titleClassName="max-w-[780px]"
      />
      <section>
        <div className="page-container grid gap-[24px] py-[64px] md:grid-cols-2 md:py-[96px]">
          {sections.map((section) => (
            <a key={section.href} href={section.href} className="tech-card" data-aos="fade-up">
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
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
