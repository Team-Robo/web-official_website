import InstagramFeed from '../components/news/InstagramFeed'
import Stories from '../components/news/Stories'
import PageHero from '../components/PageHero'

// Blog: the team's stories (`stories` in site.ts), then the Instagram feed
export default function NewsPage() {
  return (
    <>
      <PageHero title="Blog" description="Competitions, new robots and what we’re building in the lab." />
      <Stories />
      <InstagramFeed />
    </>
  )
}
