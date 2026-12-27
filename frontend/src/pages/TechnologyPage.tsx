import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'

// Technology overview: what the section holds, with a card for each of its pages (also in the header's dropdown)
const sections = [
  {
    href: '/technology/hardware',
    title: 'Hardware',
    text: 'Explore our robot platforms through 3D models, specifications and design details.',
  },
  {
    href: '/technology/software',
    title: 'Software',
    text: 'Browse our open-source robotics software, including tools for perception, navigation and manipulation.',
  },
  {
    href: '/publications',
    title: 'Publications',
    text: 'Read research papers and technical reports on our robotics projects.',
  },
]

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="The Engineering Pipeline"
        title="Robust Hardware, Intelligent Software"
        description="The robot platforms, open-source software and research papers behind our work."
        descriptionClassName="max-w-[640px]"
        titleClassName="max-w-[780px]"
      />
      <section>
        <div className="page-container grid gap-[24px] section-pad md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Reveal as="a" key={section.href} href={section.href} className="tech-card">
              <h2 className="display-heading text-h3">
                {section.title} <span className="tech-card__arrow" aria-hidden="true">→</span>
              </h2>
              <p className="mt-[16px] leading-relaxed text-body">{section.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
