import { Link } from 'react-router'
import catalog from '../data/catalog.json'
import { Code } from '../Copy.jsx'
import { release } from '../release.js'

const { scenarios } = catalog

const checksumCommands = [
  ['Windows (PowerShell)', `Get-FileHash .\\${release.windows.name} -Algorithm SHA256`],
  ['macOS', 'shasum -a 256 cyberref_darwin_arm64'],
  ['Linux', 'sha256sum cyberref_linux_amd64'],
]

export function Install() {
  return (
    <>
      <h1>Install and run</h1>
      <p>CyberRef is one file. There is no installer, and it doesn’t need an internet connection once you have it.</p>
      <h2 id="downloads">Download</h2>
      <p>The newest version is {release.version}, for Windows. The macOS and Linux files are still version {release.otherVersion}, so they don’t have the newest labs and commands yet.</p>
      <table className="downloads">
        <thead><tr><th>System</th><th>File</th><th>Version</th><th>Size</th></tr></thead>
        <tbody>
          {release.files.map((f) => (
            <tr key={f.name}><td>{f.system}</td><td><a href={f.url}>{f.name}</a></td><td>{f.version}</td><td>{f.size}</td></tr>
          ))}
        </tbody>
      </table>
      <h2>Start it on Windows</h2>
      <ol>
        <li>Double-click <code>cyberref.exe</code>. If Windows warns you that the app isn’t recognized or signed, see <Link to="/docs/unsigned">“App not signed” warnings</Link>.</li>
        <li>A console window opens, and then your browser at <code>http://localhost:8787</code>.</li>
        <li>Keep the console window open while you work. To stop, press <kbd>Ctrl</kbd> <kbd>C</kbd> in it.</li>
      </ol>
      <h2>Start it on macOS or Linux</h2>
      <p>In a terminal, in the folder with the file, allow it to run and start it. Use the name of the file you downloaded:</p>
      <Code>{'chmod +x cyberref_linux_amd64\n./cyberref_linux_amd64'}</Code>
      <p>macOS blocks it the first time. See <Link to="/docs/unsigned#macos">the steps for macOS</Link>.</p>
      <h2 id="checksum">Check the download</h2>
      <p>A checksum shows that your file is the one that was published. Run the command for your system in the folder with the file:</p>
      {checksumCommands.map(([system, command]) => <div key={system}><p>{system}</p><Code>{command}</Code></div>)}
      <p>Compare the result with the value for your file. Upper and lower case don’t matter. If it differs, delete the file and download it again.</p>
      <dl className="sums">
        {release.files.map((f) => <div key={f.name}><dt>{f.name}</dt><dd><code>{f.sha256}</code></dd></div>)}
      </dl>
      <h2>Use it on an offline machine</h2>
      <p>
        Copy the file to a USB stick and run it from there, or copy it into the VM. It never contacts the internet by itself, though a few reference links open websites.
        The optional <Link to="/docs/ask">Ask CyberRef</Link> helper talks only to Ollama, which is on your own computer unless you change that.
      </p>
      <h2>Update or remove it</h2>
      <p>
        To update, replace the file with the newer one. Your favorites and saved values are kept by your browser, so they stay.
        To remove CyberRef, delete the file.
      </p>
      <h2>Use it responsibly</h2>
      <p>
        CyberRef is for education and authorized testing. Run its labs only against systems you own or have
        written permission to test, on a network you have isolated for the purpose.
      </p>
    </>
  )
}

export function Unsigned() {
  return (
    <>
      <h1>“App not signed” warnings</h1>
      <p>
        You may see a warning that CyberRef is unrecognized, not signed or from an unknown publisher. That is expected.
        On Windows, choose <strong>More info</strong>, then <strong>Run anyway</strong>.
      </p>
      <h2>What the warning means</h2>
      <p>
        Developers can buy a certificate that proves who published an app. CyberRef doesn’t have one yet, so your
        computer can’t confirm who made it. The warning doesn’t mean that a virus was found.
      </p>
      <h2>Check your copy first</h2>
      <p>
        Because the publisher can’t be confirmed, make sure you have the real file. Download it only from this site or the{' '}
        <a href={release.all}>official releases page</a>, and <Link to="/docs#checksum">compare its checksum</Link>.
        If your antivirus names a specific threat, don’t run the file. <a href={release.issues}>Report it</a> instead.
      </p>
      <h2>Your browser won’t keep the download</h2>
      <p>Microsoft Edge may say that the file “isn’t commonly downloaded”:</p>
      <ol>
        <li>Press <kbd>Ctrl</kbd> <kbd>J</kbd> to open your downloads.</li>
        <li>Open the three-dot menu beside <code>cyberref.exe</code> and choose <strong>Keep</strong>.</li>
        <li>Choose <strong>Show more</strong>, then <strong>Keep anyway</strong>.</li>
      </ol>
      <p>In other browsers, open the download list and look for a similar option to keep the file.</p>
      <h2 id="smartscreen">“Windows protected your PC”</h2>
      <ol>
        <li>Choose <strong>More info</strong>. The button to continue is hidden until you do.</li>
        <li>Check that the app name is <code>cyberref.exe</code>. The publisher shows as unknown.</li>
        <li>Choose <strong>Run anyway</strong>.</li>
      </ol>
      <h2>There is no “Run anyway” button</h2>
      <p>Two things can cause this:</p>
      <ul>
        <li>
          <strong>Smart App Control is on.</strong> This Windows 11 feature blocks unsigned apps, and{' '}
          <a href="https://support.microsoft.com/windows/smart-app-control-faq-285ea03d-fa88-4d56-882e-6698afdb7003">Microsoft offers no way to allow a single app</a>.
          We don’t recommend turning it off just for CyberRef. Run CyberRef in a virtual machine or on another computer instead.
        </li>
        <li><strong>Your computer is managed</strong> by a school or employer. Ask your IT team, or use your own lab machine.</li>
      </ul>
      <h2 id="macos">macOS says it can’t check the app</h2>
      <ol>
        <li>Try to start CyberRef once, then close the message without moving the file to the trash.</li>
        <li>Open <strong>System Settings</strong>, then <strong>Privacy &amp; Security</strong>, and scroll down.</li>
        <li>Choose <strong>Open Anyway</strong>, then confirm.</li>
        <li>Start CyberRef again.</li>
      </ol>
      <p>These are <a href="https://support.apple.com/en-au/102445">Apple’s steps for apps from outside the App Store</a>. You only need them once for each version.</p>
    </>
  )
}

export function Ask() {
  return (
    <>
      <h1>Ask CyberRef</h1>
      <p>
        Ask CyberRef answers questions in plain language, using CyberRef’s own commands and labs. It is optional and off
        by default. Everything else works without it.
      </p>
      <h2>Set it up</h2>
      <p>The AI model runs in Ollama, a free program you install separately. CyberRef doesn’t include or download a model.</p>
      <ol>
        <li>Install Ollama from <a href="https://ollama.com" target='_blank'>ollama.com</a>.</li>
        <li>Download a model in a terminal. This small one is about 520 MB:</li>
      </ol>
      <Code>ollama pull qwen3:0.6b</Code>
      <ol start="3">
        <li>In CyberRef, open <strong>Ask CyberRef</strong> in the sidebar and choose <strong>Turn on Ask CyberRef</strong>.</li>
      </ol>
      <p>
        Larger models give better answers but need more memory. If you have several, pick one under the question box.
        For an offline machine, install Ollama and the model before you disconnect it.
      </p>
      <h2>Ask a question</h2>
      <p>
        Once it’s on, a chat button on the right opens it from any screen. Name a tool or a technique for the best results.
        Under each answer are the CyberRef entries it was based on. Select one to open it.
      </p>
      <p className="note">AI answers can be wrong. Check the linked entries before you run a command.</p>
      <h2>Privacy</h2>
      <p>Your questions go only to Ollama on your own computer, unless you point CyberRef at another address. Nothing contacts Ollama until you turn the helper on.</p>
      <h2>If it can’t reach Ollama</h2>
      <p>Make sure Ollama is running, then choose <strong>Check again</strong>. If Ollama uses a different address, start CyberRef with it:</p>
      <Code>.\cyberref.exe --ollama http://127.0.0.1:11434</Code>
      <h2>Turn it off</h2>
      <p>Choose <strong>Turn off Ask CyberRef</strong> at the bottom of its page.</p>
    </>
  )
}

export function Search() {
  return (
    <>
      <h1>Search and shortcuts</h1>
      <h2>Search box</h2>
      <p>
        Results update as you type and come in two groups: labs, then commands. Command search covers the command,
        its description, its notes and its tags. Words can be in any order, so “port scan nmap” finds the nmap commands. Exact matches come
        first, and small typos in longer words are forgiven.
      </p>
      <h2>Command palette</h2>
      <p>
        Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere (<kbd>Cmd</kbd> <kbd>K</kbd> on a Mac keyboard). Type to find a command or
        lab, move with the arrow keys and press <kbd>Enter</kbd>. It can also switch views, open Ask CyberRef, clear your saved placeholder
        values and clear your favorites.
      </p>
      <h2>Keyboard shortcuts</h2>
      <table>
        <thead><tr><th>Key</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><kbd>/</kbd></td><td>Go to the search box, unless you are typing in a field</td></tr>
          <tr><td><kbd>Ctrl</kbd> <kbd>K</kbd></td><td>Open or close the command palette</td></tr>
          <tr><td><kbd>Esc</kbd></td><td>Clear the search, or close the palette</td></tr>
          <tr><td><kbd>Ctrl</kbd> <kbd>C</kbd> in the console</td><td>Stop CyberRef</td></tr>
        </tbody>
      </table>
    </>
  )
}

export function Placeholders() {
  return (
    <>
      <h1>Placeholders</h1>
      <p>
        Many commands contain names in braces, such as <code>{'{TARGET}'}</code> or <code>{'{LPORT}'}</code>. CyberRef shows an
        input for each one under the command.
      </p>
      <h2>Fill one in</h2>
      <ol>
        <li>Type a value, for example your lab machine’s address in <code>TARGET</code>.</li>
        <li>Check the <strong>Preview</strong> line, which shows the finished command.</li>
        <li>Press <strong>Copy</strong> to copy that finished command.</li>
      </ol>
      <p>Every other command and lab step that uses the same name now uses your value too. If you leave an input alone, its suggested default is used where there is one.</p>
      <h2>Common names</h2>
      <table>
        <thead><tr><th>Name</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td><code>TARGET</code></td><td>The machine you are testing</td></tr>
          <tr><td><code>LHOST</code>, <code>LPORT</code></td><td>Your own address, and the local or listening port</td></tr>
          <tr><td><code>USER</code>, <code>PASSWORD</code></td><td>Credentials for the lab account</td></tr>
          <tr><td><code>DOMAIN</code>, <code>DC_IP</code></td><td>The Active Directory domain and its controller</td></tr>
          <tr><td><code>PIVOT</code></td><td>The host you tunnel through</td></tr>
        </tbody>
      </table>
      <h2>Clear your values</h2>
      <p>
        Press <kbd>Ctrl</kbd> <kbd>K</kbd> and choose <strong>Clear saved placeholder values</strong>. Values are saved
        in plain text in your browser, so clear them on a shared computer, especially passwords.
      </p>
    </>
  )
}

export function Labs() {
  const withNotes = scenarios.filter((s) => s.purpleNotes).length
  const defense = scenarios.filter((s) => s.siemQueries)
  const withSigma = scenarios.filter((s) => s.sigmaRules.length).length
  return (
    <>
      <h1>Working through a lab</h1>
      <p>Open <strong>Scenarios &amp; Labs</strong> in the sidebar to see all {scenarios.length}. They are also outlined in the <Link to="/docs/scenarios">scenario catalogue</Link>.</p>
      <h2>What a lab contains</h2>
      <ul>
        <li><strong>Impact and mapping.</strong> The kill chain phase, the MITRE ATT&amp;CK technique, and how badly it affects confidentiality, integrity and availability.</li>
        <li><strong>Overview and prerequisites.</strong> What the technique is and what your lab needs.</li>
        <li><strong>Steps.</strong> Commands in order, each with the reason for it and the output to expect.</li>
        <li><strong>Defense.</strong> How to harden, detect and respond.</li>
        <li><strong>Purple team notes</strong>, in {withNotes} of the {scenarios.length} labs. How the attack looks to a defender.</li>
      </ul>
      <h2>Defense labs</h2>
      <p>These {defense.length} labs are about investigating and detecting, not attacking. They also have log sources and SIEM queries for Splunk, Elastic and Wazuh.</p>
      <ul>{defense.map((s) => <li key={s.id}><Link to={`/docs/scenarios/${s.id}`}>{s.title}</Link></li>)}</ul>
      <h2 id="sigma">Sigma rules</h2>
      <p>
        {withSigma} attack labs link to related detection rules from the public{' '}
        <a href="https://github.com/SigmaHQ/sigma">Sigma project</a>. Sigma is a common format that converts to Splunk,
        Elastic and other SIEMs.
      </p>
      <p>The links open GitHub, so they need internet. For an offline lab, save the rules you want before you disconnect.</p>
      <h2>A purple team exercise</h2>
      <ol>
        <li>Send your target’s logs to a lab SIEM.</li>
        <li>Run an attack lab against the target.</li>
        <li>Look for it using the lab’s detection list.</li>
        <li>Time the gap between the attack and your alert, then work on shortening it.</li>
      </ol>
      <h2>Export a lab</h2>
      <p>
        <strong>Export as .sh script</strong> downloads the lab as a bash file with your placeholder values filled in and
        the defense checklist included. Every command is commented out on purpose, so running the file does nothing
        until you uncomment the lines you want. Fill in the placeholders first: any without a value stay in braces.
      </p>
    </>
  )
}

export function Favorites() {
  return (
    <>
      <h1>Favorites and recents</h1>
      <p>Press the star on a command or lab to pin it to the sidebar. Press it again to remove it.</p>
      <p>The sidebar also lists your last 20 copied commands and your last 20 opened labs.</p>
      <h2>Where they are kept</h2>
      <p>
        Favorites, recents and placeholder values are stored by your browser on this computer. They survive restarts and
        updates, but they don’t follow you to another browser, a private window or another machine.
      </p>
      <p>
        They also belong to one port. If CyberRef starts on 8788 instead of 8787, the sidebar looks empty until you are
        back on the usual port. See <Link to="/docs/troubleshooting#missing">missing favorites</Link>.
      </p>
    </>
  )
}

export function Options() {
  return (
    <>
      <h1>Command-line options</h1>
      <p>Double-clicking is enough for most people. From a terminal you can add these:</p>
      <table>
        <thead><tr><th>Option</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><code>--port 9000</code></td><td>Start at port 9000 instead of 8787</td></tr>
          <tr><td><code>--no-open</code></td><td>Don’t open a browser</td></tr>
          <tr><td><code>--ollama http://127.0.0.1:11434</code></td><td>Where to find Ollama, for <Link to="/docs/ask">Ask CyberRef</Link></td></tr>
        </tbody>
      </table>
      <Code>.\cyberref.exe --port 9000 --no-open</Code>
      <p>On macOS and Linux, use the name of your file, for example <code>./cyberref_linux_amd64</code>.</p>
      <h2>If the port is taken</h2>
      <p>CyberRef tries the next port, up to 49 above the one you asked for. The console window prints the address it settled on.</p>
      <h2>Reaching it from another computer</h2>
      <p>You can’t connect directly. CyberRef listens on <code>127.0.0.1</code> only, so other machines on the network can’t open it.</p>
    </>
  )
}

export function Troubleshooting() {
  return (
    <>
      <h1>Troubleshooting</h1>
      <h2>It says the app is not signed or not recognized</h2>
      <p>On Windows, choose <strong>More info</strong>, then <strong>Run anyway</strong>. For every other case, including macOS and a missing button, see <Link to="/docs/unsigned">“App not signed” warnings</Link>.</p>
      <h2>“Permission denied” on macOS or Linux</h2>
      <p>The file isn’t allowed to run yet. Use <code>chmod +x</code> on it, as shown in <Link to="/docs">Install and run</Link>.</p>
      <h2>The browser didn’t open</h2>
      <p>Open the address printed in the console window yourself. It is normally <code>http://localhost:8787</code>.</p>
      <h2>The page stopped responding</h2>
      <p>The console window was probably closed. Start CyberRef again and reload the page.</p>
      <h2 id="missing">Favorites or saved values are missing</h2>
      <p>
        Check the port in the address bar. A second copy of CyberRef runs on a different port, with its own favorites. Close
        both copies and start one. Private windows and other browsers also keep their own.
      </p>
      <h2>Ask CyberRef can’t reach Ollama</h2>
      <p>See <Link to="/docs/ask">Ask CyberRef</Link>.</p>
      <h2>A slash won’t type, or the impact filter misses labs</h2>
      <p>Those are bugs in version 0.4.0. <Link to="/docs#downloads">Download a newer version</Link>, which fixes both. The version is at the bottom of the app.</p>
      <h2>Something else</h2>
      <p><a href={release.issues}>Open an issue on GitHub</a> with your version and what you saw.</p>
    </>
  )
}

export function Releases() {
  return (
    <>
      <h1>Release notes</h1>
      <h2>0.6.0, 28 December 2026</h2>
      <ul>
        <li>Three defense labs: <Link to="/docs/scenarios/linux-host-triage">Linux Host Triage</Link>, <Link to="/docs/scenarios/windows-host-triage">Windows Compromise Triage</Link>, and <Link to="/docs/scenarios/endpoint-logging-setup">Endpoint Logging with Sysmon and auditd</Link>.</li>
        <li>63 Linux auditing and incident response commands in a new category.</li>
        <li>Links to public Sigma detection rules on 14 attack labs. These need internet.</li>
        <li>Fixed: the Elastic and Wazuh queries, the Splunk log source step and the MITRE link in the log analysis lab, and lab commands that span several lines.</li>
        <li>Windows only so far. macOS and Linux stay on 0.5.0.</li>
      </ul>
      <h2>0.5.0, 28 December 2026</h2>
      <ul>
        <li>120 Windows and Active Directory commands in five new categories: administration, networking and firewall, event logs and auditing, hardening and Defender, and Active Directory.</li>
        <li>Two new Active Directory labs: <Link to="/docs/scenarios/asrep-roasting">AS-REP Roasting</Link> and <Link to="/docs/scenarios/dcsync">DCSync</Link>.</li>
        <li><Link to="/docs/ask">Ask CyberRef</Link>, an optional AI helper that runs on your computer with Ollama.</li>
        <li>Search takes words in any order, allows small typos and works from every screen.</li>
        <li>29 more commands use placeholders.</li>
        <li>Downloads for macOS and Linux.</li>
        <li>Line icons in place of emojis, and the ToyotechICT logo as the browser icon.</li>
        <li>Fixed: typing a slash in search and in fields, the impact filter, misplaced subheadings, and exported scripts.</li>
      </ul>
      <h2>0.4.0, 4 October 2026</h2>
      <ul>
        <li>Seven new labs: XSS session hijacking, XXE injection, SMB relay, Kerberoasting, Linux privilege escalation, reverse shells, and log analysis and detection.</li>
        <li>Three new command categories: Netcat and shells, reverse shell one-liners, and tunneling and pivoting.</li>
        <li>Purple team notes in the new labs, and SIEM queries in the detection lab.</li>
        <li>Favorites, recents, lab filters and the command palette.</li>
      </ul>
      <h2>0.3.0, 22 September 2026</h2>
      <ul>
        <li>The first eight guided labs, each with defense guidance.</li>
        <li>One search for commands and labs.</li>
        <li>Export a lab as a bash script.</li>
      </ul>
      <h2>0.2.0, 17 September 2026</h2>
      <ul>
        <li>First public release: 22 command categories, search, and placeholders that remember your values.</li>
      </ul>
      <p><a href={release.all}>All downloads on GitHub</a></p>
    </>
  )
}
