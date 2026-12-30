import { Link } from 'react-router'
import { Out } from '../Out.jsx'
import { whatsapp } from '../contact.js'
import { release } from '../release.js'

const termsUpdated = '29 December 2026'
const privacyUpdated = '30 December 2026'

const Contact = () => <Out href={whatsapp}>message the developer on WhatsApp</Out>

const faq = [
  ['Is CyberRef free?', <p>Yes. It is free to download and use, with no account, trial or paid version. It is provided under the MIT License.</p>],
  ['Why does Windows or macOS say the app is not signed?', <p>The developer hasn’t bought a signing certificate, so your computer can’t confirm who published the file. It doesn’t mean a virus was found. See <Link to="/docs/unsigned">how to check your copy and run it</Link>.</p>],
  ['Is it safe to run?', <p>CyberRef shows commands but never runs them for you, and it only listens on your own computer. Download it from this site or the <Out href={release.all}>official releases page</Out>, and <Link to="/docs#checksum">compare the checksum</Link>. Read each command before you run it, because some of them change or delete things.</p>],
  ['My antivirus flags it. What should I do?', <p>The app contains the text of attack commands, which a scanner may react to. If it names a specific threat, don’t run the file. Check that the checksum matches, then <Out href={release.issues}>report it</Out>.</p>],
  ['Is it legal to use?', <p>CyberRef is for education and authorized testing. Attacking a system without permission is a crime in most countries. Use the labs only on systems you own or have written permission to test. The <Link to="/terms">terms of service</Link> say more.</p>],
  ['Does it work without internet?', <p>Yes. The interface and all of the content are inside the file. Reference links need internet, and so do the labs that review AWS and Entra ID accounts. You also need internet once to download the tools and virtual machines for a <Link to="/docs/home-lab">home lab</Link>.</p>],
  ['Do I need the AI?', <p>No. <Link to="/docs/ask">Ask CyberRef</Link> is optional and off by default. It uses a model that you install separately and that runs on your own computer.</p>],
  ['Which systems does it run on?', <p>Windows, macOS and Linux. The <Link to="/docs#downloads">download table</Link> lists the file for each one.</p>],
  ['I’m following a course. How does CyberRef fit in?', <p>Use it for the hands-on part. When your course covers a topic, find the matching lab or commands in CyberRef and try them in your own <Link to="/docs/home-lab">home lab</Link>. It isn’t tied to one course or exam.</p>],
  ['Does it collect my data?', <p>No. The app has no tracking, and your notes and progress stay in your browser on your computer. See the <Link to="/privacy">privacy policy</Link>.</p>],
  ['Will I lose my notes when I update?', <p>No. Replace the file and your browser keeps them. Clearing your browser’s data does delete them, so <Link to="/docs/study#backup">save a backup</Link> first.</p>],
  ['Can I add my own commands or labs?', <p>Yes, with a <Link to="/docs/packs">content pack</Link>.</p>],
  ['How do I report a wrong command or suggest something?', <p>Use the <Link to="/feedback">feedback page</Link>.</p>],
]

export function Faq() {
  return (
    <div className="band prose">
      <h1>Frequently asked questions</h1>
      <div className="faq">
        {faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            {answer}
          </details>
        ))}
      </div>
      <p>For problems with the app itself, see <Link to="/docs/troubleshooting">troubleshooting</Link>. For anything else, <Contact />.</p>
    </div>
  )
}

export function Privacy() {
  return (
    <div className="band prose">
      <h1>Privacy policy</h1>
      <p>Last updated {privacyUpdated}.</p>
      <p>
        This policy covers this website and the CyberRef app. Both are made by Elijah Abolaji of ToyotechICT Solutions, called
        “we” below. In short, we don’t track you, and what you do in the app stays on your computer.
      </p>
      <h2>This website</h2>
      <p>The site sets no cookies and has no analytics, advertising or accounts. Its fonts and images come from the site itself.</p>
      <p>
        The home page can show how often CyberRef has been downloaded. To get that number, your browser asks GitHub for it, so GitHub receives your
        IP address and browser details when you open the home page.
      </p>
      <p>
        Netlify hosts the site. Like most web hosts, it processes technical details of each visit, such as your IP address,
        your browser and the page you asked for, to deliver the site and keep it secure. See{' '}
        <Out href="https://www.netlify.com/privacy/">Netlify’s privacy statement</Out>.
      </p>
      <h2>Downloads</h2>
      <p>
        Downloads come from GitHub, which receives the same kind of details when you download a file. It gives us only the number of downloads, not who made them.
        See <Out href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</Out>.
      </p>
      <h2>Feedback and messages</h2>
      <p>What you type on the <Link to="/feedback">feedback page</Link> stays in your browser until you choose how to send it.</p>
      <ul>
        <li><strong>WhatsApp.</strong> We receive your message, your phone number and your WhatsApp profile. WhatsApp handles the message under its <Out href="https://www.whatsapp.com/legal/privacy-policy">own privacy policy</Out>.</li>
        <li><strong>GitHub issues.</strong> Your issue and username are public.</li>
      </ul>
      <p>
        We use your message only to answer you and to improve CyberRef. We don’t sell it or use it for advertising. You can ask us for a
        copy of what we hold about you, or to correct or delete it.
      </p>
      <h2>The CyberRef app</h2>
      <p>The app has no account and no tracking, and it sends us nothing.</p>
      <ul>
        <li>Favorites, study progress, case notes and the values you type into commands are saved in your browser, on your computer. They are not encrypted, so anyone who can use that browser can read them.</li>
        <li>You can remove them by clearing the browser’s data for the app’s address. Deleting the CyberRef file does not remove them.</li>
        <li>If you turn on Ask CyberRef, your questions go to Ollama on your own computer, unless you set another address.</li>
        <li>Content packs you install are saved in your user profile until you remove them.</li>
        <li>Links open other websites, and commands you copy and run may contact other systems. Their own policies apply.</li>
      </ul>
      <h2>Changes and questions</h2>
      <p>If this policy changes, we will update this page and its date. For a question or a request about your data, <Contact />.</p>
    </div>
  )
}

export function Terms() {
  return (
    <div className="band prose">
      <h1>Terms of service</h1>
      <p>Last updated {termsUpdated}.</p>
      <p>
        These terms cover this website and the CyberRef app, made by Elijah Abolaji of ToyotechICT Solutions, called “we” below.
        By using them you agree to these terms. If you don’t agree, please don’t use them.
      </p>
      <h2>Authorized use only</h2>
      <p>CyberRef explains attack techniques so that people can learn them, test their own systems and defend against them.</p>
      <ul>
        <li>Use the commands and labs only on systems that you own, or that you have clear written permission to test.</li>
        <li>Stay within the scope of that permission, and follow the laws that apply to you.</li>
        <li>Don’t use CyberRef to harm people, disrupt services, or access data or accounts that aren’t yours.</li>
      </ul>
      <h2>You are responsible for what you run</h2>
      <p>
        CyberRef shows commands. You decide whether, where and how to run them. Some can delete data, interrupt a service or lock an
        account. Read a command before you run it, try it in an isolated lab first, and keep backups.
      </p>
      <h2>No warranty</h2>
      <p>
        The website and the app are provided “as is”, without warranty of any kind. We try to keep the content correct, but commands, guides,
        quiz answers and labs can contain mistakes, go out of date or behave differently on your system. Answers from the optional AI helper can be
        wrong. CyberRef is not legal or professional advice.
      </p>
      <h2>Liability</h2>
      <p>
        As far as the law allows, we are not liable for any loss or damage that comes from using the website or the app, or from being unable to
        use them. Nothing here removes rights that the law doesn’t allow to be removed.
      </p>
      <h2>License</h2>
      <p>
        The app is provided under the <Out href="https://opensource.org/license/mit">MIT License</Out>, copyright ToyotechICT Solutions. If these terms conflict with that
        license about copying, changing or sharing the app, the license applies. Product names such as Windows, Splunk and MITRE ATT&amp;CK belong to their owners, who
        don’t endorse CyberRef.
      </p>
      <h2>Content packs and other websites</h2>
      <p>Content packs made by others, and websites we link to, are the responsibility of the people who publish them.</p>
      <h2>Changes and questions</h2>
      <p>We may update these terms, and will change the date on this page when we do. For questions, <Contact />.</p>
    </div>
  )
}
