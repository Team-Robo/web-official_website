import PageHero from '../components/PageHero'

// Any address that isn't a page. Vercel serves its built HTML (dist/404.html) with a real 404 status
export default function NotFoundPage() {
  return (
    <PageHero
      eyebrow="Error 404"
      title="Page Not Found"
      description="This page doesn’t exist, or it has moved."
    >
      <div className="actions mt-[32px]">
        <a href="/" className="btn btn--primary">
          Back to Home
        </a>
        <a href="/competitions" className="arrow-link">
          Competitions <span aria-hidden="true">→</span>
        </a>
        <a href="/technology" className="arrow-link">
          Technology <span aria-hidden="true">→</span>
        </a>
      </div>
    </PageHero>
  )
}
