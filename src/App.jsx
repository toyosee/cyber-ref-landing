import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { docs, pageFor } from './pages.jsx'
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
      <header className="top">
        <Link className="brand" to="/">
          <img src="/logo.png" alt="" width="36" height="36" />
          <span>CyberRef</span>
        </Link>
        <nav aria-label="Main">
          <NavLink to="/docs/scenarios">Labs</NavLink>
          <NavLink to="/docs" end>Docs</NavLink>
          <NavLink to="/about">About</NavLink>
          <a className="button small" href={release.download}>Download</a>
        </nav>
      </header>
      {inDocs ? <Docs key={pathname} pathname={pathname}><Page /></Docs> : <main id="main"><Page /></main>}
      <footer>
        <p>
          Built by <a href="https://toyotechict.com.ng">ToyotechICT Solutions</a>. Use CyberRef only on
          systems you own or have written permission to test.
        </p>
        <p className="links">
          <Link to="/docs">Docs</Link>
          <Link to="/docs/releases">Release notes</Link>
          <Link to="/about">About the developer</Link>
          <a href={release.issues}>Report a problem</a>
        </p>
      </footer>
    </>
  )
}

function Docs({ pathname, children }) {
  const path = pathname.replace(/\/+$/, '')
  const index = docs.findIndex((d) => d.path === path)
  const next = index >= 0 ? docs[index + 1] : undefined
  const links = docs.map((d) => (
    <NavLink key={d.path} to={d.path} end={d.path !== '/docs/scenarios'}>{d.label}</NavLink>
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
        {next && <Link className="next" to={next.path}>Next: {next.label}</Link>}
      </main>
    </div>
  )
}
