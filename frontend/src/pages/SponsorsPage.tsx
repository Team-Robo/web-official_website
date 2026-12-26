import PageHero from '../components/PageHero'
import CorePartners from '../components/sponsors/CorePartners'
import PartnerCta from '../components/sponsors/PartnerCta'
import SponsorWall from '../components/sponsors/SponsorWall'

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Supporters"
        title="Sponsors & Partners"
        description="The people who give us the space, equipment and support to build robots and take them to competitions."
        titleClassName="max-w-[1100px]"
      />
      <SponsorWall />
      <CorePartners />
      <PartnerCta />
    </>
  )
}
