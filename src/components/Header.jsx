import { useState } from 'react'
import { waLink, DEFAULT_WA_MESSAGE, asset } from '../data/site.js'

const LINKS = [
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['About', '#about'],
  ['FAQ', '#faq'],
  ['Book', '#book'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={() => setOpen(false)}>
        <img className="header-logo" src={asset('images/logo-nav.png')} alt="Abby's Signatures" />
      </a>
      <div className="header-actions">
        <a className="header-book" href="#book">Book</a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      <nav className={open ? 'nav open' : 'nav'}>
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noreferrer">
          WhatsApp Us
        </a>
      </nav>
    </header>
  )
}
