import { softwarePaths } from '../../data/software'

type SoftwareSubnavProps = {
  currentPath: string
}

// Sticky 3-tab sub-navigation shared by /technology/software and all its subpages
export default function SoftwareSubnav({ currentPath }: SoftwareSubnavProps) {
  const tabs = [
    { href: softwarePaths.hub, label: 'Software', active: currentPath === softwarePaths.hub },
    { href: softwarePaths.repositories, label: 'Repositories', active: currentPath === softwarePaths.repositories },
    {
      href: softwarePaths.architecture,
      label: 'Architecture',
      active: currentPath === softwarePaths.architecture || currentPath.startsWith(`${softwarePaths.architecture}/`),
    },
  ]

  return (
    <div className="software-subnav" role="navigation" aria-label="Software sections">
      <div className="page-container software-subnav__inner">
        <div className="software-subnav__tabs">
          {tabs.map((tab) => (
            <a key={tab.href} href={tab.href} className="software-subnav__tab" aria-current={tab.active ? 'page' : undefined}>
              {tab.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
