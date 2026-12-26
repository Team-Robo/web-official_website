import { useEffect, useRef } from 'react'
import { instagramUrl } from '../../data/links'

// Elfsight Instagram feed ("Untitled Instagram Feed" in the Elfsight dashboard). The feed's look and which posts it
// shows are set in Elfsight, not here. To use another feed, change the app id below.
const ELFSIGHT_SCRIPT = 'https://elfsightcdn.com/platform.js'
const ELFSIGHT_APP_ID = '19190ee5-941d-42ba-a7c8-f868a75db4da'

// Hides the feed's own profile row (picture, counts, Follow button): the heading and button above the feed replace it.
// The feed is drawn in a shadow root, which the site's own CSS can't reach, so the rule is added inside it.
const FEED_CSS = '.es-header-main-container { display: none !important; }'

function styleFeed(host: HTMLElement) {
  const root = host.querySelector('.es-embed-root')?.shadowRoot
  if (!root || root.querySelector('style[data-site]')) return
  const style = document.createElement('style')
  style.dataset.site = ''
  style.textContent = FEED_CSS
  root.append(style)
}

export default function InstagramFeed() {
  const hostRef = useRef<HTMLDivElement>(null)

  // Elfsight's script finds the widget <div> on the page and rebuilds it with the feed. That <div> is created here
  // rather than rendered by React: React never touches what's inside `host`, so it can't end up with a second feed
  // next to the one Elfsight built (which happened on hot reloads). The script is loaded once.
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const widget = document.createElement('div')
    widget.className = `elfsight-app-${ELFSIGHT_APP_ID}`
    widget.setAttribute('data-elfsight-app-lazy', '')
    host.replaceChildren(widget)

    const observer = new MutationObserver(() => styleFeed(host))
    observer.observe(host, { childList: true, subtree: true })

    if (!document.querySelector(`script[src="${ELFSIGHT_SCRIPT}"]`)) {
      const script = document.createElement('script')
      script.src = ELFSIGHT_SCRIPT
      script.async = true
      document.body.appendChild(script)
    }
    return () => {
      observer.disconnect()
      host.replaceChildren()
    }
  }, [])

  return (
    <section className="page-container section-pad">
      {/* Always shown, so the section isn't empty while the widget loads (or if it can't load) */}
      <div className="mb-[32px] flex flex-col items-start gap-[24px] md:mb-[56px] md:flex-row md:items-end md:justify-between">
        <div className="section-head">
          <h2 className="display-heading text-h2">From the Lab</h2>
          <p className="lead text-body">Competition runs, workshops and behind-the-scenes moments, posted first on Instagram.</p>
        </div>
        <a href={instagramUrl} target="_blank" rel="noreferrer" className="btn btn--primary shrink-0">
          Follow @robo_at_eee
        </a>
      </div>
      <div ref={hostRef} />
    </section>
  )
}
