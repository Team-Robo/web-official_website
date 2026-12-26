import { robocupChallenges } from '../../data/site'
import Reveal from '../Reveal'

// The four RoboCup@Home challenges between thin lines, in the same style as the BARN results (AchievementCards.tsx)
export default function ChallengeRow() {
  return (
    <Reveal as="ul" className="record record--four">
      {robocupChallenges.map((challenge) => (
        <li key={challenge.name} className="record__item">
          <h3 className="display-heading text-base leading-[1.3] lg:text-lead">{challenge.name}</h3>
          <p className="text-sm leading-relaxed text-body">{challenge.text}</p>
        </li>
      ))}
    </Reveal>
  )
}
