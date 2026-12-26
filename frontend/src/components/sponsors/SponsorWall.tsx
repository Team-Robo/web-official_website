import { sponsors } from '../../data/site'
import { byFileName } from '../../utils/assets'
import PartnerCard from './PartnerCard'

// Logos are named by position: sponsor-1 = first card, sponsor-2 = second, …
const logos = byFileName(import.meta.glob<string>('../../assets/sponsors/sponsor-*.webp', { eager: true, import: 'default' }))

export default function SponsorWall() {
  return (
    <section className="page-container section-pad">
      <h2 className="display-heading text-h2">Institutional Support</h2>
      <ul className="mt-[32px] grid gap-[16px] md:mt-[40px] lg:grid-cols-2 lg:gap-[20px]">
        {sponsors.map((sponsor, index) => (
          <PartnerCard key={sponsor.name} {...sponsor} logo={logos[`sponsor-${index + 1}`]} delay={(index % 2) * 150} />
        ))}
      </ul>
    </section>
  )
}
