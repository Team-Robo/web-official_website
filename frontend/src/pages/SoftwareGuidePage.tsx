import { Fragment } from 'react'
import ArchitectureDiagram from '../components/software/ArchitectureDiagram'
import RichText from '../components/software/RichText'
import SoftwareSubnav from '../components/software/SoftwareSubnav'
import { githubRepo } from '../data/links'
import { softwarePaths, type SoftwareGuide } from '../data/software'

const mobileArchLinks = [
  { href: softwarePaths.architecture, label: 'All architectures' },
  { href: softwarePaths.robocupHome, label: 'RoboCup@Home' },
  { href: softwarePaths.hri, label: 'Audio & HRI' },
  { href: softwarePaths.grasping, label: 'Grasping' },
  { href: softwarePaths.semanticMapping, label: 'Semantic mapping' },
  { href: softwarePaths.systemTools, label: 'System tools & UI' },
  { href: softwarePaths.barnChallenge, label: 'BARN Challenge' },
]

function ArchitectureSidebar({ currentPath }: { currentPath: string }) {
  const linkClass = (nested = false) => `software-sidebar__link${nested ? ' software-sidebar__link--nested' : ''}`

  return (
    <aside className="software-sidebar" aria-label="Architecture navigation">
      <div className="software-sidebar__group">
        <p className="software-sidebar__title">Architecture</p>
        <a href={softwarePaths.architecture} className={linkClass()}>
          ← All architectures
        </a>
      </div>

      <div className="software-sidebar__group">
        <p className="software-sidebar__title">RoboCup@Home · ROS 2</p>
        <a
          href={softwarePaths.robocupHome}
          className={linkClass()}
          aria-current={currentPath === softwarePaths.robocupHome ? 'page' : undefined}
        >
          Stack overview
        </a>
        <a
          href={softwarePaths.hri}
          className={linkClass(true)}
          aria-current={currentPath === softwarePaths.hri ? 'page' : undefined}
        >
          Audio &amp; HRI
        </a>
        <a
          href={softwarePaths.grasping}
          className={linkClass(true)}
          aria-current={currentPath === softwarePaths.grasping ? 'page' : undefined}
        >
          Grasping &amp; manipulation
        </a>
        <a
          href={softwarePaths.semanticMapping}
          className={linkClass(true)}
          aria-current={currentPath === softwarePaths.semanticMapping ? 'page' : undefined}
        >
          Semantic mapping
        </a>
        <a
          href={softwarePaths.systemTools}
          className={linkClass(true)}
          aria-current={currentPath === softwarePaths.systemTools ? 'page' : undefined}
        >
          System tools &amp; UI
        </a>
      </div>

      <div className="software-sidebar__group">
        <p className="software-sidebar__title">BARN Challenge · ROS 1</p>
        <a
          href={softwarePaths.barnChallenge}
          className={linkClass()}
          aria-current={currentPath === softwarePaths.barnChallenge ? 'page' : undefined}
        >
          BARN Challenge
        </a>
      </div>
    </aside>
  )
}

export default function SoftwareGuidePage({ guide }: { guide: SoftwareGuide }) {
  return (
    <>
      <SoftwareSubnav currentPath={guide.href} />

      <div className="page-container software-docs-layout">
        <ArchitectureSidebar currentPath={guide.href} />

        <article className="software-docs-content">
          <nav className="software-mobile-arch-nav" aria-label="Architecture pages">
            {mobileArchLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="software-subnav__tab"
                aria-current={item.href === guide.href ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <nav className="software-breadcrumbs" aria-label="Breadcrumb">
            {guide.breadcrumbs.map((crumb, index) => (
              <Fragment key={crumb.label}>
                {index > 0 && (
                  <span className="software-breadcrumbs__sep" aria-hidden="true">
                    /
                  </span>
                )}
                {crumb.href ? (
                  <a href={crumb.href}>{crumb.label}</a>
                ) : (
                  <span className="software-breadcrumbs__current">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </nav>

          <header className="mt-[20px]">
            <span className="software-stack-badge">{guide.stack}</span>
            <h1 className="display-heading mt-[14px] text-h1 leading-[1.12]">{guide.title}</h1>
            <p className="lead mt-[16px]">{guide.summary}</p>

            {guide.toc.length > 0 && (
              <nav className="software-toc-strip" aria-label="On this page">
                <span className="software-toc-strip__label">On this page</span>
                {guide.toc.map((entry) => (
                  <a key={entry.id} href={`#${entry.id}`} className="software-toc-pill">
                    {entry.label}
                  </a>
                ))}
              </nav>
            )}
          </header>

          <section id="data-flow" className="software-guide-section">
            <h2 className="display-heading text-h2">{guide.diagramHeading}</h2>
            <ArchitectureDiagram diagram={guide.diagram} />
          </section>

          {guide.guideTable && (
            <section id="stack-guides" className="software-guide-section">
              <h2 className="display-heading text-h2">Stack guides</h2>
              <div className="article-table software-table mt-[20px]" role="region" aria-label="Stack guides" tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Guide</th>
                      <th scope="col">What it covers</th>
                      <th scope="col">How to reuse on your own robot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.guideTable.map((row) => (
                      <tr key={row.href}>
                        <th scope="row">
                          <a href={row.href} className="software-table-link">
                            {row.name} <span aria-hidden="true">→</span>
                          </a>
                        </th>
                        <td>{row.covers}</td>
                        <td>
                          <RichText segments={row.reuse} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {guide.parts && (
            <section id="component-breakdown" className="software-guide-section">
              <h2 className="display-heading text-h2">Component breakdown</h2>
              <div className="mt-[20px] grid gap-[16px]">
                {guide.parts.map((part) => (
                  <div key={part.id} id={part.id} className="software-part-card">
                    <h3 className="display-heading text-h3">{part.title}</h3>
                    <div className="mt-[10px] flex flex-wrap gap-[8px]">
                      {part.repos.map((repo) => (
                        <a key={repo} href={githubRepo(repo)} target="_blank" rel="noreferrer" className="repo-chip">
                          {repo} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                    <div className="mt-[16px] grid gap-[12px] leading-relaxed text-body">
                      <p>
                        <strong className="font-semibold text-ink">What it does:</strong> <RichText segments={part.what} />
                      </p>
                      <p>
                        <strong className="font-semibold text-ink">How to use on your own robot:</strong>{' '}
                        <RichText segments={part.how} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {guide.steps && (
            <section id="reuse-steps" className="software-guide-section">
              <h2 className="display-heading text-h2">{guide.steps.heading}</h2>
              <ol className="software-steps mt-[20px]">
                {guide.steps.items.map((item, index) => (
                  <li key={index}>
                    <div>
                      <RichText segments={item} />
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-[22px]">
                <a href={githubRepo(guide.steps.cta.repo)} target="_blank" rel="noreferrer" className="btn btn--primary">
                  {guide.steps.cta.label} ({guide.steps.cta.repo}) <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>
          )}

          {guide.interfaces && (
            <section id="ros-interfaces" className="software-guide-section">
              <div className="flex flex-wrap items-baseline justify-between gap-[12px]">
                <h2 className="display-heading text-h2">Key ROS interfaces</h2>
                <span className="eyebrow">Click to copy</span>
              </div>
              <div className="article-table software-table mt-[20px]" role="region" aria-label="Key ROS interfaces" tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Part / Interface</th>
                      <th scope="col">Package</th>
                      <th scope="col">Primary ROS 2 Interface / Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.interfaces.map((row, index) => (
                      <tr key={index}>
                        <th scope="row">
                          <RichText segments={row.part} />
                        </th>
                        <td>
                          <RichText segments={row.pkg} />
                        </td>
                        <td>
                          <RichText segments={row.iface} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {guide.competitionRepos && (
            <section id="competition-repos" className="software-guide-section">
              <h2 className="display-heading text-h2">Competition repositories</h2>
              <p className="mt-[10px] leading-relaxed text-body">
                Follow the setup and evaluation instructions for the year you want to reproduce.
              </p>
              <ul className="software-repo-grid mt-[22px]">
                {guide.competitionRepos.map((item) => (
                  <li key={item.repo} className="software-repo-card">
                    <span className="eyebrow eyebrow--accent">{item.year}</span>
                    <h3 className="software-repo-card__title mt-[8px]">
                      <a href={githubRepo(item.repo)} target="_blank" rel="noreferrer">
                        {item.title} <span className="tech-card__arrow" aria-hidden="true">↗</span>
                      </a>
                    </h3>
                    <a href={githubRepo(item.repo)} target="_blank" rel="noreferrer" className="repo-chip mt-[10px]">
                      {item.repo}
                    </a>
                    <p className="software-repo-card__desc">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guide.note && (
            <p className="software-guide-note">
              <RichText segments={guide.note} />
            </p>
          )}

          <nav className="software-guide-pager" aria-label="Adjacent guides">
            {guide.prev ? (
              <a href={guide.prev.href} className="btn btn--outline">
                <span aria-hidden="true">←</span> {guide.prev.label}
              </a>
            ) : (
              <a href={softwarePaths.architecture} className="btn btn--outline">
                <span aria-hidden="true">←</span> Architecture
              </a>
            )}
            {guide.next ? (
              <a href={guide.next.href} className="btn btn--primary">
                {guide.next.label} <span aria-hidden="true">→</span>
              </a>
            ) : (
              <a href={softwarePaths.repositories} className="btn btn--soft-teal">
                Repositories <span aria-hidden="true">→</span>
              </a>
            )}
          </nav>
        </article>
      </div>
    </>
  )
}
