import Reveal from '../components/Reveal'
import SoftwareSubnav from '../components/software/SoftwareSubnav'
import { softwarePaths } from '../data/software'

// Technology → Software → Architecture: index of the two competition stacks and their subpages
export default function SoftwareArchitecturePage() {
  return (
    <>
      <SoftwareSubnav currentPath={softwarePaths.architecture} />

      <section className="page-container pt-[clamp(32px,4vw,52px)] pb-[clamp(28px,3.5vw,44px)]">
        <nav className="software-breadcrumbs" aria-label="Breadcrumb">
          <a href={softwarePaths.hub}>Software</a>
          <span className="software-breadcrumbs__sep" aria-hidden="true">/</span>
          <span className="software-breadcrumbs__current">Architecture</span>
        </nav>
        <h1 className="display-heading mt-[18px] text-h1 leading-[1.1]">Architecture</h1>
      </section>

      <section>
        <div className="page-container section-pad pt-[44px]">
          <div className="grid gap-[24px] md:grid-cols-2">
            <Reveal className="tech-card flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-[12px]">
                <span className="software-stack-badge">ROS 2 Humble</span>
                <span className="eyebrow">21 Packages</span>
              </div>
              <h2 className="display-heading mt-[18px] text-h3">
                <a href={softwarePaths.robocupHome} className="inline-flex items-center gap-[8px]">
                  RoboCup@Home <span className="tech-card__arrow" aria-hidden="true">→</span>
                </a>
              </h2>
              <p className="mt-[12px] leading-relaxed text-body">
                Speech and human–robot interaction, grasping and manipulation, semantic mapping, and operator tools for service robots.
              </p>
              <div className="software-guide-links software-guide-links--two">
                <a className="software-guide-mini-link" href={softwarePaths.hri}>
                  Audio &amp; HRI <span aria-hidden="true">→</span>
                </a>
                <a className="software-guide-mini-link" href={softwarePaths.grasping}>
                  Grasping &amp; manipulation <span aria-hidden="true">→</span>
                </a>
                <a className="software-guide-mini-link" href={softwarePaths.semanticMapping}>
                  Semantic mapping <span aria-hidden="true">→</span>
                </a>
                <a className="software-guide-mini-link" href={softwarePaths.systemTools}>
                  System tools &amp; UI <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="tech-card flex flex-col" delay={80}>
              <div className="flex flex-wrap items-center justify-between gap-[12px]">
                <span className="software-stack-badge">ROS 1 Noetic</span>
                <span className="eyebrow">4 Packages · 2024–2026</span>
              </div>
              <h2 className="display-heading mt-[18px] text-h3">
                <a href={softwarePaths.barnChallenge} className="inline-flex items-center gap-[8px]">
                  BARN Challenge <span className="tech-card__arrow" aria-hidden="true">→</span>
                </a>
              </h2>
              <p className="mt-[12px] leading-relaxed text-body">
                Navigation benchmarking. Optuna planner tuning on ROS 1 Noetic and the 2024–2026 competition repositories.
              </p>
              <div className="software-guide-links">
                <a className="software-guide-mini-link" href={`${softwarePaths.barnChallenge}#data-flow`}>
                  Tuning workflow <span aria-hidden="true">→</span>
                </a>
                <a className="software-guide-mini-link" href={`${softwarePaths.barnChallenge}#competition-repos`}>
                  Competition repositories <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
