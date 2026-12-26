import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { publications } from '../data/site'

// Newest year first, then the papers of each year in their listed order
const years = [...new Set(publications.map((paper) => paper.year))].sort((a, b) => b - a)

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Publications"
        description="Papers that describe our robots and the approaches behind our competition results."
        descriptionClassName="max-w-[640px]"
      />

      <section className="page-container section-pad">
        <div className="flex flex-col gap-[56px]">
          {years.map((year) => (
            <div key={year} className="grid gap-[20px] md:grid-cols-[120px_minmax(0,1fr)] md:gap-[32px]">
              <h2 className="display-heading text-h3 text-primary-dark">{year}</h2>
              <ol className="flex flex-col gap-[20px]">
                {publications
                  .filter((paper) => paper.year === year)
                  .map((paper) => (
                    <Reveal as="li" key={paper.title} className="publication">
                      <p className="eyebrow eyebrow--accent normal-case">{paper.venue}</p>
                      <h3 className="mt-[10px] font-display text-h4 leading-snug font-bold text-ink">{paper.title}</h3>
                      <p className="mt-[10px] text-sm leading-relaxed text-muted">{paper.authors.join(', ')}</p>
                      <p className="mt-[12px] leading-relaxed text-body">{paper.summary}</p>
                      <div className="mt-[16px] flex flex-wrap gap-[8px]">
                        {paper.links.map((link) => (
                          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="publication__link">
                            {link.label} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </Reveal>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
