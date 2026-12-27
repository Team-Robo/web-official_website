import type { BlogPost } from '../data/blogPosts'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function BlogArticlePage({ post }: { post: BlogPost }) {
  return (
    <article className="page-container pb-(--section-space)">
      <header className="mx-auto max-w-[960px] pt-[clamp(40px,6vw,80px)] pb-[clamp(28px,4vw,48px)]">
        <a className="back-link" href="/blog">
          <span aria-hidden="true">←</span> All articles
        </a>
        <p className="eyebrow eyebrow--accent mt-[32px]">{post.topic}</p>
        <h1 className="display-heading mt-[14px] text-h1 leading-[1.13]">{post.title}</h1>
        <p className="lead mt-[20px] max-w-[64ch] text-body">{post.summary}</p>
        <p className="mt-[20px] text-sm text-muted">
          Team Robo@EEE, NTU Singapore <span aria-hidden="true">·</span>{' '}
          <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
        </p>
      </header>

      <figure className="mx-auto max-w-[960px]">
        <div className="media-tile aspect-[4/3] md:aspect-[16/9]">
          <img src={post.photo.src} alt={post.photo.alt} width={post.photo.width} height={post.photo.height} fetchPriority="high" />
        </div>
        <figcaption className="mt-[12px] text-sm text-muted">{post.photo.caption}</figcaption>
      </figure>

      <div className="mx-auto max-w-[70ch]">
        {post.sections.map((section) => (
          <section key={section.title} className="mt-[48px] border-t border-line pt-[28px] md:mt-[56px]">
            <h2 className="display-heading text-h3">{section.title}</h2>
            <div className="mt-[18px] grid gap-[16px] text-pretty leading-[1.7] text-body">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

              {section.steps && (
                <ol className="grid list-decimal gap-[16px] pl-[24px] marker:font-code marker:text-primary-dark">
                  {section.steps.map((step) => (
                    <li key={step.title} className="pl-[6px]">
                      <h3 className="font-semibold text-ink">{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}

              {section.figure && (
                <figure>
                  <img
                    src={section.figure.src}
                    alt={section.figure.alt}
                    width={section.figure.width}
                    height={section.figure.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-[8px]"
                  />
                  <figcaption className="mt-[10px] text-sm text-muted">{section.figure.caption}</figcaption>
                </figure>
              )}

              {section.table && (
                <div className="article-table" role="region" aria-label={section.title} tabIndex={0}>
                  <table>
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.columns.map((cell) => <th key={cell} scope="col">{cell}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map(([first, ...cells]) => (
                        <tr key={first}>
                          <th scope="row">{first}</th>
                          {cells.map((cell, index) => <td key={index}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        ))}

        <aside aria-labelledby="article-sources" className="mt-[48px] border-t border-line pt-[28px] md:mt-[56px]">
          <h2 id="article-sources" className="display-heading text-h3">Sources and code</h2>
          <ul className="mt-[16px] grid gap-[12px]">
            {post.sources.map((source) => (
              <li key={source.href}>
                <a className="text-primary-dark underline decoration-line-strong underline-offset-4 hover:decoration-current" href={source.href}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <a className="btn btn--outline mt-[32px]" href="/blog">
          <span aria-hidden="true">←</span> Back to all articles
        </a>
      </div>
    </article>
  )
}
