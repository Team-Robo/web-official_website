import Reveal from '../Reveal'

type PartnerCardProps = {
  name: string
  logo?: string
  /** Short wordmark shown when there's no logo */
  mark?: string
  description?: string
  href?: string
  delay?: number
}

// One supporter on the Sponsors page: logo on the left, name (and a line about them) on the right
export default function PartnerCard({ name, logo, mark, description, href, delay }: PartnerCardProps) {
  const tile = logo ? <img src={logo} alt="" loading="lazy" /> : mark
  return (
    <Reveal
      as="li"
      className="team-card flex flex-col gap-[20px] p-[20px] sm:flex-row sm:items-center sm:gap-[28px] sm:p-[26px]"
      delay={delay}
    >
      {/* The logo and the name both link to the supporter's website. The logo link is hidden from screen readers and
          the keyboard, since the name link right next to it goes to the same place. */}
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="partner-mark partner-mark--link" aria-hidden="true" tabIndex={-1}>
          {tile}
        </a>
      ) : (
        <div className="partner-mark" aria-hidden="true">
          {tile}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="display-heading text-h4 leading-[1.2]">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="partner-link">
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        {description && <p className="mt-[10px] text-sm leading-relaxed text-body">{description}</p>}
      </div>
    </Reveal>
  )
}
