import { useState } from 'react'
import { GALLERY } from '../data/site.js'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section gallery-section" id="gallery">
      <p className="eyebrow center">The Work</p>
      <h2 className="section-title">Style Gallery</h2>
      <p className="section-sub">Style inspiration for your next set — tap any photo to enlarge.</p>

      <div className="gallery-grid">
        {GALLERY.map((g) => (
          <button className="gallery-item" key={g.src} onClick={() => setSelected(g)}>
            <img src={g.src} alt={g.caption} loading="lazy" />
            <span>{g.caption}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)} role="dialog" aria-modal="true">
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={selected.src} alt={selected.caption} />
            <figcaption>{selected.caption}</figcaption>
            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close">
              ✕
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}
