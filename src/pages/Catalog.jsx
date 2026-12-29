import { useState } from 'react'
import { ArrowLeft, FileSearch, ShieldAlert, ShieldCheck, Radar } from 'lucide-react'
import { Link } from 'react-router'
import { Out } from '../Out.jsx'
import catalog from '../data/catalog.json'
import { CategoryIcon } from '../icons.jsx'

const { categories, scenarios, commandCount } = catalog

export function Library() {
  return (
    <>
      <h1>Command library</h1>
      <p>
        CyberRef holds {commandCount} commands in {categories.length} categories. This page shows a few from each. The
        full set, with notes and warnings on dangerous commands, is in the app.
      </p>
      {categories.map((c) => (
        <section key={c.id} id={c.id} className="category">
          <h2><CategoryIcon id={c.id} />{c.title} <small>{c.count} commands</small></h2>
          {c.samples.length > 0 && (
            <dl>
              {c.samples.map((s) => (
                <div key={s.cmd}><dt><code>{s.cmd}</code></dt><dd>{s.desc}</dd></div>
              ))}
            </dl>
          )}
        </section>
      ))}
    </>
  )
}

const unique = (list) => [...new Set(list)]
const filters = [
  { key: 'phase', label: 'Phase', options: unique(scenarios.map((s) => s.phase)), match: (s, v) => s.phase === v },
  {
    key: 'impact',
    label: 'Impact on',
    options: ['Confidentiality', 'Integrity', 'Availability'],
    match: (s, v) => s.impact[v.toLowerCase()] !== 'none',
  },
  {
    key: 'difficulty',
    label: 'Difficulty',
    options: ['beginner', 'intermediate', 'advanced'],
    match: (s, v) => s.difficulty === v,
  },
]

const capital = (s) => s[0].toUpperCase() + s.slice(1)

export function Scenarios() {
  const [chosen, setChosen] = useState({})
  const shown = scenarios.filter((s) => filters.every((f) => !chosen[f.key] || f.match(s, chosen[f.key])))
  return (
    <>
      <h1>Scenario catalogue</h1>
      <p>
        These outlines show what each lab teaches. The commands for each step, with expected output, are in the app.
      </p>
      <div className="filters">
        {filters.map((f) => (
          <label key={f.key}>
            {f.label}
            <select
              id={`filter-${f.key}`}
              value={chosen[f.key] ?? ''}
              onChange={(e) => setChosen({ ...chosen, [f.key]: e.target.value })}
            >
              <option value="">Any</option>
              {f.options.map((o) => <option key={o} value={o}>{capital(o)}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p role="status">{shown.length} of {scenarios.length} labs</p>
      <ul className="labs">
        {shown.map((s) => (
          <li key={s.id}>
            <Link to={`/docs/scenarios/${s.id}`}>{s.title}</Link>
            <p>{s.subtitle}</p>
            <p className="facts">{s.phase}. {capital(s.difficulty)}, {s.time}.</p>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p>No lab matches all of these. <button type="button" className="plain" onClick={() => setChosen({})}>Clear the filters</button></p>
      )}
    </>
  )
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

const List = ({ items }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>

export function Scenario({ scenario: s }) {
  const extras = [
    s.logSources && plural(s.logSources, 'log source', 'log sources'),
    s.siemQueries && plural(s.siemQueries, 'SIEM query', 'SIEM queries'),
    s.purpleNotes && 'purple team notes',
  ].filter(Boolean)
  return (
    <>
      <p><Link to="/docs/scenarios"><ArrowLeft className="icon" />All scenarios</Link></p>
      <h1>{s.title}</h1>
      <p className="lead">{s.subtitle}</p>
      <dl className="meta">
        <div><dt>Phase</dt><dd>{s.phase}</dd></div>
        <div>
          <dt>{s.mitreUrl?.includes('atlas.mitre.org') ? 'MITRE ATLAS' : 'MITRE ATT&CK'}</dt>
          <dd>{s.technique === 'N/A' ? 'Not mapped to a technique' : <Out href={s.mitreUrl}>{s.technique.replace(' (ATLAS)', '')}, {s.tactic}</Out>}</dd>
        </div>
        <div><dt>Difficulty</dt><dd>{capital(s.difficulty)}</dd></div>
        <div><dt>Time</dt><dd>{s.time}</dd></div>
        {Object.entries(s.impact).map(([leg, level]) => (
          <div key={leg}><dt>{capital(leg)} impact</dt><dd>{capital(level)}</dd></div>
        ))}
      </dl>
      <h2>Overview</h2>
      {s.overview.map((p) => <p key={p}>{p}</p>)}
      <h2>What you need</h2>
      <List items={s.prerequisites} />
      <h2>Steps</h2>
      <ol className="steps">
        {s.steps.map((step) => <li key={step.title}><strong>{step.title}</strong><p>{step.rationale}</p></li>)}
      </ol>
      <p className="note">
        The app has the exact command and expected output for every step
        {extras.length > 0 && `, plus ${new Intl.ListFormat('en').format(extras)}`}.
      </p>
      <h2><ShieldCheck className="icon" />Harden</h2>
      <List items={s.defense.hardening} />
      <h2><Radar className="icon" />Detect</h2>
      <List items={s.defense.detection} />
      <h2><ShieldAlert className="icon" />Respond</h2>
      <List items={s.defense.response} />
      {s.sigmaRules.length > 0 && (
        <>
          <h2><FileSearch className="icon" />Sigma detection rules</h2>
          <p>Related public rules from the Sigma project. <Link to="/docs/labs#sigma">How to use them</Link></p>
          <ul>{s.sigmaRules.map((r) => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
        </>
      )}
      <h2>References</h2>
      <ul>{s.references.map((r) => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
    </>
  )
}
