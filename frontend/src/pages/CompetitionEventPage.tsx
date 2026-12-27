import Reveal from '../components/Reveal'
import RobotTabs from '../components/competitions/RobotTabs'
import TrackPhotos from '../components/competitions/TrackPhotos'
import PhotoCreditLine from '../components/PhotoCreditLine'
import SocialIcon from '../components/SocialIcon'
import MemberLinks from '../components/team/MemberLinks'
import { instagramUrl, youtubeEmbedUrl } from '../data/links'
import { platforms, softwarePortal, type CompetitionEvent } from '../data/site'


type CompetitionEventPageProps = { event: CompetitionEvent }

// Page for one competition from the header dropdown. Shows a "coming soon" placeholder until the page content is
// written. Otherwise one section per field of the event (see CompetitionEvent in site.ts), in this order: overview
// with the team photo beside it, more photos, Meet Our Robot, video, Team Description Paper, Software Release Portal, Team and Contact. Each is a
// direct child of <main>, so the sections alternate page colour / grey band automatically.
export default function CompetitionEventPage({ event }: CompetitionEventPageProps) {
  // Each robot as on the Technology page, with this page's own description when the event gives one
  const robots = (event.robots ?? []).flatMap(({ name, description }) => {
    const platform = platforms.find((item) => item.name === name)
    return platform ? [{ ...platform, description: description ?? platform.description }] : []
  })

  return (
    <>
      {/* Title and overview, with the team photo beside them from lg (like the Home page's hero) */}
      <section
        className={`page-container grid items-center gap-[48px] section-pad ${
          event.teamPhoto && !event.comingSoon
            ? 'lg:grid-cols-[minmax(0,1fr)_480px] xl:grid-cols-[minmax(0,1fr)_560px] xl:gap-[64px] min-[1440px]:grid-cols-[minmax(0,1fr)_640px]'
            : ''
        } ${event.comingSoon ? 'min-h-[60vh]' : ''}`}
      >
        <div className="min-w-0">
          <a href="/competitions" className="back-link">
            <span aria-hidden="true">←</span> All competitions
          </a>

          <p className="eyebrow eyebrow--accent mt-[40px]">Competition</p>
          <h1 className="display-heading mt-[16px] text-h1 leading-[1.15]">{event.name}</h1>

          {event.details && <p className="mt-[16px] font-code text-sm tracking-[0.04em] text-primary-dark">{event.details}</p>}

          {event.results && (
            <div className="mt-[32px] flex max-w-[640px] flex-col items-start gap-[20px]">
              <p className="leading-relaxed text-body md:text-lead">{event.results.text}</p>
              <div className="flex flex-wrap gap-[12px]">
                <a href={event.results.url} target="_blank" rel="noreferrer" className="btn btn--primary">
                  View the Results <span aria-hidden="true">↗</span>
                </a>
                {event.code && (
                  <a href={event.code} target="_blank" rel="noreferrer" className="btn btn--outline">
                    <SocialIcon name="github" className="size-[16px]" />
                    Software Release
                  </a>
                )}
              </div>
            </div>
          )}

          {event.overview && (
            <div className="mt-[32px] flex max-w-[760px] flex-col gap-[16px]">
              {event.overview.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-body md:text-lead">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {event.articles && (
            <div className="actions mt-[28px]">
              {event.articles.map((article) => (
                <a key={article.href} href={article.href} className="arrow-link">
                  {article.label} <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          )}

          {event.comingSoon && (
            <div>
              <span className="coming-soon-badge mt-[24px]">
                <span className="status-dot" aria-hidden="true" />
                Coming soon
              </span>
              <p className="mt-[20px] max-w-[560px] leading-relaxed text-body">
                We're putting this page together. Details about the challenge, our robot and our progress will be posted
                here soon. In the meantime, follow us on Instagram for the latest updates.
              </p>
              <div className="mt-[32px] flex flex-wrap gap-[12px]">
                <a href="/competitions" className="btn btn--outline">
                  Back to Competitions
                </a>
                <a href={instagramUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
                  Follow on Instagram
                </a>
              </div>
            </div>
          )}
        </div>

        {/* The team photo, with no fixed shape: the whole photo shows, at its own proportions */}
        {event.teamPhoto && !event.comingSoon && (
          <Reveal as="figure" className="hero-media w-full" delay={150}>
            <img src={event.teamPhoto.src} alt={event.teamPhoto.alt} width={event.teamPhoto.width} height={event.teamPhoto.height} />
          </Reveal>
        )}
      </section>

      {event.photos && (
        <section className="page-container section-pad">
          <h2 className="display-heading text-h2">{event.photos.title}</h2>
          <Reveal className="mt-[32px] md:mt-[40px]">
            <TrackPhotos main={event.photos.main} top={event.photos.top} bottom={event.photos.bottom} />
          </Reveal>
          {event.photos.credit && <PhotoCreditLine credit={event.photos.credit} />}
        </section>
      )}

      {robots.length > 0 && (
        <section className="page-container pt-(--section-space)">
          <h2 className="display-heading text-h2">Meet Our Robots</h2>
          {/* Buttons to switch robot, then the chosen one, then a link to the Technology → Hardware page */}
          <RobotTabs robots={robots} />
          <div className="flex flex-col items-center gap-[20px] pb-(--section-space) text-center">
            <p className="max-w-[640px] leading-relaxed text-body md:text-lead">
              Explore more about our robot here
            </p>
            <a href="/technology/hardware" className="btn btn--primary">
              Our Robots <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      )}

      {event.video && (
        <section className="page-container section-pad text-center">
          <h2 className="display-heading text-h2">Robot in Action</h2>
          <p className="mx-auto mt-[16px] max-w-[720px] text-lead leading-relaxed text-body md:text-[1.25rem]">{event.video.description}</p>
          <div className="video-frame mx-auto mt-[32px] md:mt-[48px]">
            <iframe
              src={youtubeEmbedUrl(event.video.url)}
              title={`${event.name}: robot video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {event.paper && (
        <section className="page-container section-pad">
          <h2 className="display-heading text-h2">Team Description Paper</h2>
          <p className="mt-[16px] max-w-[640px] leading-relaxed text-body">{event.paper.description}</p>
          <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
            {event.paper.url ? (
              <a href={event.paper.url} download className="btn btn--primary">
                {event.paper.label} <span aria-hidden="true">↓</span>
              </a>
            ) : (
              <>
                <button type="button" className="btn btn--primary" disabled>
                  {event.paper.label}
                </button>
                <span className="coming-soon-badge">
                  <span className="status-dot" aria-hidden="true" />
                  PDF coming soon
                </span>
              </>
            )}
          </div>
        </section>
      )}

      {event.report && (
        <section className="page-container section-pad">
          <h2 className="display-heading text-h2">Competition Paper</h2>
          <p className="mt-[16px] max-w-[720px] leading-relaxed text-body md:text-lead">{event.report.description}</p>
          <a href={event.report.url} target="_blank" rel="noreferrer" className="btn btn--primary mt-[28px]">
            Read the Paper <span aria-hidden="true">↗</span>
          </a>
        </section>
      )}

      {event.softwarePortal && (
        <section className="page-container section-pad">
          <h2 className="display-heading text-h2">Software Release Portal</h2>
          <p className="mt-[16px] max-w-[720px] leading-relaxed text-body">{softwarePortal.intro}</p>
          <a href={softwarePortal.url} target="_blank" rel="noreferrer" className="btn btn--primary mt-[28px]">
            Visit our Software Release Portal <span aria-hidden="true">↗</span>
          </a>
        </section>
      )}

      {event.contacts && (
        <section className="page-container section-pad">
          <h2 className="display-heading text-h2">Team and Contact</h2>
          {/* One group per role (title above), one card per person */}
          <div className="mt-[32px] flex flex-col gap-[36px] md:mt-[40px]">
            {event.contacts.map((group) => (
              <div key={group.title}>
                <h3 className="eyebrow eyebrow--accent">{group.title}</h3>
                <ul className="mt-[14px] grid gap-[16px] md:grid-cols-2 lg:grid-cols-3">
                  {group.people.map((person) => (
                    <Reveal as="li" key={person.name} className="contact-card">
                      <p className="font-display text-h4 font-bold text-ink">{person.name}</p>
                      {person.role && <p className="mt-[2px] text-sm text-muted">{person.role}</p>}
                      {person.email && (
                        <a href={`mailto:${person.email}`} className="contact-card__email">
                          {person.email}
                        </a>
                      )}
                      <MemberLinks member={person} className="mt-[12px] flex gap-[14px]" />
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* Everyone else, with their profiles, is on the Team page */}
          <a href="/team" className="btn btn--primary mt-[28px]">
            All team members <span aria-hidden="true">→</span>
          </a>
        </section>
      )}
    </>
  )
}
