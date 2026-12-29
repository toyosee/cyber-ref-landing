import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { Out } from './Out.jsx'
import { docs, pageFor } from './pages.jsx'
import { Floating } from './Floating.jsx'
import { DocIcon } from './icons.jsx'
import { release } from './release.js'

export default function App() {
  const { pathname, hash } = useLocation()
  const { Page, title } = pageFor(pathname)
  const inDocs = /^\/docs(\/|$)/.test(pathname)

  useEffect(() => {
    document.title = title
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, title])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      {inDocs ? <Docs key={pathname} pathname={pathname}><Page /></Docs> : <main id="main"><Page /></main>}
      <footer>
        <p>
          <Copyright /> <Out href="https://toyotechict.com.ng">ToyotechICT Solutions</Out>. All rights reserved.
          <br />
          Use CyberRef only on
          systems you own or have written permission to test.
        </p>
        <p className="links">
          <Link to="/docs">Docs</Link>
          <Link to="/docs/releases">Release notes</Link>
          <Link to="/about">About the developer</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/feedback">Give feedback</Link>
          <Out href={release.issues}>Report a problem</Out>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of service</Link>
        </p>
      </footer>
      <Floating />
    </>
  )
}

function Header() {
  const { key } = useLocation()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  // Every navigation closes the menu, including the browser's back button.
  useEffect(() => setOpen(false), [key])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const Icon = open ? X : Menu
  return (
    <header className="top">
      <Link className="brand" to="/">
        <img src="/logo.png" alt="" width="36" height="36" />
        <span>CyberRef</span>
      </Link>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        <Icon />
      </button>
      <nav id="main-menu" aria-label="Main" className={open ? 'open' : undefined}>
        <NavLink to="/docs/scenarios">Labs</NavLink>
        <NavLink to="/docs" end>Docs</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
        <a className="button small" href={release.windows.url}><Download className="icon" />Download</a>
      </nav>
    </header>
  )
}

// Built pages carry the year of the build; the browser then shows the current one.
function Copyright() {
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <>© {year}</>
}

function Docs({ pathname, children }) {
  const path = pathname.replace(/\/+$/, '')
  const index = docs.findIndex((d) => d.path === path)
  const next = index >= 0 ? docs[index + 1] : undefined
  const links = docs.map((d) => (
    <NavLink key={d.path} to={d.path} end={d.path !== '/docs/scenarios'}><DocIcon path={d.path} />{d.label}</NavLink>
  ))
  return (
    <div className="docs">
      <nav className="side" aria-label="Documentation">{links}</nav>
      <details className="side-small">
        <summary>{docs[index]?.label ?? 'All documentation'}</summary>
        <nav aria-label="Documentation pages">{links}</nav>
      </details>
      <main id="main" className="prose">
        {children}
        {next && <Link className="next" to={next.path}>Next: {next.label}<ArrowRight className="icon after" /></Link>}
      </main>
    </div>
  )
}
