import { Link } from 'react-router'
import { Out } from '../Out.jsx'
import catalog from '../data/catalog.json'
import { Code } from '../Copy.jsx'
import { release } from '../release.js'

const { scenarios, guides, quizTopics } = catalog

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
      <p>
        The newest version is {release.version}.
        {release.otherVersion !== release.version && ` The macOS and Linux files are still version ${release.otherVersion}, so they don’t have the newest labs and commands yet. They will follow once we have gathered feedback on this version.`}
      </p>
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
      <h2 id="unix">Start it on macOS or Linux</h2>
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
        Copy the file to a USB stick and run it from there, or copy it into the VM. It never contacts the internet by itself, though reference links open websites, and the commands in the cloud labs need to reach AWS or Microsoft.
        The optional <Link to="/docs/ask">Ask CyberRef</Link> helper talks only to Ollama, which is on your own computer unless you change that.
      </p>
      <h2>Update or remove it</h2>
      <p>
        To update, replace the file with the newer one. Your favorites, study progress, cases and saved values are kept by your browser, so they stay.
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

export function Guides() {
  return (
    <>
      <h1>Guides</h1>
      <p>
        Guides are checklists for topics that are more about what to check than about commands. Open <strong>Guides</strong> in
        the sidebar. Each item has a short explanation, and most have questions to ask about your own system and what to do
        about them. Some link to a lab or to commands.
      </p>
      <img className="shot" src="/shots/guide.webp" width="1600" height="1000" loading="lazy" alt="The first item of the OWASP LLM guide, with questions to ask and what to do" />
      {guides.map((g) => (
        <section key={g.id} id={g.id}>
          <h2>{g.title}</h2>
          <p>{g.subtitle}.{g.checked && ` Facts last checked in ${g.checked}.`}</p>
          <ul>{g.items.map((item) => <li key={item.title}>{item.code && <code>{item.code}</code>} {item.title}</li>)}</ul>
        </section>
      ))}
      <p className="note">The names in the OWASP lists come from OWASP. The explanations are CyberRef’s own summaries, so read the originals for the full detail.</p>
    </>
  )
}

export function Study() {
  return (
    <>
      <h1>Study mode</h1>
      <p>Open <strong>Study</strong> in the sidebar to see your progress, flashcards and quizzes. It works offline and needs no account.</p>
      <img className="shot" src="/shots/study.webp" width="1600" height="1000" loading="lazy" alt="The Study page with flashcards to review, labs in progress and a list of quizzes" />
      <h2>Track your labs</h2>
      <p>Tick <strong>Done</strong> on each step of a lab. The list of labs and the Study page show how far you are, so you can continue later.</p>
      <h2>Flashcards</h2>
      <ol>
        <li>Pick a command category, or your favorite commands.</li>
        <li>Read the description and try to remember the command.</li>
        <li>Choose <strong>Show the command</strong>, then <strong>I knew it</strong> or <strong>Not yet</strong>.</li>
      </ol>
      <p>
        Commands you know come back after 1, 3, 7, 16 and then 35 days. The ones you miss come back in the same round.
        A round has up to 10 new commands and up to 20 cards in total.
      </p>
      <h2>Quizzes</h2>
      <p>A round has up to 10 questions, and CyberRef keeps your best score. There are quizzes on {quizTopics.length} topics:</p>
      <ul>{quizTopics.map((t) => <li key={t}>{t}</li>)}</ul>
      <p>
        There are also quizzes made from the command categories. To answer in your own words instead,
        use <Link to="/docs/ask#tutor">Ask CyberRef as a tutor</Link>.
      </p>
      <h2 id="backup">Back up or move your progress</h2>
      <p>Your progress is kept only in your browser. Clearing the browser’s data deletes it.</p>
      <ol>
        <li>At the bottom of the Study page, choose <strong>Save a backup</strong>. The file holds your progress, favorites and case notes.</li>
        <li>On the other computer, choose <strong>Add from a backup</strong>. What is already there is kept.</li>
      </ol>
      <p className="note">The backup is not encrypted. Keep it somewhere safe if your case notes are sensitive.</p>
    </>
  )
}

export function Notebook() {
  return (
    <>
      <h1>Case notebook</h1>
      <p>The notebook records what you did, saw and decided, with the time of each entry. Use it for a lab or a real incident.</p>
      <img className="shot" src="/shots/notebook.webp" width="1600" height="1000" loading="lazy" alt="A case in the notebook with a decision and a piece of evidence, each with its time" />
      <h2>Keep a case</h2>
      <ol>
        <li>Open <strong>Case notebook</strong> in the sidebar, type a name and choose <strong>Start a case</strong>.</li>
        <li>Write an entry, choose whether it is a note, a command, evidence or a decision, and press <strong>Add</strong>.</li>
        <li>On any command or lab step, press <strong>Add to case</strong> to record it with your values filled in.</li>
      </ol>
      <p>
        To record without thinking about it, tick <strong>Also add every command I copy</strong>. The open case is always shown
        at the top of the sidebar. You can edit an entry or add a comment to it later.
      </p>
      <h2>What is left out</h2>
      <p>
        Passwords, secrets, tokens, hashes and API keys that you typed into command fields are not recorded. The command shows
        the name of the field instead, such as <code>{'{PASSWORD}'}</code>. CyberRef can’t recognize a secret that you type into
        a note yourself, so check your report before you share it.
      </p>
      <h2>Export a report</h2>
      <ul>
        <li><strong>Report to print</strong> downloads a web page that you can print or save as a PDF.</li>
        <li><strong>Report as Markdown</strong> downloads a text file for a wiki or a ticket.</li>
      </ul>
      <p>Reports use UTC, so the times match most server logs. The app shows your local time.</p>
      <h2>Where cases are kept</h2>
      <p>
        Cases stay in your browser, on this computer. Clearing the browser’s data deletes them, so export a report
        or <Link to="/docs/study#backup">save a backup</Link>. Anyone who uses the same browser can read them.
      </p>
    </>
  )
}

export function Packs() {
  return (
    <>
      <h1>Content packs</h1>
      <p>
        A content pack is one signed file that adds commands, labs, guides, quizzes, or log sources and SIEM queries for labs
        you already have. CyberRef never downloads packs by itself and never runs what is in them, so they suit offline machines.
      </p>
      <h2>Add a pack</h2>
      <ol>
        <li>Open <strong>Content packs</strong> in the sidebar and choose the <code>.crpack</code> file.</li>
        <li>Read what it contains and who published it.</li>
        <li>For a new publisher, compare the fingerprint with one you got from them directly, then tick the box to trust them.</li>
        <li>Choose <strong>Install</strong>.</li>
      </ol>
      <p className="note">
        The signature shows that a pack hasn’t changed since it was signed. It doesn’t prove who the publisher is, because anyone can type any
        name. That is why you compare the fingerprint. There is no official CyberRef signing key at the moment.
      </p>
      <p>To remove a pack, choose <strong>Remove</strong> on the same page.</p>
      <h2 id="make">Make your own</h2>
      <p>You need only CyberRef and a text editor. First write a small example pack to a file:</p>
      <Code>{'.\\cyberref.exe pack example > my-pack.yaml'}</Code>
      <p>Edit <code>my-pack.yaml</code>. Its comments explain each part. Then make a signing key. You do this once:</p>
      <Code>.\cyberref.exe pack keygen my.key</Code>
      <p>Keep <code>my.key</code> private and back it up, because updates to a pack must be signed with the same key. Check and sign the pack:</p>
      <Code>.\cyberref.exe pack build -key my.key my-pack.yaml</Code>
      <p>This writes <code>my-pack.crpack</code> and prints your fingerprint. Send people the fingerprint some other way than with the pack.</p>
      <p>For an update, raise the <code>version</code> number in the file and build it again.</p>
      <h2>Check who signed a pack</h2>
      <Code>.\cyberref.exe pack verify my-pack.crpack</Code>
      <h2>Where packs are kept</h2>
      <p>Installed packs are in your user profile, in a folder named <code>CyberRef</code>. To keep them on a USB stick instead, start CyberRef with a folder of your own:</p>
      <Code>.\cyberref.exe --packs .\packs</Code>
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
        <Out href={release.all}>official releases page</Out>, and <Link to="/docs#checksum">compare its checksum</Link>.
        If your antivirus names a specific threat, don’t run the file. <Out href={release.issues}>Report it</Out> instead.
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
          <Out href="https://support.microsoft.com/windows/smart-app-control-faq-285ea03d-fa88-4d56-882e-6698afdb7003">Microsoft offers no way to allow a single app</Out>.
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
      <p>These are <Out href="https://support.apple.com/en-au/102445">Apple’s steps for apps from outside the App Store</Out>. You only need them once for each version.</p>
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
        <li>Install Ollama from <Out href="https://ollama.com">ollama.com</Out>.</li>
        <li>Download a model in a terminal. This one is 2.5 GB, and gave the best results of those we tried:</li>
      </ol>
      <Code>ollama pull qwen3:4b</Code>
      <ol start="3">
        <li>In CyberRef, open <strong>Ask CyberRef</strong> in the sidebar and choose <strong>Turn on Ask CyberRef</strong>.</li>
      </ol>
      <p>
        If your computer is short on memory or space, use <code>qwen3:0.6b</code> instead. It is about 520 MB, but it often misjudges quiz answers.
        If you have several models, pick one under the question box.
        For an offline machine, install Ollama and the model before you disconnect it.
      </p>
      <h2>Ask a question</h2>
      <p>
        Once it’s on, a chat button on the right opens it from any screen. Name a tool or a technique for the best results.
        Under each answer are the CyberRef entries it was based on. Select one to open it.
      </p>
      <p className="note">AI answers can be wrong. Check the linked entries before you run a command.</p>
      <h2 id="tutor">Use it as a tutor</h2>
      <ul>
        <li><strong>Explain a command.</strong> Press <strong>Explain</strong> on any command, or paste one, to see what each part does.</li>
        <li><strong>Quiz me.</strong> Answer a question in your own words and get feedback. The question and the correct answer come from CyberRef, not from the model. If you type exactly the right command, it is accepted without asking the model.</li>
      </ul>
      <p className="note">A model can misjudge your answer or get a detail of an explanation wrong. Trust CyberRef’s own answer, which is shown with the feedback. Use version 0.7.1 or newer, because in 0.7.0 small models often called wrong answers correct.</p>
      <h2>Privacy</h2>
      <p>Your questions and quiz answers go only to Ollama on your own computer, unless you point CyberRef at another address. Nothing contacts Ollama until you turn the helper on.</p>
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
        Results update as you type and are grouped into labs, guides and commands. Command search covers the command,
        its description, its notes and its tags. Words can be in any order, so “port scan nmap” finds the nmap commands. Exact matches come
        first, and small typos in longer words are forgiven.
      </p>
      <h2>Command palette</h2>
      <p>
        Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere (<kbd>Cmd</kbd> <kbd>K</kbd> on a Mac keyboard). Type to find a command, lab
        or guide item, move with the arrow keys and press <kbd>Enter</kbd>. It can also switch views, open Ask CyberRef, clear your saved placeholder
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

export function HomeLab() {
  return (
    <>
      <h1>Build a home lab</h1>
      <p>
        A home lab is a few virtual machines on your own computer, cut off from your real network. It gives you a safe and legal place
        to practice what your course or study guide explains. You need CyberRef 0.8.0 or newer for the labs on this page{release.otherVersion === '0.7.1' && ', which is only for Windows so far'}.
      </p>
      <img className="shot" src="/shots/homelab.webp" width="1600" height="1000" loading="lazy" alt="The guide “Building a Safe Home Lab” in CyberRef" />
      <h2>What you need</h2>
      <ul>
        <li><strong>Memory:</strong> 8 GB runs one attacker and one small target. 16 GB is comfortable.</li>
        <li><strong>Disk:</strong> about 60 GB free, on an SSD if you can.</li>
        <li><strong>Processor:</strong> Intel or AMD, with virtualization (VT-x or AMD-V) turned on in the BIOS. On Arm computers, such as Macs with Apple silicon, VirtualBox runs only Arm machines, so the Metasploitable 2 image won’t work there.</li>
      </ul>
      <p>Download everything from its official page, before you close the lab off:</p>
      <ul>
        <li><Out href="https://www.virtualbox.org">VirtualBox</Out>, which runs the virtual machines</li>
        <li><Out href="https://www.kali.org/get-kali/#kali-virtual-machines">Kali Linux</Out>, the attacker, with the tools already installed</li>
        <li><Out href="https://github.com/digininja/DVWA">DVWA</Out>, a practice website with adjustable difficulty</li>
        <li><Out href="https://docs.rapid7.com/metasploit/metasploitable-2/">Metasploitable 2</Out>, a Linux machine full of weak services</li>
      </ul>
      <h2>Keep it closed</h2>
      <p>DVWA and Metasploitable 2 are made to be broken into. The VirtualBox network mode decides who else can reach them:</p>
      <table>
        <thead><tr><th>Mode</th><th>Use it for vulnerable machines?</th></tr></thead>
        <tbody>
          <tr><td>Internal network</td><td><strong>Yes.</strong> The machines reach only each other.</td></tr>
          <tr><td>Host-only</td><td><strong>Yes, if needed.</strong> Your computer can reach them too, for example to open DVWA in your browser.</td></tr>
          <tr><td>NAT</td><td><strong>No.</strong> The machine can reach the internet. Use it only briefly, to update a clean Kali.</td></tr>
          <tr><td>Bridged</td><td><strong>No.</strong> The machine joins your real network, where other devices can reach it.</td></tr>
        </tbody>
      </table>
      <h2>Where to start</h2>
      <ol>
        <li><Link to="/docs/scenarios/build-home-lab">Build a Closed Home Lab</Link>. Set up the network, prove that it can’t reach the internet, and take a snapshot of each machine.</li>
        <li><Link to="/docs/scenarios/dvwa-web-attacks">Web Attacks and Defences with DVWA</Link>.</li>
        <li><Link to="/docs/scenarios/metasploitable-exploitation">Scan and Exploit Metasploitable 2</Link>.</li>
      </ol>
      <p>If you break a machine, restore its snapshot.</p>
      <h2>Labs that don’t need virtual machines</h2>
      <ul>
        <li><Link to="/docs/scenarios/network-segmentation-vlans">Segment and Secure a Switched Network</Link> uses a simulator: Cisco Packet Tracer, free with a Networking Academy account, or GNS3, where you supply the device images.</li>
        <li><Link to="/docs/scenarios/cloud-storage-exposure">Find and Fix a Public Cloud Bucket</Link> uses an AWS account, or a local copy of the storage service that needs no account.</li>
      </ul>
      <h2>Use it with a course</h2>
      <p>
        When your course covers a topic, search for it in CyberRef and try the matching lab. Keep your commands and findings in
        the <Link to="/docs/notebook">case notebook</Link>, then check what you remember in <Link to="/docs/study">study mode</Link>.
      </p>
      <h2 id="burp">If Burp Suite can’t start its proxy</h2>
      <p>
        When you run DVWA with Docker on <code>127.0.0.1:8080</code>, it uses the same port as Burp. In Burp’s proxy settings, change the
        listener to port 8081, and use 8081 in your browser’s proxy settings too.
      </p>
      <p className="note">
        These labs are new. They are written from official documentation and haven’t been run from start to finish on real machines yet, so check each command before
        you run it. If a step fails, <Link to="/feedback">tell us which one and on which system</Link>.
      </p>
    </>
  )
}

export function Labs() {
  const withNotes = scenarios.filter((s) => s.purpleNotes).length
  const defense = scenarios.filter((s) => s.defensive)
  const withQueries = defense.filter((s) => s.siemQueries).length
  const withSigma = scenarios.filter((s) => s.sigmaRules.length).length
  return (
    <>
      <h1>Working through a lab</h1>
      <p>Open <strong>Scenarios &amp; Labs</strong> in the sidebar to see all {scenarios.length}. They are also outlined in the <Link to="/docs/scenarios">scenario catalogue</Link>.</p>
      <h2>What a lab contains</h2>
      <ul>
        <li><strong>Impact and mapping.</strong> The kill chain phase, the MITRE ATT&amp;CK technique, and how badly it affects confidentiality, integrity and availability.</li>
        <li><strong>Overview and prerequisites.</strong> What the technique is and what your lab needs.</li>
        <li><strong>Steps.</strong> Commands in order, each with the reason for it and the output to expect. Tick <strong>Done</strong> to <Link to="/docs/study">track your progress</Link>.</li>
        <li><strong>Defense.</strong> How to harden, detect and respond.</li>
        <li><strong>Purple team notes</strong>, in {withNotes} of the {scenarios.length} labs. How the attack looks to a defender.</li>
      </ul>
      <h2>Defense labs</h2>
      <p>These {defense.length} labs are about investigating, detecting and hardening. {withQueries} of them have log sources and queries for a SIEM such as Splunk, Elastic or Microsoft Sentinel.</p>
      <ul>{defense.map((s) => <li key={s.id}><Link to={`/docs/scenarios/${s.id}`}>{s.title}</Link></li>)}</ul>
      <p>
        The AWS Identity Review and Entra ID labs talk to the real cloud service, so they need internet and an account you are allowed to
        review. Most of their steps only read. The last step of each changes something, so read it before you run it.
      </p>
      <h2>Add your own detections</h2>
      <p>With a <Link to="/docs/packs">content pack</Link> you can add your own log sources and SIEM queries to any lab. The lab’s ID is at the bottom of its page in the app.</p>
      <h2 id="sigma">Sigma rules</h2>
      <p>
        {withSigma} attack labs link to related detection rules from the public{' '}
        <Out href="https://github.com/SigmaHQ/sigma">Sigma project</Out>. Sigma is a common format that converts to Splunk,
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
        Favorites, recents, placeholder values, study progress and cases are stored by your browser on this computer. They survive restarts and
        updates, but they don’t follow you to another browser, a private window or another machine.
      </p>
      <p>
        They also belong to one port. If CyberRef starts on 8788 instead of 8787, the sidebar looks empty until you are
        back on the usual port. See <Link to="/docs/troubleshooting#missing">missing favorites</Link>.
      </p>
      <p>To move favorites, progress and cases to another computer, <Link to="/docs/study#backup">save a backup</Link>.</p>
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
          <tr><td><code>--packs .\packs</code></td><td>Folder for <Link to="/docs/packs">content packs</Link>, instead of your user profile</td></tr>
        </tbody>
      </table>
      <Code>.\cyberref.exe --port 9000 --no-open</Code>
      <p>On macOS and Linux, use the name of your file, for example <code>./cyberref_linux_amd64</code>.</p>
      <p><code>cyberref pack</code> makes and checks content packs. See <Link to="/docs/packs#make">how to make your own</Link>.</p>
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
      <h2 id="missing">Favorites, progress, cases or saved values are missing</h2>
      <p>
        Check the port in the address bar. A second copy of CyberRef runs on a different port, with its own data. Close
        both copies and start one. Private windows and other browsers also keep their own. If you cleared the browser’s data, they are gone
        unless you <Link to="/docs/study#backup">saved a backup</Link>.
      </p>
      <h2>A content pack won’t install</h2>
      <p>If its publisher is new to you, tick the box to trust them first. CyberRef also refuses a pack that is older than the one installed, or that is signed with a different key than before.</p>
      <h2>Ask CyberRef can’t reach Ollama</h2>
      <p>See <Link to="/docs/ask">Ask CyberRef</Link>.</p>
      <h2>The tutor says every answer is correct</h2>
      <p>Small models did this in version 0.7.0. <Link to="/docs#downloads">Download a newer version</Link>, and use a <Link to="/docs/ask">larger model</Link> if you can.</p>
      <h2>A slash won’t type, or the impact filter misses labs</h2>
      <p>Those are bugs in version 0.4.0. <Link to="/docs#downloads">Download a newer version</Link>, which fixes both. The version is at the bottom of the app.</p>
      <h2>Burp Suite can’t start its proxy in the DVWA lab</h2>
      <p>Both use port 8080. <Link to="/docs/home-lab#burp">Move Burp to another port</Link>.</p>
      <h2>Something else</h2>
      <p><Out href={release.issues}>Open an issue on GitHub</Out> with your version and what you saw.</p>
    </>
  )
}

export function Releases() {
  return (
    <>
      <h1>Release notes</h1>
      <h2>0.8.0, 30 December 2026</h2>
      <p>Hands-on labs to use beside any course or study guide.</p>
      <ul>
        <li>A guide and a lab for building a <Link to="/docs/home-lab">closed home lab</Link> with VirtualBox.</li>
        <li>Labs for two practice targets: <Link to="/docs/scenarios/dvwa-web-attacks">DVWA</Link> and <Link to="/docs/scenarios/metasploitable-exploitation">Metasploitable 2</Link>.</li>
        <li>A <Link to="/docs/scenarios/network-segmentation-vlans">network segmentation lab</Link> for Packet Tracer or GNS3, with new categories for Cisco IOS and subnetting.</li>
        <li>A <Link to="/docs/scenarios/cloud-storage-exposure">cloud storage lab</Link> that also works without a cloud account.</li>
        <li>New categories for Metasploit and msfvenom, password attacks, and web app testing. With networking, that is 87 new commands.</li>
        <li>Quizzes on home labs and networking.</li>
        <li>The new labs haven’t been run from start to finish on real machines yet. If a step fails, <Link to="/feedback">tell us</Link>.</li>
        <li>Windows only for now. macOS and Linux stay on 0.7.1.</li>
      </ul>
      <h2>0.7.1, 29 December 2026</h2>
      <p>Fixes for the optional Ask CyberRef add-on. If you don’t use it, you don’t need this update.</p>
      <ul>
        <li>Small models no longer call wrong quiz answers correct. They can still misjudge an answer, so CyberRef’s own answer is always shown first.</li>
        <li>Explanations go through a command part by part, without repeating themselves.</li>
        <li>Models such as <code>qwen3:4b</code> answer instead of writing out their reasoning.</li>
        <li>Exactly the right command is accepted without asking the model.</li>
        <li>For Windows, macOS and Linux. The macOS and Linux files also bring everything since 0.5.0.</li>
      </ul>
      <h2>0.7.0, 29 December 2026</h2>
      <ul>
        <li>AI security: <Link to="/docs/guides">guides</Link> to the OWASP Top 10 for LLM Applications 2026 and to AI agents, a <Link to="/docs/scenarios/prompt-injection-defence">prompt injection lab</Link>, and 22 commands.</li>
        <li><Link to="/docs/study">Study mode</Link> with lab progress, flashcards and quizzes.</li>
        <li><Link to="/docs/notebook">Case notebook</Link> with timed entries and reports.</li>
        <li>Cloud and identity: 74 commands, a guide to machine identities, and labs for <Link to="/docs/scenarios/aws-identity-review">AWS</Link> and <Link to="/docs/scenarios/entra-app-review">Entra ID</Link>.</li>
        <li>Post-quantum readiness: a guide, 18 commands and an <Link to="/docs/scenarios/post-quantum-crypto-inventory">inventory lab</Link>.</li>
        <li><Link to="/docs/packs">Content packs</Link> that add content from a signed file.</li>
        <li>Ask CyberRef can <Link to="/docs/ask#tutor">explain commands and quiz you</Link>.</li>
        <li>Windows only.</li>
      </ul>
      <h2>0.6.0, 28 December 2026</h2>
      <ul>
        <li>Three defense labs: <Link to="/docs/scenarios/linux-host-triage">Linux Host Triage</Link>, <Link to="/docs/scenarios/windows-host-triage">Windows Compromise Triage</Link>, and <Link to="/docs/scenarios/endpoint-logging-setup">Endpoint Logging with Sysmon and auditd</Link>.</li>
        <li>63 Linux auditing and incident response commands in a new category.</li>
        <li>Links to public Sigma detection rules on 14 attack labs. These need internet.</li>
        <li>Fixed: the Elastic and Wazuh queries, the Splunk log source step and the MITRE link in the log analysis lab, and lab commands that span several lines.</li>
        <li>Windows only.</li>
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
      <p><Out href={release.all}>All downloads on GitHub</Out></p>
    </>
  )
}
