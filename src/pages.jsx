import catalog from './data/catalog.json'
import About from './pages/About.jsx'
import Landing from './pages/Landing.jsx'
import NotFound from './pages/NotFound.jsx'
import { Library, Scenario, Scenarios } from './pages/Catalog.jsx'
import * as guide from './pages/Guide.jsx'

// The order here is the order of the documentation sidebar.
export const docs = [
  { path: '/docs', label: 'Install and run', title: 'Install and run', description: 'Download CyberRef, start it on Windows, macOS or Linux, and open it in your browser.', Page: guide.Install },
  { path: '/docs/unsigned', label: '“App not signed” warnings', title: '“App not signed” warnings', description: 'Why Windows and macOS warn about CyberRef, how to check your copy, and how to run it.', Page: guide.Unsigned },
  { path: '/docs/search', label: 'Search and shortcuts', title: 'Search and shortcuts', description: 'Find commands and labs with search, the command palette and the keyboard.', Page: guide.Search },
  { path: '/docs/placeholders', label: 'Placeholders', title: 'Placeholders', description: 'Type a target address once and have every command use it.', Page: guide.Placeholders },
  { path: '/docs/labs', label: 'Working through a lab', title: 'Working through a lab', description: 'What a scenario contains, how to filter the list, and how to export one.', Page: guide.Labs },
  { path: '/docs/favorites', label: 'Favorites and recents', title: 'Favorites and recents', description: 'Star what you use often, and know where CyberRef keeps it.', Page: guide.Favorites },
  { path: '/docs/ask', label: 'Ask CyberRef (AI)', title: 'Ask CyberRef', description: 'Set up the optional AI helper that answers questions from CyberRef’s own entries.', Page: guide.Ask },
  { path: '/docs/options', label: 'Command-line options', title: 'Command-line options', description: 'Change the port, or run CyberRef without opening a browser.', Page: guide.Options },
  { path: '/docs/library', label: 'Command library', title: 'Command library', description: `All ${catalog.categories.length} command categories in CyberRef, with samples from each.`, Page: Library },
  { path: '/docs/scenarios', label: 'Scenario catalogue', title: 'Scenario catalogue', description: `The ${catalog.scenarios.length} guided labs in CyberRef, filtered by phase, impact and difficulty.`, Page: Scenarios },
  { path: '/docs/troubleshooting', label: 'Troubleshooting', title: 'Troubleshooting', description: 'Fixes for common problems, and the known issues in the current version.', Page: guide.Troubleshooting },
  { path: '/docs/releases', label: 'Release notes', title: 'Release notes', description: 'What changed in each version of CyberRef.', Page: guide.Releases },
]

const scenarioPages = catalog.scenarios.map((scenario) => ({
  path: `/docs/scenarios/${scenario.id}`,
  title: scenario.title,
  description: `${scenario.subtitle}. Steps, defenses and references for this CyberRef lab.`,
  Page: () => <Scenario scenario={scenario} />,
}))

const landing = {
  path: '/',
  title: 'CyberRef: offline command reference and security labs',
  description: `A ${catalog.commandCount}-command Linux, Windows and Active Directory reference with ${catalog.scenarios.length} guided security labs, in one file that works offline.`,
  Page: Landing,
}

const about = {
  path: '/about',
  title: 'About the developer',
  description: 'Who makes CyberRef, and how to get in touch.',
  Page: About,
}

const notFound = { title: 'Page not found', description: 'This page does not exist.', Page: NotFound }

export const pages = [landing, about, ...docs, ...scenarioPages]

export function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages.find((p) => p.path === path) ?? notFound
  return page === landing ? page : { ...page, title: `${page.title} | CyberRef` }
}
