import { Fragment } from 'react'
import type { ArchitectureDiagramData } from '../../data/software'

type ArchitectureDiagramProps = {
  diagram: ArchitectureDiagramData
}

// Native dark/cyan responsive pipeline diagram for architecture guide pages
export default function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  const colClass = diagram.cols === 4 ? 'flow-stages--4' : 'flow-stages--3'

  const scrollToAnchor = (anchor: string) => {
    document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="software-diagram">
      <div className={`flow-stages ${colClass}`}>
        {diagram.stages.map((stage, stageIndex) => (
          <Fragment key={stage.title}>
            <div className="flow-stage">
              <p className="flow-stage__title">{stage.title}</p>
              <div className="flow-nodes">
                {stage.nodes.map((node, nodeIndex) => {
                  const content = (
                    <>
                      <span className="flow-node__head">
                        <span>{node.label}</span>
                        {node.href && (
                          <span className="flow-node__indicator flow-node__indicator--link" aria-hidden="true">
                            →
                          </span>
                        )}
                        {!node.href && node.anchor && (
                          <span className="flow-node__indicator" aria-hidden="true">
                            ↓
                          </span>
                        )}
                      </span>
                      {node.sub && <span className="flow-node__sub">{node.sub}</span>}
                    </>
                  )

                  return (
                    <Fragment key={node.label}>
                      {node.href ? (
                        <a href={node.href} className="flow-node flow-node--clickable">
                          {content}
                        </a>
                      ) : node.anchor ? (
                        <button
                          type="button"
                          className="flow-node flow-node--clickable text-left"
                          onClick={() => scrollToAnchor(node.anchor!)}
                        >
                          {content}
                        </button>
                      ) : (
                        <div className="flow-node">{content}</div>
                      )}
                      {stage.chained && nodeIndex < stage.nodes.length - 1 && (
                        <span className="flow-subarrow" aria-hidden="true">
                          ↓
                        </span>
                      )}
                    </Fragment>
                  )
                })}
              </div>
            </div>

            {stageIndex < diagram.stages.length - 1 && (
              <div className="flow-arrow" aria-hidden="true">
                <span className="flow-arrow__icon">→</span>
                {diagram.arrows[stageIndex] && <span>{diagram.arrows[stageIndex]}</span>}
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {diagram.feedback && (
        <div className="flow-feedback">
          <span aria-hidden="true">↺</span>
          <span>{diagram.feedback}</span>
        </div>
      )}

      <p className="software-diagram__caption">{diagram.caption}</p>
    </div>
  )
}
