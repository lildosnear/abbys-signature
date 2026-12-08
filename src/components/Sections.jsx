import { useEffect, useRef, useState } from 'react'
import { siWhatsapp, siTiktok, siInstagram, siFacebook } from 'simple-icons'
import { FAQS, waLink, DEFAULT_WA_MESSAGE, SOCIAL_LINKS, asset } from '../data/site.js'

function SocialIcon({ icon, label, href }) {
  const isPlaceholder = !href || href === '#'
  const [showTip, setShowTip] = useState(false)
  const tipTimer = useRef(null)

  useEffect(() => () => { if (tipTimer.current) clearTimeout(tipTimer.current) }, [])

  const handleClick = (e) => {
    if (!isPlaceholder) return
    e.preventDefault()
    setShowTip(true)
    if (tipTimer.current) clearTimeout(tipTimer.current)
    tipTimer.current = setTimeout(() => setShowTip(false), 2200)
  }

  return (
    <a
      className="social-btn"
      href={isPlaceholder ? '#' : href}
      target={isPlaceholder ? undefined : '_blank'}
      rel={isPlaceholder ? undefined : 'noreferrer'}
      aria-label={label}
      title={isPlaceholder ? `${label}, link coming soon` : label}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
      {isPlaceholder && showTip && (
        <span className="social-tip" role="status">Coming soon</span>
      )}
    </a>
  )
}

export function About() {
  return (
    <section className="section about" id="about">
      <div className="about-photo">
        <img src={asset('images/work-3.jpg')} alt="Pink chrome set at Abby's Signatures" />
      </div>
      <div className="about-copy">
        <p className="eyebrow">Our Story</p>
        <h2 className="section-title left">A signature is personal. So are your nails.</h2>
        <p>
          Abby&rsquo;s Signatures began with a simple belief: a nail appointment should never feel
          rushed or ordinary. Every set that leaves the salon carries a name, Abby&rsquo;s, and
          that means clean tools, honest prices and work finished with pride.
        </p>
        <p>
          From a classic manicure to a full custom set, we take the time to understand your hands,
          your style and your day, then we make it beautiful.
        </p>
        <a className="btn btn-gold" href="#book">Book Your Visit</a>
      </div>
    </section>
  )
}

export function Groups() {
  return (
    <section className="groups-band">
      <h2>Bring your favourite people</h2>
      <p>
        Birthdays, bridal showers, girls&rsquo; days out. Book the salon for your group and let
        us take care of everyone at once.
      </p>
      <a
        className="btn btn-light"
        href={waLink("Hi Abby's Signatures! I'd like to plan a group / bridal booking.")}
        target="_blank"
        rel="noreferrer"
      >
        Plan a Group Booking
      </a>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="faq">
      <p className="eyebrow center">Good to Know</p>
      <h2 className="section-title">Questions</h2>
      <div className="faq-list">
        {FAQS.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-logo">
        <img src={asset('images/logo.png')} alt="Abby's Signatures" />
      </div>
      <p>37, Oluwaga Bustop, Ayobo, Lagos State, Nigeria · Bookings and enquiries on WhatsApp.</p>
      <div className="socials">
        <SocialIcon icon={siWhatsapp} label="Abby's Signatures on WhatsApp" href={waLink(DEFAULT_WA_MESSAGE)} />
        <SocialIcon icon={siTiktok} label="Abby's Signatures on TikTok" href={SOCIAL_LINKS.tiktok} />
        <SocialIcon icon={siInstagram} label="Abby's Signatures on Instagram" href={SOCIAL_LINKS.instagram} />
        <SocialIcon icon={siFacebook} label="Abby's Signatures on Facebook" href={SOCIAL_LINKS.facebook} />
      </div>
      <nav className="footer-nav">
        <a href="#services">Services</a>
        <a href="#gallery">Gallery</a>
        <a href="#about">About</a>
        <a href="#book">Book</a>
      </nav>
      <p className="footer-note">© {new Date().getFullYear()} Abby&rsquo;s Signatures. All rights reserved.</p>
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Abby's Signatures on WhatsApp"
    >
      WhatsApp
    </a>
  )
}
