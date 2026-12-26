import Reveal from '../Reveal'

type PartnerCardProps = {
  name: string
  /** Small label above the name: how they support the team */
  label: string
  logo?: string
  /** Short wordmark shown when there's no logo */
  mark?: string
  description?: string
  href?: string
  delay?: number
}

// One supporter on the Sponsors page: a large tile that links to their website
export default function PartnerCard({ name, label, logo, mark, description, href, delay }: PartnerCardProps) {
  const content = (
    <>
      <span className="partner-mark" aria-hidden="true">
        {logo ? <img src={logo} alt="" loading="lazy" /> : mark}
      </span>
      <div className="partner-tile__text">
        <p className="eyebrow">{label}</p>
        <h3 className="display-heading text-h3 leading-[1.2]">{name}</h3>
        {description && <p className="max-w-[44ch] leading-relaxed text-body">{description}</p>}
      </div>
      {href && (
        <span className="partner-tile__arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </>
  )
  return (
    <Reveal as="li" delay={delay}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="partner-tile">
          {content}
        </a>
      ) : (
        <div className="partner-tile">{content}</div>
      )}
    </Reveal>
  )
}
