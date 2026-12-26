import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import type { Guide, GuideLink } from '../data/guides'

const isExternal = (href: string) => href.startsWith('http')

function Links({ title, links }: { title: string; links: GuideLink[] }) {
  return (
    <div>
      <h2 className="display-heading text-h3">{title}</h2>
      <ul className="mt-[20px] flex flex-col gap-[14px]">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="arrow-link guide-link" {...(isExternal(link.href) && { target: '_blank', rel: 'noreferrer' })}>
              {link.label} <span aria-hidden="true">{isExternal(link.href) ? '↗' : '→'}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// One technical guide (data/guides.ts): the answer first, a photo, then its sections, sources and related pages
export default function GuidePage({ guide }: { guide: Guide }) {
  return (
    <>
      <PageHero eyebrow="Technology · Guide" title={guide.title} description={guide.summary} />

      <section className="page-container section-plain pb-(--section-space)">
        <figure>
          <div className="wide-photo">
            <img src={guide.photo.src} alt={guide.photo.alt} width={guide.photo.width} height={guide.photo.height} />
          </div>
          <figcaption className="mt-[12px] text-sm text-muted">{guide.photo.caption}</figcaption>
        </figure>

        {guide.sections.map((section) => (
          <Reveal key={section.title} className="guide-section">
            <h2 className="display-heading text-h3">{section.title}</h2>
            <div className="guide-section__body">
              {section.text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps && (
                <ol className="guide-steps">
                  {section.steps.map((step) => (
                    <li key={step.title}>
                      <h3 className="font-[600] text-ink">{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}
              {section.table && (
                // Focusable, so the keyboard can scroll it sideways on small screens
                <div className="guide-table" role="region" aria-label={section.title} tabIndex={0}>
                  <table>
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.head.map((cell, index) => (cell ? <th key={cell} scope="col">{cell}</th> : <td key={index} />))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map(([first, ...cells]) => (
                        <tr key={first}>
                          <th scope="row">{first}</th>
                          {cells.map((cell, index) => (
                            <td key={index}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </section>

      <section>
        <div className="page-container section-pad">
          <div className="grid gap-[48px] md:grid-cols-2">
            <Links title="Sources and Code" links={guide.sources} />
            <Links title="Keep Reading" links={guide.related} />
          </div>
          <p className="mt-[48px] text-sm text-muted">
            Written by Team Robo@EEE, NTU Singapore ·{' '}
            <time dateTime={guide.published}>
              {new Date(guide.published).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
            </time>
          </p>
        </div>
      </section>
    </>
  )
}
