import PageHero from '../components/PageHero'
import { blogPosts } from '../data/blogPosts'

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" description="How we build and test robots at NTU Singapore, from tight turns to apple handovers." />

      <section className="page-container section-plain pb-(--section-space)" aria-label="Blog articles">
        <ul className="grid gap-x-[28px] gap-y-[44px] md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map(({ href, topic, title, summary, photo }) => (
            <li key={href}>
              <a href={href} className="story-card flex h-full flex-col">
                <div className="media-tile aspect-[14/9]">
                  <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" />
                </div>
                <p className="eyebrow eyebrow--accent mt-[22px]">{topic}</p>
                <h2 className="display-heading mt-[10px] text-h3">{title}</h2>
                <p className="mt-[12px] leading-relaxed text-body">{summary}</p>
                <span className="arrow-link mt-auto self-start pt-[16px]">
                  Read the article <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
