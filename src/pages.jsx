import catalog from './data/catalog.json'
import About from './pages/About.jsx'
import Feedback from './pages/Feedback.jsx'
import { Faq, Privacy, Terms } from './pages/Info.jsx'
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
  { path: '/docs/home-lab', label: 'Build a home lab', title: 'Build a home lab', description: 'Practice safely on your own computer with VirtualBox, DVWA, Metasploitable 2 and a network simulator.', Page: guide.HomeLab },
  { path: '/docs/labs', label: 'Working through a lab', title: 'Working through a lab', description: 'What a scenario contains, how to filter the list, and how to export one.', Page: guide.Labs },
  { path: '/docs/guides', label: 'Guides', title: 'Guides', description: 'Checklists for home labs, AI security, AI agents, machine identities and post-quantum readiness.', Page: guide.Guides },
  { path: '/docs/study', label: 'Study mode', title: 'Study mode', description: 'Track your labs, review flashcards and take quizzes made from CyberRef’s entries.', Page: guide.Study },
  { path: '/docs/notebook', label: 'Case notebook', title: 'Case notebook', description: 'Record notes and commands with their time, then export a report.', Page: guide.Notebook },
  { path: '/docs/favorites', label: 'Favorites and recents', title: 'Favorites and recents', description: 'Star what you use often, and know where CyberRef keeps it.', Page: guide.Favorites },
  { path: '/docs/ask', label: 'Ask CyberRef (AI)', title: 'Ask CyberRef', description: 'Set up the optional AI helper that answers questions, explains commands and quizzes you.', Page: guide.Ask },
  { path: '/docs/packs', label: 'Content packs', title: 'Content packs', description: 'Add commands, labs, guides, quizzes and detections from one signed file, or make your own.', Page: guide.Packs },
  { path: '/docs/options', label: 'Command-line options', title: 'Command-line options', description: 'Change the port, start without a browser, and choose where content packs are kept.', Page: guide.Options },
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
  description: `${catalog.commandCount} Linux, Windows, networking, cloud and security commands and ${catalog.scenarios.length} guided security labs, in one file that works offline.`,
  Page: Landing,
}

const about = {
  path: '/about',
  title: 'About the developer',
  description: 'Who makes CyberRef, and how to get in touch.',
  Page: About,
}

const info = [
  { path: '/feedback', title: 'Give feedback', description: 'Five short questions about CyberRef. Your answers decide what gets fixed and added next.', Page: Feedback },
  { path: '/faq', title: 'Frequently asked questions', description: 'Is CyberRef free, safe and legal? Does it work offline? Do you need the AI? Short answers to common questions.', Page: Faq },
  { path: '/privacy', title: 'Privacy policy', description: 'What the CyberRef website and app do with your data. There are no cookies, analytics or tracking.', Page: Privacy },
  { path: '/terms', title: 'Terms of service', description: 'The terms for using CyberRef: authorized use only, no warranty, and you are responsible for what you run.', Page: Terms },
]

const notFound = { title: 'Page not found', description: 'This page does not exist.', Page: NotFound }

export const pages = [landing, about, ...info, ...docs, ...scenarioPages]

export function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages.find((p) => p.path === path) ?? notFound
  return page === landing ? page : { ...page, title: `${page.title} | CyberRef` }
}
