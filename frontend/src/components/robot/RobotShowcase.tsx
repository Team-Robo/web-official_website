import type { Platform } from '../../data/site'
import { robotVisuals } from '../../data/robotVisuals'
import RobotViewer from './RobotViewer'

type RobotShowcaseProps = {
  platform: Platform
  /** Picture on the left from lg (the default puts it on the right) */
  flipped?: boolean
  /** Heading level of the robot's name: 2 on the Technology page, 3 under a section heading elsewhere */
  headingLevel?: 2 | 3
  /** A smaller block (the RoboCup@Home page): shorter 3D stage, less padding, no highlights or spec chips */
  compact?: boolean
}

// One robot, as on the Technology page: text on one side (label, name, description, highlights, spec chips, model
// credit), its 3D model or photo on the other. Below lg the text comes first, the picture underneath. Also used on
// the RoboCup@Home event page ("Meet Our Robot").
export default function RobotShowcase({ platform, flipped = false, headingLevel = 2, compact = false }: RobotShowcaseProps) {
  const visual = robotVisuals[platform.name]
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className={`showcase-row grid items-center gap-[32px] lg:grid-cols-2 lg:gap-[72px] ${compact ? 'showcase-row--compact' : ''}`}>
      {visual && (
        <div className={flipped ? 'order-2 lg:order-first' : 'order-2'} data-aos={flipped ? 'fade-right' : 'fade-left'}>
          {visual.model ? (
            <div className={`showcase-model ${visual.stage === 'wide' ? 'showcase-model--wide' : ''} ${compact ? 'showcase-model--compact' : ''}`}>
              <RobotViewer model={visual.model} fallbackImage={visual} />
            </div>
          ) : (
            <div className="showcase-photo">
              <img src={visual.src} alt={visual.alt} loading="lazy" />
            </div>
          )}
        </div>
      )}

      <div>
        <p className="eyebrow eyebrow--accent">{platform.label}</p>
        <Heading className="display-heading mt-[12px] text-h2 leading-[1.15]">{platform.name}</Heading>
        <p className="mt-[20px] max-w-[520px] text-base leading-relaxed text-body md:text-lead">{platform.description}</p>
        {platform.highlights && !compact && (
          <dl className="mt-[28px] flex max-w-[560px] flex-col gap-[18px]">
            {platform.highlights.map((highlight) => (
              <div key={highlight.title} className="platform-highlight">
                <dt className="platform-highlight__title">{highlight.title}</dt>
                <dd className="mt-[4px] text-sm leading-relaxed text-body">{highlight.text}</dd>
              </div>
            ))}
          </dl>
        )}
        {/* Each spec line ("Jetson AGX Orin · High-torque 4WD") becomes one chip per item */}
        {!compact && (
          <ul className="mt-[28px] flex max-w-[560px] flex-wrap gap-[10px]">
            {platform.specs
              .flatMap((line) => line.split(' · '))
              .map((spec) => (
                <li key={spec} className="spec-chip">
                  {spec}
                </li>
              ))}
          </ul>
        )}
        {/* Where a 3D model made by someone else comes from (RobotModel.credits) */}
        {visual?.model?.credits && (
          <p className="model-credit">
            3D model:{' '}
            {visual.model.credits.map((credit, creditIndex) => (
              <span key={credit.href}>
                {creditIndex > 0 && ' · '}
                <a href={credit.href} target="_blank" rel="noreferrer">
                  {credit.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}
