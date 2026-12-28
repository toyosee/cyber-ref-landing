import { useState } from 'react'
import { ArrowRight, BookOpen, Crosshair, Download, Globe, MessageCircle, MousePointerClick, Radar, Search, ShieldCheck, Siren, Terminal, WifiOff } from 'lucide-react'
import { Link } from 'react-router'
import catalog from '../data/catalog.json'
import { Copy } from '../Copy.jsx'
import { CategoryIcon } from '../icons.jsx'
import { release } from '../release.js'

const { categories, scenarios, commandCount } = catalog

// Three commands from the app's library that share placeholders.
const demoCommands = [
  ['nc -nv {TARGET} {PORT}', 'Connect without DNS lookup, grab the service banner'],
  ['ssh -L 8080:{TARGET}:{PORT} {USER}@{PIVOT}', 'Reach the target through a pivot host'],
  ['proxychains nmap -sT -Pn {TARGET}', 'Scan it through a SOCKS proxy'],
]
const demoValues = { TARGET: '10.10.10.5', PORT: '80', USER: 'student', PIVOT: '10.10.10.1' }

// A targeting display built from the two arcs of the ToyotechICT mark.
const Rings = () => (
  <svg className="rings" viewBox="-300 -300 600 600" aria-hidden="true">
    <circle className="ticks" r="286" />
    <circle className="line" r="262" />
    <path className="arc-blue" d="M-199 -115A230 230 0 0 1 199 -115" />
    <path className="arc-orange" d="M-199 115A230 230 0 0 0 199 115" />
    <circle className="dash" r="190" />
    <circle className="line" r="140" />
    <path className="line" d="M-300 0H-240M240 0H300M0 -300V-240M0 240V300" />
  </svg>
)

function Demo() {
  const [values, setValues] = useState(demoValues)
  return (
    <div className="demo">
      <div className="fields">
        {Object.keys(demoValues).map((name) => (
          <label key={name}>
            {name}
            <input
              id={`demo-${name}`}
              value={values[name]}
              spellCheck="false"
              autoComplete="off"
              onChange={(e) => setValues({ ...values, [name]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <ul>
        {demoCommands.map(([command, description]) => {
          const parts = command.split(/\{([A-Z]+)\}/)
          const text = parts.map((part, i) => (i % 2 ? values[part] || `{${part}}` : part))
          return (
            <li key={command}>
              <code>{text.map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</code>
              <Copy text={text.join('')} />
              <p>{description}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const featured = ['kerberoasting', 'dcsync', 'sql-injection-dump', 'linux-privilege-escalation'].map(
  (id) => scenarios.find((s) => s.id === id),
)

function LabPreview() {
  const [lab, setLab] = useState(featured[0])
  return (
    <>
      <div className="picker" role="group" aria-label="Choose a lab to preview">
        {featured.map((s) => (
          <button key={s.id} type="button" aria-pressed={s === lab} onClick={() => setLab(s)}>{s.title}</button>
        ))}
      </div>
      <div className="sides">
        <div className="attack">
          <h3><Crosshair className="icon" />Run the attack</h3>
          <ol>{lab.steps.slice(0, 6).map((step) => <li key={step.title}>{step.title}</li>)}</ol>
        </div>
        <div className="defend">
          <h3><ShieldCheck className="icon" />Then catch it</h3>
          <ul>{lab.defense.detection.slice(0, 5).map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
      <p><Link to={`/docs/scenarios/${lab.id}`}>Read the full outline of this lab<ArrowRight className="icon after" /></Link></p>
    </>
  )
}

const defense = scenarios.filter((s) => s.siemQueries)
const withSigma = scenarios.filter((s) => s.sigmaRules.length).length
const largest = Math.max(...categories.map((c) => c.count))

export default function Landing() {
  return (
    <>
      <section className="hero">
        <Rings />
        <div className="hero-text">
          <p className="new"><Link to="/docs/releases">Version {release.version} is out<ArrowRight className="icon after" /></Link></p>
          <h1>Your lab commands, ready to paste, with no internet</h1>
          <p>
            CyberRef is a single file with {commandCount} Linux, Windows and Active Directory commands
            and {scenarios.length} guided security labs. Run it and it opens in your browser.
          </p>
          <div className="actions">
            <a className="button" href={release.windows.url}><Download className="icon" />Download for Windows</a>
            <Link className="button ghost" to="/docs"><BookOpen className="icon" />Read the docs</Link>
          </div>
          <p className="fine">{release.windows.size}, nothing to install. <Link to="/docs#downloads">macOS and Linux</Link> have version {release.otherVersion}.</p>
        </div>
        <div className="hero-demo">
          <p>Try it: change the target and watch every command follow.</p>
          <Demo />
        </div>
      </section>

      <section className="band">
        <h2>New in version {release.version}</h2>
        <ul className="news">
          <li>
            <Siren className="icon big" />
            <h3>Three defense labs</h3>
            <p>
              Triage a <Link to="/docs/scenarios/linux-host-triage">Linux</Link> or{' '}
              <Link to="/docs/scenarios/windows-host-triage">Windows</Link> machine you suspect is compromised, and set
              up <Link to="/docs/scenarios/endpoint-logging-setup">Sysmon and auditd logging</Link>. Each has
              log sources, SIEM queries and purple team notes.
            </p>
          </li>
          <li>
            <Terminal className="icon big" />
            <h3>Linux incident response</h3>
            <p>63 new commands for audit rules, login records, live triage, file integrity, preserving evidence and containment.</p>
            <Link to="/docs/library#linux-auditing-incident-response">See the category</Link>
          </li>
          <li>
            <Radar className="icon big" />
            <h3>Sigma detection rules</h3>
            <p>{withSigma} attack labs now link to public rules you can convert for Splunk, Elastic and other SIEMs. The links need internet.</p>
            <Link to="/docs/labs#sigma">How to use them</Link>
          </li>
        </ul>
      </section>

      <section className="band tint">
        <h2>Every attack lab ends with the defense</h2>
        <p className="lead">
          Each lab explains the technique, walks through it in order, and finishes with how to harden
          against it, detect it and respond. Labs are mapped to MITRE ATT&amp;CK, the Cyber Kill Chain
          and the CIA triad.
        </p>
        <LabPreview />
      </section>

      <section className="band">
        <h2>{commandCount} commands in {categories.length} categories</h2>
        <p className="lead">From everyday file work to Windows event logs and tunneling through a pivot host. Bars show how many commands each category holds.</p>
        <ul className="bars">
          {categories.map((c) => (
            <li key={c.id}>
              <Link to={`/docs/library#${c.id}`}><CategoryIcon id={c.id} />{c.title}</Link>
              <span className="count">{c.count}</span>
              <span className="bar" style={{ width: `${(c.count / largest) * 100}%` }} />
            </li>
          ))}
        </ul>
      </section>

      <section className="band split">
        <div>
          <ShieldCheck className="icon big" />
          <h2>Practice the defender’s side</h2>
          <p>
            In {defense.length} of the labs you only defend: triage a suspect machine, set up logging and build detections.
            They come with log sources to check and queries for Splunk, Elastic and Wazuh.
          </p>
          <p><Link to="/docs/labs">Working through a lab<ArrowRight className="icon after" /></Link></p>
        </div>
        <img src="/shots/siem.webp" width="1600" height="626" loading="lazy" alt="SIEM queries for Splunk, Elastic and Wazuh in the Linux Host Triage lab" />
      </section>

      <section className="band split flip">
        <div>
          <Search className="icon big" />
          <h2>Find it without leaving the keyboard</h2>
          <p>
            Press <kbd>Ctrl</kbd> <kbd>K</kbd> to jump to any command or lab. Star the ones you use most, and
            come back to your last 20 from the sidebar.
          </p>
          <p><Link to="/docs/search">Search and shortcuts<ArrowRight className="icon after" /></Link></p>
        </div>
        <img src="/shots/palette.webp" width="1440" height="900" loading="lazy" alt="The CyberRef command palette showing results for “triage”" />
      </section>

      <section className="band split">
        <div>
          <MessageCircle className="icon big" />
          <h2>Ask in plain language</h2>
          <p>
            Ask CyberRef is an optional AI helper that answers from the app’s own commands and labs, and links to the ones
            it used. It runs on your computer with Ollama, and is off until you turn it on.
          </p>
          <p><Link to="/docs/ask">Set up Ask CyberRef<ArrowRight className="icon after" /></Link></p>
        </div>
        <img src="/shots/ask.webp" width="1600" height="398" loading="lazy" alt="The Ask CyberRef screen before it is turned on" />
      </section>

      <section className="band split flip">
        <div>
          <WifiOff className="icon big" />
          <h2>Made for machines that are cut off</h2>
          <p>
            Isolated VMs, air-gapped labs and USB sticks all work. The interface and all of the content are
            inside the file, there is no account or tracking, and it only listens on your own computer.
          </p>
          <p><Link to="/docs/options">Options for lab machines<ArrowRight className="icon after" /></Link></p>
        </div>
        <img src="/shots/scenarios.webp" width="1600" height="1000" loading="lazy" alt="The CyberRef list of labs, with filters for kill chain phase, impact and difficulty" />
      </section>

      <section className="band get">
        <h2>Running in three steps</h2>
        <ol>
          <li><Download className="icon big" /><strong>Download</strong> cyberref.exe ({release.windows.size}).</li>
          <li><MousePointerClick className="icon big" /><strong>Double-click it.</strong> If Windows says the app isn’t recognized, choose More info, then Run anyway. <Link to="/docs/unsigned">Why this happens</Link></li>
          <li><Globe className="icon big" /><strong>Your browser opens</strong> at localhost:8787. Press Ctrl+C in the console window to stop.</li>
        </ol>
        <div className="actions">
          <a className="button" href={release.windows.url}><Download className="icon" />Download CyberRef {release.version}</a>
          <Link className="button ghost" to="/docs#checksum"><ShieldCheck className="icon" />Check the download</Link>
        </div>
      </section>
    </>
  )
}
