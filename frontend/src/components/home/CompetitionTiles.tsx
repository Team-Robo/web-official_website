import barnPhoto from '../../assets/competitions/track-1-left.webp'
import robotPhoto from '../../assets/home/r1-lab.webp'
import Reveal from '../Reveal'

const tiles = [
  {
    href: '/competitions/robocup-home-2027',
    photo: robotPhoto,
    alt: 'The Galaxea R1 robot standing in the team’s lab',
    position: '50% 30%',
    eyebrow: 'RoboCup@Home · June 2027',
    title: 'A Helper for the Home',
    text: 'Open Platform League in Nuremberg: guests to greet, objects to fetch, people to follow.',
    link: 'RoboCup@Home 2027',
  },
  {
    href: '/competitions#barn',
    photo: barnPhoto,
    alt: 'Team members with the Clearpath Jackal robot in the BARN Challenge arena at ICRA',
    position: '50% 50%',
    eyebrow: 'ICRA BARN Challenge · 2024–2026',
    title: 'Navigation in Tight Spaces',
    text: 'Getting a Clearpath Jackal through cluttered obstacle courses as fast as it safely can.',
    link: 'BARN results',
  },
]

// The two competitions, each a large photo that links to its page
export default function CompetitionTiles() {
  return (
    <section className="home-section home-section--alt">
      <div className="page-container">
        <Reveal className="section-head">
          <h2 className="display-heading text-h2">Where We Compete</h2>
          <p className="lead">Three years of tight-space navigation at ICRA. Next, a home.</p>
        </Reveal>
        <div className="mt-[40px] grid gap-[20px] md:mt-[56px] md:grid-cols-2">
          {tiles.map((tile, index) => (
            <Reveal key={tile.href} delay={index * 100}>
              <a href={tile.href} className="photo-tile">
                <img src={tile.photo} alt={tile.alt} loading="lazy" style={{ objectPosition: tile.position }} />
                <div className="photo-tile__text">
                  <p className="eyebrow eyebrow--accent">{tile.eyebrow}</p>
                  <h3 className="display-heading text-h3">{tile.title}</h3>
                  <p className="max-w-[44ch]">{tile.text}</p>
                  <span className="arrow-link">
                    {tile.link} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
