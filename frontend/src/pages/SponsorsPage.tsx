import PageHero from '../components/PageHero'
import PartnerCta from '../components/sponsors/PartnerCta'
import Supporters from '../components/sponsors/Supporters'

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Supporters"
        title="Sponsors & Partners"
        description="The people who give us the space, equipment and support to build robots and take them to competitions."
      />
      <Supporters />
      <PartnerCta />
    </>
  )
}
