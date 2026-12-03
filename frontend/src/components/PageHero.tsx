import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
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
  descriptionClassName = 'max-w-[560px]',
  children,
  image,
}: PageHeroProps) {
  const text = (
    <>
      <p className="eyebrow eyebrow--accent">{eyebrow}</p>

      <h1 className={`display-heading mt-[20px] text-h1 leading-[1.15] ${titleClassName}`}>{title}</h1>

      {description && <p className={`mt-[24px] leading-relaxed text-muted ${descriptionClassName}`}>{description}</p>}

      {children}
    </>
  )

  const spacing = 'pt-[64px] pb-[64px] md:pt-[112px] md:pb-[80px]'
  if (!image) return <section className={`page-container ${spacing}`}>{text}</section>

  return (
    <section
      className={`page-container ${spacing} grid items-center gap-[48px] lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-[48px] xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-[64px] min-[1440px]:grid-cols-[minmax(0,1fr)_520px] min-[1440px]:gap-[80px]`}
    >
      <div className="min-w-0">{text}</div>
      <div className="hero-media aspect-[4/3] w-full lg:aspect-[520/452] lg:max-w-[520px]" data-aos="fade-left" data-aos-delay="150">
        <img src={image.src} alt={image.alt} />
      </div>
    </section>
  )
}
