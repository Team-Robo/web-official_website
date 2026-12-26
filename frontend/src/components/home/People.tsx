import teamPhoto from '../../assets/competitions/robocup-home-team.webp'
import { memberCount, supporters } from '../../data/home'
import Reveal from '../Reveal'

// The team photo with a call to join, and the line naming who supports the team
export default function People() {
  return (
    <section className="home-section">
      <div className="page-container">
        <div className="grid gap-[40px] lg:grid-cols-12 lg:items-center lg:gap-x-[32px]">
          <Reveal className="section-head lg:col-span-5">
            <p className="eyebrow eyebrow--accent">The team</p>
            <h2 className="display-heading text-h2">Built by {memberCount} Students</h2>
            <p className="lead">
              Software, hardware and operations, from EEE, MAE, CCDS and beyond. No robotics experience needed to start.
            </p>
            <div className="actions mt-[8px]">
              <a href="/join" className="btn btn--primary">
                Join the Team
              </a>
              <a href="/team" className="arrow-link">
                Meet the team <span aria-hidden="true">→</span>
              </a>
              <a href="/about" className="arrow-link">
                About us <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
          <Reveal className="hero-media lg:col-span-7">
            <img src={teamPhoto} alt="Team Robo members standing with the Galaxea R1 robot in the lab" width={1744} height={1126} loading="lazy" />
          </Reveal>
        </div>
        <div className="supporters">
          <p>
            <span className="eyebrow mr-[16px]">Supported by</span>
            {supporters.join(' · ')}
          </p>
          <a href="/sponsors" className="arrow-link">
            Sponsors <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
