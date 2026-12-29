import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { whatsapp } from './contact.js'

// The buttons that stay in the bottom corners of every page.
export function Floating() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
  }

  return (
    <>
      <button type="button" className={scrolled ? 'float to-top shown' : 'float to-top'} aria-label="Scroll to top" title="Scroll to top" onClick={toTop}>
        <ArrowUp />
      </button>
      <a className="float chat" href={whatsapp} target="_blank" rel="noopener" aria-label="Chat with developer on WhatsApp" title="Chat on WhatsApp">
        <MessageCircle />
        <span>Chat with developer</span>
      </a>
    </>
  )
}
