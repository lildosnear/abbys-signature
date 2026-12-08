import { useRef, useState } from 'react'
import { GALLERY, asset } from '../data/site.js'

function TiltItem({ item, onOpen }) {
  const [style, setStyle] = useState({})
  const videoRef = useRef(null)
  const isVideo = item.type === 'video'

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setStyle({
      transform: `perspective(850px) rotateY(${(px - 0.5) * 14}deg) rotateX(${(0.5 - py) * 14}deg) scale(1.03)`,
      '--mx': `${px * 100}%`,
      '--my': `${py * 100}%`,
    })
  }
  const onEnter = () => {
    if (videoRef.current) videoRef.current.play().catch(() => {})
  }
  const onLeave = () => {
    setStyle({})
    if (videoRef.current) videoRef.current.pause()
  }

  return (
    <button
      className="gallery-item"
      style={style}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={() => onOpen(item)}
    >
      {isVideo ? (
        <>
          <video
            ref={videoRef}
            src={asset(item.src)}
            poster={asset(item.poster)}
            muted
            loop
            playsInline
            preload="metadata"
          />
          <i className="play-badge">▶</i>
        </>
      ) : (
        <img src={asset(item.src)} alt={item.caption} loading="lazy" />
      )}
      <span>{item.caption}</span>
    </button>
  )
}

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section gallery-section" id="gallery">
      <p className="eyebrow center">The Work</p>
      <h2 className="section-title">Recent Work</h2>
      <p className="section-sub">Real sets by Abby. Hover to feel the depth. Tap any photo or video to see it full size.</p>

      <div className="gallery-grid">
        {GALLERY.map((g) => (
          <TiltItem key={g.src} item={g} onOpen={setSelected} />
        ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)} role="dialog" aria-modal="true">
          <figure onClick={(e) => e.stopPropagation()}>
            {selected.type === 'video' ? (
              <video
                src={asset(selected.src)}
                poster={asset(selected.poster)}
                controls
                autoPlay
                loop
                playsInline
              />
            ) : (
              <img src={asset(selected.src)} alt={selected.caption} />
            )}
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
