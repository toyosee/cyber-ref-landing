import { Link } from 'react-router'
import catalog from '../data/catalog.json'
import { Code } from '../Copy.jsx'
import { release } from '../release.js'

const { scenarios } = catalog

export function Install() {
  return (
    <>
      <h1>Install and run</h1>
      <p>CyberRef is one file. There is no installer, and it doesn’t need an internet connection once you have it.</p>
      <h2>Requirements</h2>
      <ul>
        <li>64-bit Windows. There are no macOS or Linux downloads yet.</li>
        <li>A current web browser.</li>
      </ul>
      <h2>Start it</h2>
      <ol>
        <li><a href={release.download}>Download cyberref.exe</a> (version {release.version}, {release.size}).</li>
        <li>Double-click the file. A console window opens, and then your browser at <code>http://localhost:8787</code>.</li>
        <li>Keep the console window open while you work. To stop, press <kbd>Ctrl</kbd> <kbd>C</kbd> in it.</li>
      </ol>
      <h2 id="smartscreen">If Windows shows a warning</h2>
      <p>
        “Windows protected your PC” appears because the file isn’t code-signed yet. Choose <strong>More info</strong>, then{' '}
        <strong>Run anyway</strong>. Only do this for a file you downloaded from the{' '}
        <a href={release.all}>official releases page</a>. You can check it first.
      </p>
      <h2 id="checksum">Check the download</h2>
      <p>In PowerShell, in the folder with the file, run:</p>
      <Code>Get-FileHash .\cyberref.exe -Algorithm SHA256</Code>
      <p>For version {release.version} the result should be the value below. Upper and lower case don’t matter.</p>
      <Code>{release.sha256}</Code>
      <h2>Use it on an offline machine</h2>
      <p>Copy <code>cyberref.exe</code> to a USB stick and run it from there, or copy it into the VM. It makes no network requests of its own.</p>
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

export function Search() {
  return (
    <>
      <h1>Search and shortcuts</h1>
      <h2>Search box</h2>
      <p>
        Results update as you type and come in two groups: labs, then commands. Command search covers the command,
        its description, its notes and its tags. Exact matches come first, followed by looser ones that contain your
        letters in order.
      </p>
      <h2>Command palette</h2>
      <p>
        Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere (<kbd>Cmd</kbd> <kbd>K</kbd> on a Mac keyboard). Type to find a command or
        lab, move with the arrow keys and press <kbd>Enter</kbd>. It can also switch views, clear your saved placeholder
        values and clear your favorites.
      </p>
      <h2>Keyboard shortcuts</h2>
      <table>
        <thead><tr><th>Key</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><kbd>/</kbd></td><td>Go to the search box</td></tr>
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
  const siem = scenarios.find((s) => s.siemQueries)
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
      {siem && <p><Link to={`/docs/scenarios/${siem.id}`}>{siem.title}</Link> also has log sources and SIEM queries for Splunk, Elastic and Wazuh.</p>}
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
        </tbody>
      </table>
      <Code>.\cyberref.exe --port 9000 --no-open</Code>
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
      <h2>Windows blocks the file</h2>
      <p>See <Link to="/docs#smartscreen">If Windows shows a warning</Link>.</p>
      <h2>The browser didn’t open</h2>
      <p>Open the address printed in the console window yourself. It is normally <code>http://localhost:8787</code>.</p>
      <h2>The page stopped responding</h2>
      <p>The console window was probably closed. Start <code>cyberref.exe</code> again and reload the page.</p>
      <h2 id="missing">Favorites or saved values are missing</h2>
      <p>
        Check the port in the address bar. A second copy of CyberRef runs on a different port, with its own favorites. Close
        both copies and start one. Private windows and other browsers also keep their own.
      </p>
      <h2>Known issues in version 0.4.0</h2>
      <ul>
        <li><strong>You can’t type a slash.</strong> The <kbd>/</kbd> key always jumps to the search box, even while you are typing in a field. Paste values that contain one, such as a file path.</li>
        <li><strong>The impact filter misses labs.</strong> Confidentiality, Integrity and Availability show few or no results in the app. Use the filters in the <Link to="/docs/scenarios">catalogue here</Link> instead.</li>
      </ul>
      <h2>Something else</h2>
      <p><a href={release.issues}>Open an issue on GitHub</a> with your version and what you saw.</p>
    </>
  )
}

export function Releases() {
  return (
    <>
      <h1>Release notes</h1>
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
