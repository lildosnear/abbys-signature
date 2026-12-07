import { useState } from 'react'
import { SERVICE_CATEGORIES, formatPrice } from '../data/site.js'

export default function Services({ onBook }) {
  const [active, setActive] = useState(SERVICE_CATEGORIES[0].id)
  const category = SERVICE_CATEGORIES.find((c) => c.id === active)

  return (
    <section className="section" id="services">
      <p className="eyebrow center">The Menu</p>
      <h2 className="section-title">Services &amp; Prices</h2>
      <p className="section-sub">Real prices — your final quote is confirmed with you before your appointment begins.</p>

      <div className="tabs" role="tablist">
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
        {category.services.map((s) => (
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
