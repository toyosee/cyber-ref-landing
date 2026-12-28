import { useEffect, useState } from 'react'
import { Check, Copy as CopyIcon } from 'lucide-react'

export function Copy({ text }) {
  const [label, setLabel] = useState('Copy')

  useEffect(() => {
    if (label === 'Copy') return
    const timer = setTimeout(() => setLabel('Copy'), 1500)
    return () => clearTimeout(timer)
  }, [label])

  const copy = () =>
    navigator.clipboard.writeText(text).then(() => setLabel('Copied'), () => setLabel('Copy failed'))

  const Icon = label === 'Copied' ? Check : CopyIcon
  return (
    <button type="button" className="copy" onClick={copy}>
      <Icon className="icon" />
      <span aria-live="polite">{label}</span>
    </button>
  )
}

export const Code = ({ children }) => (
  <div className="code">
    <pre><code>{children}</code></pre>
    <Copy text={children} />
  </div>
)
