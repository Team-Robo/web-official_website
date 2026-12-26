import Reveal from './Reveal'
import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: ReactNode
  /** Max width of the title — tune it so the title breaks into the same lines as the Figma */
  titleClassName?: string
  /** Max width of the description paragraph */
  descriptionClassName?: string
  /** Extra content under the description, e.g. buttons (Join Us page) */
  children?: ReactNode
  /** A photo beside the text on large screens (under it on small ones), framed like the Home page's photo hero */
  image?: { src: string; alt: string }
}

// Title block at the top of inner pages (About, Competitions, …). The grey band of the next section
// separates it from the rest of the page.
export default function PageHero({
  eyebrow,
  title,
  description,
  titleClassName = 'max-w-[880px]',
  descriptionClassName = 'max-w-[720px]',
  children,
  image,
}: PageHeroProps) {
  const text = (
    <>
      {eyebrow && <p className="eyebrow eyebrow--accent mb-[20px]">{eyebrow}</p>}

      <h1 className={`display-heading text-h1 leading-[1.1] ${titleClassName}`}>{title}</h1>

      {description && <p className={`mt-[24px] lead text-body ${descriptionClassName}`}>{description}</p>}

      {children}
    </>
  )

  const spacing = 'pt-[clamp(56px,7vw,112px)] pb-[clamp(48px,6vw,88px)]'
  if (!image) return <section className={`page-container ${spacing}`}>{text}</section>

  return (
    <section
      className={`page-container ${spacing} grid items-center gap-[48px] lg:grid-cols-2 lg:gap-[64px]`}
    >
      <div className="min-w-0">{text}</div>
      <Reveal className="hero-media aspect-[4/3] w-full" delay={150}>
        <img src={image.src} alt={image.alt} />
      </Reveal>
    </section>
  )
}
