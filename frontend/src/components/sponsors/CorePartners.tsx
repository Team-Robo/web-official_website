import { corePartners } from '../../data/site'
import { byFileName } from '../../utils/assets'
import PartnerCard from './PartnerCard'

// Logos are named by position: partner-1 = first card, partner-2 = second, …
const logos = byFileName(import.meta.glob<string>('../../assets/sponsors/partner-*.webp', { eager: true, import: 'default' }))

export default function CorePartners() {
  return (
    <section className="page-container section-pad">
      <h2 className="display-heading text-h2">Collaborations</h2>
      <ul className="mt-[32px] grid gap-[16px] md:mt-[40px] lg:grid-cols-2 lg:gap-[20px]">
        {corePartners.map((partner, index) => (
          <PartnerCard key={partner.name} {...partner} logo={logos[`partner-${index + 1}`]} delay={index * 150} />
        ))}
      </ul>
    </section>
  )
}
