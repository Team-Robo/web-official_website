import { useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode, type Ref } from 'react'

type RevealProps<T extends ElementType> = {
  /** The element to render (default: a <div>) */
  as?: T
  /** Milliseconds to wait before appearing, to stagger items in a row */
  delay?: number
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children'>

// Fades a block up into place the first time it is scrolled to ([data-reveal] in components.css). Only blocks that start
// below the screen are ever hidden, and never for "reduce motion" visitors, so nothing can stay invisible.
export default function Reveal<T extends ElementType = 'div'>({ as, delay = 0, children, ...rest }: RevealProps<T>) {
  const ref = useRef<HTMLElement>(null)
  const Tag: ElementType = as ?? 'div'

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < window.innerHeight) return
    element.dataset.reveal = 'waiting'
    let done = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also shown when it's already above the screen (a jump to a link further down the page)
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        observer.disconnect()
        element.style.setProperty('--reveal-delay', `${delay}ms`)
        element.dataset.reveal = 'shown'
        // Once in place, hand the element back to its own styles (cards have their own hover transitions)
        done = window.setTimeout(() => delete element.dataset.reveal, delay + 700)
      },
      { threshold: 0.08 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      window.clearTimeout(done)
      delete element.dataset.reveal
    }
  }, [delay])

  return (
    <Tag ref={ref as Ref<HTMLElement>} {...rest}>
      {children}
    </Tag>
  )
}
