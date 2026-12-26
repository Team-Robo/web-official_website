// Interactive 3D robot (drag to rotate, scroll to zoom), with the static photo as poster and fallback.
// Galaxea R1 model: https://github.com/userguide-galaxea/robot_descriptions (r1_description/, commit 72008ea9);
// the repo has no licence, so permission from Galaxea is needed before public use.
//
// As soon as the page opens, the 3D code (RobotViewerCanvas, three.js, its own chunk) and the model file start
// downloading side by side; the 3D canvas itself is only created when the viewer is about to scroll into view.
// Until it's ready the poster shows instead, so the box is never empty. The poster is a render of the model from the
// starting view, so the switch to 3D is barely visible. Where WebGL is missing (some browsers and computers turn it
// off) or loading fails, the 360° pictures take over (RobotSpin): dragging turns the robot there too, just without zoom.

import { Component, lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { RobotModel } from '../../data/robots'
import { fetchModel } from './modelCache'
import RobotSpin from './RobotSpin'

const loadCanvas = () => import('./RobotViewerCanvas')
const RobotViewerCanvas = lazy(loadCanvas)

type RobotViewerProps = {
  model: RobotModel
  fallbackImage: { src: string; alt: string }
  // The 360° pictures (robotVisuals.ts), shown instead of the 3D model when it can't be
  spin?: string
}

class ErrorBoundary extends Component<{ onError: (error: unknown) => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    this.props.onError(error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

// Checked once per page. The built HTML assumes 3D works; the browser then corrects it
let webGL: boolean | undefined
const checkWebGL = () => (webGL ??= hasWebGL())
const noChanges = () => () => {}

export default function RobotViewer({ model, fallbackImage, spin }: RobotViewerProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  // near: about to scroll into view (time to create the 3D canvas)
  const [near, setNear] = useState(false)
  const canShow3D = useSyncExternalStore(noChanges, checkWebGL, () => true)
  const [progress, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const status = canShow3D ? progress : 'failed'
  const [spinReady, setSpinReady] = useState(false)

  // Start both downloads right away (not when the viewer scrolls near), so the model is ready sooner. Errors are
  // left to the canvas, which reports them through onError.
  useEffect(() => {
    if (!checkWebGL()) return
    loadCanvas().catch(() => {})
    fetchModel(model.url).catch(() => {})
  }, [model.url])

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const nearObserver = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '400px 0px' })
    nearObserver.observe(box)
    return () => {
      nearObserver.disconnect()
    }
  }, [])

  const fail = (error?: unknown) => {
    console.error('RobotViewer: showing the poster instead of the 3D model.', error)
    setStatus('failed')
  }

  return (
    <div ref={boxRef} className="robot-viewer" data-model={model.url}>
      {/* Poster while the model loads, and the fallback if it can't be shown */}
      <img
        src={fallbackImage.src}
        alt={fallbackImage.alt}
        className={`robot-viewer__poster ${status === 'ready' || spinReady ? 'robot-viewer__poster--hidden' : ''}`}
        aria-hidden={status === 'ready' || spinReady}
      />

      {/* No 3D here: the same robot as pictures from all around, turned by dragging (only loaded in that case) */}
      {status === 'failed' && spin && <RobotSpin src={spin} alt={fallbackImage.alt} onReady={() => setSpinReady(true)} />}

      {near && status !== 'failed' && (
        <ErrorBoundary onError={fail}>
          <Suspense fallback={null}>
            <div className={`robot-viewer__stage ${status === 'ready' ? 'robot-viewer__stage--ready' : ''}`} role="img" aria-label={`${fallbackImage.alt}, 3D model`}>
              <RobotViewerCanvas
                model={model}
                onReady={() => setStatus('ready')}
                onError={fail}
              />
            </div>
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  )
}
