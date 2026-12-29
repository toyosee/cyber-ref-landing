import { Bug, CodeXml, Globe, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { whatsapp } from '../contact.js'
import { release } from '../release.js'

export default function About() {
  return (
    <div className="band about">
      <img className="logo" src="/elijahPhoto.jpg" alt="Elijah Abolaji Oluwatoyosi" width="400" height="400" />
      <div>
        <h1>About the developer</h1>
        <p className="lead">CyberRef is designed and built by Elijah Abolaji of ToyotechICT Solutions.</p>
        <p>
          It is an educational project for people learning and working in security: students, penetration testers,
          defenders and Linux administrators. It puts commands and guided labs in one file that works
          without an internet connection, and teaches the defense along with each attack.
        </p>
        <p>
          The first public version came out in September 2026. See the <Link to="/docs/releases">release notes</Link> for
          what has changed since.
        </p>
        <h2>Get in touch</h2>
        <ul className="contacts">
          <li><MessageCircle className="icon" />WhatsApp: <a href={whatsapp} target="_blank" rel="noopener">chat with the developer</a></li>
          <li><Globe className="icon" />Website: <a href="https://toyotechict.com.ng">toyotechict.com.ng</a></li>
          <li><CodeXml className="icon" />GitHub: <a href="https://github.com/toyosee">github.com/toyosee</a></li>
          <li><Bug className="icon" />Problems and ideas for CyberRef: <a href={release.issues}>open an issue</a></li>
        </ul>
      </div>
    </div>
  )
}
