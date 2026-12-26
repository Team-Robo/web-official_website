import { mailTeam } from '../../data/links'

// The sponsorship prospectus isn't public: "Request Deck" opens an email asking for it, and the team sends it.
const partnerHref = mailTeam('Partnership with Team Robo')
const deckHref = mailTeam('Sponsorship deck request')

export default function PartnerCta() {
  return (
    <section className="page-container section-pad">
      <div className="section-head">
        <h2 className="display-heading text-h2">Partner With Team Robo</h2>
        <p className="lead text-body">
          Help NTU students build robots and compete internationally. Tell us what you have in mind, or ask for our
          sponsorship deck.
        </p>
        <div className="actions mt-[8px]">
          <a href={partnerHref} className="btn btn--primary">
            Partner With Us
          </a>
          <a href={deckHref} className="btn btn--outline">
            Request Deck
          </a>
        </div>
      </div>
    </section>
  )
}
