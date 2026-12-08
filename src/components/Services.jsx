import { useState } from 'react'
import { SERVICE_CATEGORIES, formatPrice } from '../data/site.js'

function ServiceCard({ service, onBook }) {
  return (
    <article className="service-card">
      <div className="service-top">
        <h3>{service.name}</h3>
        <span className="price">{formatPrice(service)}</span>
      </div>
      <p>{service.blurb}</p>
      <div className="service-bottom">
        <span className="duration">{service.duration}</span>
        <button className="book-link" onClick={() => onBook(service.name)}>
          Book this service →
        </button>
      </div>
    </article>
  )
}

export default function Services({ onBook }) {
  const [active, setActive] = useState('all')
  const shown =
    active === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === active)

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

      {shown.map((c) => (
        <div key={c.id}>
          {active === 'all' && <h3 className="service-group-title">{c.label}</h3>}
          <div className="service-grid">
            {c.services.map((s) => (
              <ServiceCard key={s.name} service={s} onBook={onBook} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
