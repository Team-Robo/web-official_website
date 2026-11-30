import { platforms } from '../../data/site'
import RobotShowcase from '../robot/RobotShowcase'

export default function Deployments() {
  return (
    // The page's second section, so it gets the grey band (see components.css); its rows alternate inside it
    <section>
      <div className="page-container">
        {/*
          One open showcase per robot (RobotShowcase), no boxes, swapping sides each time from lg. Rows alternate
          grey band / page colour (.showcase-row), so their padding does the spacing.
        */}
        <div>
          {platforms.map((platform, index) => (
            <RobotShowcase key={platform.name} platform={platform} flipped={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
