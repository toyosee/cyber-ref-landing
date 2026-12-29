import { useState } from 'react'
import { Bug, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { whatsappLink } from '../contact.js'
import { Copy } from '../Copy.jsx'
import { release } from '../release.js'

const questions = [
  { id: 'used', text: 'What did you use CyberRef for most?' },
  { id: 'missing', text: 'What did you look for and not find?' },
  { id: 'wrong', text: 'Did any command fail or look wrong? On which system?' },
  { id: 'install', text: 'Did anything stop you from installing or starting it?' },
  { id: 'recommend', text: 'Would you recommend it to a colleague, and why?' },
]

export default function Feedback() {
  const [answers, setAnswers] = useState({})
  const [warned, setWarned] = useState(false)

  const answered = questions.filter((q) => answers[q.id]?.trim())
  const message = ['CyberRef feedback', ...answered.map((q) => `${q.text}\n${answers[q.id].trim()}`)].join('\n\n')
  const empty = answered.length === 0
  const issue = `${release.issues}/new?title=${encodeURIComponent('Feedback on CyberRef')}&body=${encodeURIComponent(message)}`

  const needAnswer = (e) => {
    if (!empty) return
    e.preventDefault()
    setWarned(true)
  }

  return (
    <div className="band prose">
      <h1>Give feedback</h1>
      <p className="lead">Five short questions. Your answers decide what gets fixed and added next, so answer any that apply.</p>
      <div className="questions">
        {questions.map((q, i) => (
          <label key={q.id} htmlFor={`q-${q.id}`}>
            {i + 1}. {q.text}
            <textarea
              id={`q-${q.id}`}
              rows="3"
              maxLength="800"
              value={answers[q.id] ?? ''}
              onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <p className="note">Leave out passwords, client names and details of real targets.</p>
      <h2>Send it</h2>
      <p>
        Nothing is sent until you choose one of these. WhatsApp opens with your answers typed in, and the developer sees your
        phone number. A GitHub issue is public and shows your username.
      </p>
      <div className="actions">
        <a className="button" href={whatsappLink(message)} target="_blank" rel="noopener" onClick={needAnswer}><MessageCircle className="icon" />Send on WhatsApp</a>
        <a className="button ghost" href={issue} target="_blank" rel="noopener" onClick={needAnswer}><Bug className="icon" />Open a GitHub issue</a>
        {!empty && <Copy text={message} />}
      </div>
      <p role="status">{warned && empty && 'Answer at least one question first.'}</p>
      <p>See the <Link to="/privacy">privacy policy</Link> for what happens to your message.</p>
    </div>
  )
}
