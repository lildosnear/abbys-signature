import { FAQS, waLink, DEFAULT_WA_MESSAGE } from '../data/site.js'

export function About() {
  return (
    <section className="section about" id="about">
      <div className="about-photo">
        <img src="/images/img-8.jpg" alt="Inside Abby's Signature salon" />
      </div>
      <div className="about-copy">
        <p className="eyebrow">Our Story</p>
        <h2 className="section-title left">A signature is personal. So are your nails.</h2>
        <p>
          Abby&rsquo;s Signature began with a simple belief: a nail appointment should never feel
          rushed or ordinary. Every set that leaves the salon carries a name — Abby&rsquo;s — and
          that means clean tools, honest prices and work finished with pride.
        </p>
        <p>
          From a classic manicure to a full custom set, we take the time to understand your hands,
          your style and your day — then we make it beautiful.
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
        Birthdays, bridal showers, girls&rsquo; days out — book the salon for your group and let
        us take care of everyone at once.
      </p>
      <a
        className="btn btn-light"
        href={waLink("Hi Abby's Signature! I'd like to plan a group / bridal booking.")}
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
      <p className="wordmark light">
        Abby&rsquo;s <span>Signature</span>
      </p>
      <p>Lagos, Nigeria · Message us on WhatsApp for the exact address, opening hours and appointments.</p>
      <nav className="footer-nav">
        <a href="#services">Services</a>
        <a href="#gallery">Gallery</a>
        <a href="#about">About</a>
        <a href="#book">Book</a>
      </nav>
      <p className="footer-note">© {new Date().getFullYear()} Abby&rsquo;s Signature. All rights reserved.</p>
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
      aria-label="Chat with Abby's Signature on WhatsApp"
    >
      WhatsApp
    </a>
  )
}
