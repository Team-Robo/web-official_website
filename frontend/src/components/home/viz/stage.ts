// Shared by the canvas pictures of the "One Robot, Four Skills" section (navigation.ts, grasp.ts)

export type Viz = {
  start: () => void
  stop: () => void
  /** Stops everything and lets go of the canvas */
  destroy: () => void
}

// `still`: draw only the final picture, never animate
export type VizOptions = { still: boolean; onReadout?: (text: string) => void }
export type CreateViz = (canvas: HTMLCanvasElement, options: VizOptions) => Promise<Viz>

// The site's colours (theme.css), for drawing on a canvas
export function themeColors() {
  const styles = getComputedStyle(document.documentElement)
  const read = (name: string) => styles.getPropertyValue(name).trim()
  return { cyan: read('--color-logo-cyan'), ink: read('--color-ink'), muted: read('--color-muted'), lineStrong: read('--color-line-strong') }
}

export type Surface = { context: CanvasRenderingContext2D; size: { width: number; height: number }; release: () => void }

// Keeps the canvas as sharp as the screen, and redraws it whenever its size changes. Sizes are layout pixels
// (clientWidth), which the page zoom on very wide screens (index.css) doesn't affect; the zoom only adds sharpness.
// The caller draws the first picture itself.
export function fitCanvas(canvas: HTMLCanvasElement, draw: () => void): Surface {
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas 2D is not available')
  const size = { width: 0, height: 0 }
  const resize = () => {
    const zoom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-zoom')) || 1
    const ratio = Math.min(2, (window.devicePixelRatio || 1) * zoom)
    size.width = canvas.clientWidth
    size.height = canvas.clientHeight
    canvas.width = Math.round(size.width * ratio)
    canvas.height = Math.round(size.height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }
  resize()
  const observer = new ResizeObserver(() => {
    resize()
    draw()
  })
  observer.observe(canvas)
  return { context, size, release: () => observer.disconnect() }
}
