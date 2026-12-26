import Reveal from '../Reveal'
import type { ReactNode } from 'react'

type TrackProps = {
  /** Lets a link point at this track (/competitions#barn) */
  id?: string
  number: string
  title: string
  /** The track's own page: the title becomes a link to it */
  href?: string
  description: ReactNode
  /** Big figure on the right of the heading ("3rd", "2027") and its caption */
  figure: string
  figureLabel: string
  media: ReactNode
  /** Row under the photos (RoboCup shows its challenges, BARN its results) */
  results?: ReactNode
}

// One competition track: heading + figure, photo block, and a row of challenges or results underneath
export default function Track({ id, number, title, href, description, figure, figureLabel, media, results }: TrackProps) {
  return (
    // scroll-mt keeps the track clear of the sticky header when a link points at it
    <section id={id} className="scroll-mt-[64px]">
      <div className="page-container section-pad">
        {/* Stacked + left-aligned below lg; side by side with the figure right-aligned from lg */}
        <div className="flex flex-col gap-[24px] lg:flex-row lg:items-end lg:justify-between lg:gap-[48px]">
          <div className="w-full max-w-[640px] min-w-0">
            <p className="eyebrow eyebrow--accent">Track {number}</p>
            <h2 className="display-heading mt-[12px] text-h2 leading-[1.15]">
              {href ? (
                <a href={href} className="tap-link group transition-colors hover:text-primary-dark">
                  {title}{' '}
                  <span aria-hidden="true" className="inline-block text-primary-dark transition-transform group-hover:translate-x-[4px]">
                    →
                  </span>
                </a>
              ) : (
                title
              )}
            </h2>
            <p className="mt-[16px] leading-relaxed text-body">{description}</p>
          </div>

          <div className="shrink-0 lg:text-right">
            <p className="font-display text-h2 leading-none font-bold text-ink">{figure}</p>
            <p className="eyebrow mt-[8px]">{figureLabel}</p>
          </div>
        </div>

        <Reveal className="mt-[40px]">
          {media}
        </Reveal>

        {results && <div className="mt-[40px]">{results}</div>}
      </div>
    </section>
  )
}
