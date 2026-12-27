import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import SoftwareSubnav from '../components/software/SoftwareSubnav'
import { githubRepo } from '../data/links'
import {
  softwareCategories,
  softwarePaths,
  softwareRepositories,
  type SoftwareCategoryId,
  type SoftwareRepository,
} from '../data/software'

type CategoryTab = 'all' | SoftwareCategoryId

const noChanges = () => () => {}
const useAddress = () => new URLSearchParams(useSyncExternalStore(noChanges, () => window.location.search, () => ''))

const validCategoryIds = new Set<string>(['all', ...softwareCategories.map((c) => c.id)])
const categoryNames: Record<SoftwareCategoryId, string> = Object.fromEntries(
  softwareCategories.map((c) => [c.id, c.name]),
) as Record<SoftwareCategoryId, string>

function RepoCard({ item }: { item: SoftwareRepository }) {
  const guideLink = item.guideAnchor ? `${item.guideHref}#${item.guideAnchor}` : item.guideHref

  return (
    <li id={item.id} className="software-repo-card">
      <h3 className="software-repo-card__title">
        <a href={githubRepo(item.repo)} target="_blank" rel="noreferrer">
          {item.title} <span className="tech-card__arrow" aria-hidden="true">↗</span>
        </a>
      </h3>
      <a href={githubRepo(item.repo)} target="_blank" rel="noreferrer" className="repo-chip mt-[10px]">
        {item.repo}
      </a>
      <p className="software-repo-card__desc">{item.description}</p>
      <div className="software-repo-card__footer">
        <a href={guideLink} className="software-repo-card__guide">
          {item.guideLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
    </li>
  )
}

export default function SoftwareRepositoriesPage() {
  const address = useAddress()
  const initialCat = address.get('category')
  const [pickedCategory, setPickedCategory] = useState<CategoryTab | undefined>()
  const [query, setQuery] = useState('')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeCategory: CategoryTab =
    pickedCategory ?? (initialCat && validCategoryIds.has(initialCat) ? (initialCat as CategoryTab) : 'all')

  const tabs: { id: CategoryTab; name: string; count: number }[] = [
    { id: 'all', name: 'All', count: softwareRepositories.length },
    ...softwareCategories.map((cat) => ({
      id: cat.id as CategoryTab,
      name: cat.name,
      count: softwareRepositories.filter((r) => r.category === cat.id).length,
    })),
  ]

  const selectCategory = (next: CategoryTab) => {
    setPickedCategory(next)
    const url = next === 'all' ? window.location.pathname : `${window.location.pathname}?${new URLSearchParams({ category: next })}`
    window.history.replaceState(null, '', url)
  }

  const onTabKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[
      event.key
    ]
    if (next === undefined) return
    event.preventDefault()
    selectCategory(tabs[next].id)
    tabRefs.current[next]?.focus({ preventScroll: true })
  }

  const normalized = query.trim().toLowerCase()
  const filtered = softwareRepositories.filter((item) => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory
    if (!matchCategory) return false
    if (!normalized) return true
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.repo.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized) ||
      categoryNames[item.category].toLowerCase().includes(normalized)
    )
  })

  const showGrouped = activeCategory === 'all' && !normalized

  return (
    <>
      <SoftwareSubnav currentPath={softwarePaths.repositories} />

      <section className="page-container pt-[clamp(32px,4vw,52px)] pb-[clamp(28px,3.5vw,44px)]">
        <nav className="software-breadcrumbs" aria-label="Breadcrumb">
          <a href={softwarePaths.hub}>Software</a>
          <span className="software-breadcrumbs__sep" aria-hidden="true">/</span>
          <span className="software-breadcrumbs__current">Repositories</span>
        </nav>
        <h1 className="display-heading mt-[18px] text-h1 leading-[1.1]">Repositories</h1>
      </section>

      <section>
        <div className="page-container section-pad pt-[40px]">
          <div className="flex flex-col gap-[14px]">
            <div className="flex flex-wrap items-center justify-between gap-[12px]">
              <div className="software-catalog-search">
                <svg
                  className="software-catalog-search__icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter repositories…"
                  aria-label="Filter repositories"
                />
                {query && (
                  <button
                    type="button"
                    className="software-catalog-search__clear"
                    aria-label="Clear filter"
                    onClick={() => setQuery('')}
                  >
                    ✕
                  </button>
                )}
              </div>
              <span className="font-code text-xs text-muted">
                {filtered.length} / {softwareRepositories.length}
              </span>
            </div>

            <div role="tablist" aria-label="Software categories" className="department-tabs software-category-tabs">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  tabIndex={activeCategory === tab.id ? 0 : -1}
                  className="department-tabs__tab"
                  onClick={() => selectCategory(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span>{tab.name}</span>
                  <span className="software-tab-count">{tab.count}</span>
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="software-empty-state">
              <p>
                No repositories match “<strong className="text-ink">{query}</strong>”.
              </p>
              <button
                type="button"
                className="btn btn--outline mt-[16px] cursor-pointer"
                onClick={() => {
                  selectCategory('all')
                  setQuery('')
                }}
              >
                Reset filters
              </button>
            </div>
          ) : showGrouped ? (
            softwareCategories.map((cat) => {
              const items = softwareRepositories.filter((item) => item.category === cat.id)
              return (
                <div key={cat.id} className="software-catalog-group">
                  <div className="software-catalog-group__header">
                    <h2 className="display-heading text-h3">{cat.name}</h2>
                    <span className="font-code text-xs text-muted">{items.length}</span>
                  </div>
                  <ul className="software-repo-grid">
                    {items.map((item) => (
                      <RepoCard key={item.id} item={item} />
                    ))}
                  </ul>
                </div>
              )
            })
          ) : (
            <ul className="software-repo-grid mt-[24px]">
              {filtered.map((item) => (
                <RepoCard key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
