import { useState } from 'react'
import { SERVICE_CATEGORIES, formatPrice } from '../data/site.js'

export default function Services({ onBook }) {
  const [active, setActive] = useState('all')
  const shownServices =
    active === 'all'
      ? SERVICE_CATEGORIES.flatMap((c) => c.services)
      : SERVICE_CATEGORIES.find((c) => c.id === active).services

  return (
    <section className="section" id="services">
      <p className="eyebrow center">The Menu</p>
      <h2 className="section-title">Services &amp; Prices</h2>
      <p className="section-sub">Real prices. Your final quote is confirmed with you before your appointment begins.</p>

      <div className="tabs" role="tablist">
        <button
          role="tab"
          aria-selected={active === 'all'}
          className={active === 'all' ? 'tab active' : 'tab'}
          onClick={() => setActive('all')}
        >
          All Services
        </button>
        {SERVICE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            className={active === c.id ? 'tab active' : 'tab'}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="service-grid">
        {shownServices.map((s) => (
          <article className="service-card" key={s.name}>
            <div className="service-top">
              <h3>{s.name}</h3>
              <span className="price">{formatPrice(s)}</span>
            </div>
            <p>{s.blurb}</p>
            <div className="service-bottom">
              <span className="duration">{s.duration}</span>
              <button className="book-link" onClick={() => onBook(s.name)}>
                Book this service →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
