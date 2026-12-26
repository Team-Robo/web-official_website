import { corePartners, sponsors } from '../../data/site'
import { byFileName } from '../../utils/assets'
import Reveal from '../Reveal'
import PartnerCard from './PartnerCard'

// Logos are named by position in site.ts: sponsor-1 = first of `sponsors`, partner-1 = first of `corePartners`, …
const logos = byFileName(import.meta.glob<string>('../../assets/sponsors/*.webp', { eager: true, import: 'default' }))

const supporters = [
  ...sponsors.map((sponsor, index) => ({ ...sponsor, label: 'Institutional support', logo: logos[`sponsor-${index + 1}`] })),
  ...corePartners.map((partner, index) => ({ ...partner, label: 'Collaboration', logo: logos[`partner-${index + 1}`] })),
]

// Everyone who supports the team, two to a row
export default function Supporters() {
  return (
    <section className="page-container section-pad">
      <Reveal className="section-head">
        <h2 className="display-heading text-h2">Backed by NTU</h2>
      </Reveal>
      <ul className="mt-[40px] grid gap-[20px] md:mt-[56px] md:grid-cols-2">
        {supporters.map((supporter, index) => (
          <PartnerCard key={supporter.name} {...supporter} delay={(index % 2) * 100} />
        ))}
      </ul>
    </section>
  )
}
