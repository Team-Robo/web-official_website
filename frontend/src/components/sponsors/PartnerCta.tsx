import { mailTeam } from '../../data/links'
import Reveal from '../Reveal'

// The sponsorship prospectus isn't public: "Request Deck" opens an email asking for it, and the team sends it.
const partnerHref = mailTeam('Partnership with Team Robo')
const deckHref = mailTeam('Sponsorship deck request')

export default function PartnerCta() {
  return (
    <section className="page-container section-pad">
      <Reveal className="grid gap-[28px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-[72px]">
        <h2 className="statement">
          <span className="block">Partner With</span> <span className="block">Team Robo</span>
        </h2>
        <div className="grid gap-[28px]">
          <p className="lead text-body">
            Help NTU students build robots and compete internationally. Tell us what you have in mind, or ask for our
            sponsorship deck.
          </p>
          <div className="actions">
            <a href={partnerHref} className="btn btn--primary">
              Partner With Us
            </a>
            <a href={deckHref} className="arrow-link">
              Request deck <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
